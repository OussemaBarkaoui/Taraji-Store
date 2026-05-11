import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View,
} from "react-native";
import { scale } from "@/shared/utils/responsive";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { API_BASE_URL } from "@/features/auth/api/client";
import { useBanners } from "../hooks/useBanners";
import BannerCarouselSkeleton from "./BannerCarouselSkeleton";
import { bannerCarouselStyles as styles } from "./BannerCarousel.styles";

/**
 * The backend may return `imageUrl` as a relative path (e.g. "/uploads/a.jpg").
 * RN <Image> needs an absolute URL — prepend the API base when needed.
 */
const resolveImageUrl = (url: string): string => {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;
  const base = (API_BASE_URL ?? "").replace(/\/+$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}`;
};

const AUTOPLAY_INTERVAL_MS = 4000;
const RESUME_AFTER_INTERACTION_MS = 5000;
const ITEM_GAP = scale(12);

/**
 * Image-only auto-swiping banner carousel.
 *
 * - Banners come from `GET /banners` (active, ordered)
 * - Swipes itself every 4s
 * - Pauses on user touch, resumes 5s after the last interaction
 * - Loops back to the first banner after the last
 * - Renders nothing while loading or if there are no banners
 */
export default function BannerCarousel() {
  const { data: banners = [], isLoading } = useBanners();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const itemStride = BANNER_WIDTH + ITEM_GAP;

  // ── Autoplay loop ──────────────────────────────────────────────
  useEffect(() => {
    if (paused || banners.length <= 1) return;
    const id = setInterval(() => {
      setIndex((current) => {
        const next = (current + 1) % banners.length;
        scrollRef.current?.scrollTo({
          x: next * itemStride,
          animated: true,
        });
        return next;
      });
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, banners.length, itemStride]);

  // ── Pause on touch, resume after a delay ───────────────────────
  const handleTouchStart = () => {
    setPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  };

  const handleTouchEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(
      () => setPaused(false),
      RESUME_AFTER_INTERACTION_MS,
    );
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // ── Track manual scroll to update active dot ───────────────────
  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / itemStride);
    if (next !== index) setIndex(next);
  };

  if (isLoading) return <BannerCarouselSkeleton />;
  if (banners.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemStride}
        decelerationRate="fast"
        contentContainerStyle={styles.scroll}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {banners.map((b) => {
          const uri = resolveImageUrl(b.imageUrl);
          return (
            <View key={b._id} style={styles.card}>
              <Image
                source={{ uri }}
                style={styles.image}
                resizeMode="cover"
                onError={(e) =>
                  console.warn(
                    "[BannerCarousel] image failed:",
                    uri,
                    e.nativeEvent?.error,
                  )
                }
              />
            </View>
          );
        })}
      </ScrollView>

      {banners.length > 1 && (
        <View style={styles.dotsRow}>
          {banners.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
}
