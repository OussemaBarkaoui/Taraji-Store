import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "../store/authStore";
import type { AuthTokens } from "../types/auth";

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

// 30s: Render's free tier sleeps after inactivity and can take ~30-60s to cold
// start, so the first request after idle needs a longer window than a typical
// API call would. Combined with React Query's retry, this rides out wake-ups.
const REQUEST_TIMEOUT_MS = 30_000;
const SKIP_AUTH_ENDPOINTS = ["/auth/login", "/auth/register", "/auth/refresh"];

export type ApiErrorKind =
  | "network"
  | "offline"
  | "timeout"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "validation"
  | "server"
  | "unknown";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly data?: unknown;
  readonly original?: unknown;

  constructor(init: {
    kind: ApiErrorKind;
    message: string;
    status?: number;
    code?: string;
    data?: unknown;
    original?: unknown;
  }) {
    super(init.message);
    this.name = "ApiError";
    this.kind = init.kind;
    this.status = init.status;
    this.code = init.code;
    this.data = init.data;
    this.original = init.original;
  }
}

const normalizeError = (err: unknown): ApiError => {
  if (err instanceof ApiError) return err;

  if (axios.isAxiosError(err)) {
    const axiosErr = err as AxiosError<any>;
    const status = axiosErr.response?.status;
    const serverMessage =
      axiosErr.response?.data?.message ||
      axiosErr.response?.data?.error ||
      axiosErr.message;

    if (axiosErr.code === "ECONNABORTED") {
      return new ApiError({
        kind: "timeout",
        message: "The request took too long. Please try again.",
        code: axiosErr.code,
        original: err,
      });
    }

    if (!axiosErr.response) {
      return new ApiError({
        kind: "network",
        message: "Can't reach the server. Check your connection.",
        code: axiosErr.code,
        original: err,
      });
    }

    const kindFromStatus = (s: number): ApiErrorKind => {
      if (s === 401) return "unauthorized";
      if (s === 403) return "forbidden";
      if (s === 404) return "not_found";
      if (s === 422 || s === 400) return "validation";
      if (s >= 500) return "server";
      return "unknown";
    };

    return new ApiError({
      kind: kindFromStatus(status ?? 0),
      message: Array.isArray(serverMessage)
        ? serverMessage.join(", ")
        : String(serverMessage ?? "Something went wrong."),
      status,
      code: axiosErr.code,
      data: axiosErr.response.data,
      original: err,
    });
  }

  return new ApiError({
    kind: "unknown",
    message: (err as Error)?.message ?? "Something went wrong.",
    original: err,
  });
};

type ToastFn = (opts: {
  kind: "error" | "success" | "info" | "warning";
  title: string;
  message?: string;
  /** Optional emoji/icon hint — toast lib can ignore if unsupported. */
  icon?: string;
  /** Auto-dismiss duration in ms. Default varies by kind. */
  durationMs?: number;
}) => void;

type OnlineChecker = () => boolean | Promise<boolean>;
type UnauthorizedHandler = () => void;

let toastHandler: ToastFn | null = null;
let onlineChecker: OnlineChecker | null = null;
let onUnauthorizedHandler: UnauthorizedHandler | null = null;

/** Register a toast function (e.g. from react-native-toast-message). */
export const setToastHandler = (fn: ToastFn | null) => {
  toastHandler = fn;
};

/** Register an online-status probe (e.g. NetInfo.fetch().then(s => s.isConnected)). */
export const setOnlineChecker = (fn: OnlineChecker | null) => {
  onlineChecker = fn;
};

/** Register a handler called when refresh fails and the user is logged out. */
export const setOnUnauthorized = (fn: UnauthorizedHandler | null) => {
  onUnauthorizedHandler = fn;
};

const toast = (opts: Parameters<ToastFn>[0]) => {
  try {
    toastHandler?.(opts);
  } catch {
    /* never let toast break the pipeline */
  }
};

class RefreshQueue {
  private refreshing = false;
  private waiters: Array<{
    resolve: (token: string) => void;
    reject: (err: unknown) => void;
  }> = [];

  get isRefreshing() {
    return this.refreshing;
  }

  enqueue(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.waiters.push({ resolve, reject });
    });
  }

  async run(task: () => Promise<string>): Promise<string> {
    if (this.refreshing) return this.enqueue();

    this.refreshing = true;
    try {
      const token = await task();
      this.waiters.forEach((w) => w.resolve(token));
      this.waiters = [];
      return token;
    } catch (err) {
      this.waiters.forEach((w) => w.reject(err));
      this.waiters = [];
      throw err;
    } finally {
      this.refreshing = false;
    }
  }
}

const refreshQueue = new RefreshQueue();

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuth?: boolean;
  _skipErrorToast?: boolean;
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(async (config) => {
  
  if (onlineChecker) {
    const online = await Promise.resolve(onlineChecker()).catch(() => true);
    if (!online) {
      throw new ApiError({
        kind: "offline",
        message: "You're offline. Check your internet connection.",
      });
    }
  }

  
  const skipAuth =
    (config as RetryConfig)._skipAuth ||
    (typeof config.url === "string" &&
      SKIP_AUTH_ENDPOINTS.some((ep) => config.url!.includes(ep)));

  if (!skipAuth) {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  if (__DEV__) {
    const params = config.params
      ? `?${Object.entries(config.params)
          .map(([k, v]) => `${k}=${v}`)
          .join("&")}`
      : "";
    console.log(
      `[api] → ${config.method?.toUpperCase()} ${config.url}${params}`,
    );
  }

  return config;
});

const performRefresh = async (): Promise<string> => {
  const refreshToken = useAuthStore.getState().refreshToken;
  if (!refreshToken) throw new Error("No refresh token");

  const { data } = await axios.post<AuthTokens>(
    `${API_BASE_URL}/auth/refresh`,
    { refreshToken },
    { timeout: REQUEST_TIMEOUT_MS },
  );
  useAuthStore.getState().setTokens(data);
  return data.accessToken;
};

/**
 * Forced logout — triggered when the server rejects the session (401, bad
 * refresh, revoked token). Clears store, shows a warning toast, fires the
 * onUnauthorized handler so the router can redirect to /auth/login.
 */
const forceLogout = (reason?: string) => {
  useAuthStore.getState().clear();
  toast({
    kind: "warning",
    title: "Session expired",
    message: reason ?? "For your security, please sign in again.",
    icon: "🔒",
    durationMs: 4500,
  });
  try {
    onUnauthorizedHandler?.();
  } catch {
    /* ignore */
  }
};

/**
 * Voluntary logout — call from useLogout's onSettled. Store is cleared
 * elsewhere; this just shows the farewell toast.
 */
export const showLogoutToast = (firstName?: string) => {
  toast({
    kind: "success",
    title: firstName ? `See you soon, ${firstName}` : "Signed out",
    message: "You've been safely logged out.",
    icon: "👋",
    durationMs: 3000,
  });
};

/** Exposed so UI can manually trigger a forced-logout flow if needed. */
export const triggerForcedLogout = forceLogout;

apiClient.interceptors.response.use(
  (res: AxiosResponse) => {
    if (__DEV__) {
      console.log(`[api] ← ${res.status} ${res.config.url}`);
    }
    return res;
  },
  async (error: unknown) => {
   
    if (error instanceof ApiError) {
      toast({ kind: "error", title: "Offline", message: error.message });
      return Promise.reject(error);
    }

    if (!axios.isAxiosError(error)) {
      return Promise.reject(normalizeError(error));
    }

    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;

    const isAuthEndpoint =
      typeof original?.url === "string" &&
      SKIP_AUTH_ENDPOINTS.some((ep) => original.url!.includes(ep));

    // A 401 we're about to recover from (refresh + retry) is expected
    // behavior, not an error — log it softly so it doesn't look like a
    // failure in the console.
    const willRefreshAndRetry =
      status === 401 &&
      !!original &&
      !original._retry &&
      !isAuthEndpoint &&
      !!useAuthStore.getState().refreshToken;

    if (__DEV__) {
      if (willRefreshAndRetry) {
        console.log(
          `[api] ↻ 401 ${original?.method?.toUpperCase() ?? ""} ${original?.url ?? ""} — refreshing session & retrying`,
        );
      } else {
        console.log(
          `[api] ✗ ${status ?? "ERR"} ${original?.method?.toUpperCase() ?? ""} ${original?.url ?? ""}`,
          error.response?.data
            ? JSON.stringify(error.response.data).slice(0, 200)
            : error.message,
        );
      }
    }

   
    if (
      status === 401 &&
      original &&
      !original._retry &&
      !isAuthEndpoint &&
      useAuthStore.getState().refreshToken
    ) {
      original._retry = true;
      try {
        const newToken = await refreshQueue.run(performRefresh);
        if (original.headers) {
          (original.headers as any).Authorization = `Bearer ${newToken}`;
        }
        return apiClient(original);
      } catch (refreshErr) {
        forceLogout("Please sign in again to continue.");
        return Promise.reject(normalizeError(refreshErr));
      }
    }

   
    if (status === 401 && !isAuthEndpoint) {
      forceLogout("Please sign in again to continue.");
    }

    const normalized = normalizeError(error);

  
    const shouldToast =
      !original?._skipErrorToast &&
      normalized.kind !== "unauthorized" && 
      normalized.kind !== "validation"; 

    if (shouldToast) {
      toast({
        kind: "error",
        title:
          normalized.kind === "network"
            ? "Connection problem"
            : normalized.kind === "timeout"
              ? "Request timed out"
              : normalized.kind === "server"
                ? "Server error"
                : "Something went wrong",
        message: normalized.message,
      });
    }

    return Promise.reject(normalized);
  },
);

export type ApiRequestConfig = AxiosRequestConfig & {
 
  _skipAuth?: boolean;
  
  _skipErrorToast?: boolean;
};
