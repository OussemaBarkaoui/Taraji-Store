/**
 * Tracks whether the support chat is currently on-screen. Read by the push
 * notification handler so an agent-reply banner is shown only when the user
 * has *left* the chat — if they're already looking at it, the polled message
 * is enough and a banner would be noise.
 *
 * A plain module flag (not React state) so the module-level notification
 * handler can read it synchronously without a hook.
 */
let visible = false;

export const setSupportChatVisible = (v: boolean) => {
  visible = v;
};

export const isSupportChatVisible = () => visible;
