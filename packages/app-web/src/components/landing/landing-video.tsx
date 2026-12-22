import { cn } from "@itinerary/shared";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { useInView } from "react-intersection-observer";
import type { LandingMedia, LandingVideoSource } from "./landing-media";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/**
 * 앱 화면 데모 영상 프레임.
 * - 소리 없이 반복 재생하며, 화면에 보일 때만 재생하고 벗어나면 멈춘다.
 * - 라이트/다크 영상을 모두 두고 현재 테마의 영상만 재생한다 (preload="none"이라 다른 쪽은 받지 않는다).
 * - '동작 줄이기'를 켠 사용자에게는 정지 화면만 보여준다.
 */
export default function LandingVideo({
  media,
  alt,
  className,
}: {
  media: LandingMedia;
  alt: string;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 });
  const lightRef = useRef<HTMLVideoElement>(null);
  const darkRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const sync = () => {
      for (const video of [lightRef.current, darkRef.current]) {
        if (!video) continue;
        // 현재 테마가 아닌 영상은 dark:hidden / hidden dark:block 으로 display: none 이므로 재생하지 않는다
        const visible = getComputedStyle(video).display !== "none";
        if (inView && visible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    };

    sync();
    // 보고 있는 중에 테마가 바뀌면 해당 테마 영상으로 재생을 넘긴다
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [inView, reducedMotion]);

  const frameClassName = cn(
    "rounded-media shadow-card bg-muted relative aspect-4/3 w-full overflow-hidden border",
    className,
  );

  if (reducedMotion) {
    return (
      <div className={frameClassName}>
        <img
          src={media.poster.light}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover dark:hidden"
        />
        <img
          src={media.poster.dark}
          alt={alt}
          loading="lazy"
          className="hidden h-full w-full object-cover dark:block"
        />
      </div>
    );
  }

  return (
    <div ref={inViewRef} role="img" aria-label={alt} className={frameClassName}>
      <ThemeVideo
        ref={lightRef}
        source={media.video.light}
        poster={media.poster.light}
        className="dark:hidden"
      />
      <ThemeVideo
        ref={darkRef}
        source={media.video.dark}
        poster={media.poster.dark}
        className="hidden dark:block"
      />
    </div>
  );
}

function ThemeVideo({
  ref,
  source,
  poster,
  className,
}: {
  ref: React.Ref<HTMLVideoElement>;
  source: LandingVideoSource;
  poster: string;
  className?: string;
}) {
  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={cn("h-full w-full object-cover", className)}
    >
      <source src={source.webm} type="video/webm" />
      <source src={source.mp4} type="video/mp4" />
    </video>
  );
}
