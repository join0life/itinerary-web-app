import { cn } from "@itinerary/shared";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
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

// 화면에 들어오기 한 화면(뷰포트 높이 100%) 전부터 미리 내려받는다
const PREFETCH_ROOT_MARGIN = "100% 0px";
// 전체 내려받기 시도 횟수 상한 (첫 시도 + 실패 시 화면 밖에서 1회 재시도)
const MAX_FULL_LOAD_ATTEMPTS = 2;

// 영상 파일 전체를 받아 둔 blob URL 캐시 (같은 파일은 한 번만 받는다).
// - 랜딩 재방문 시 다시 받지 않도록 페이지(탭) 수명 동안 유지하며,
//   blob URL은 의도적으로 URL.revokeObjectURL로 해제하지 않는다.
// - 개수·용량 상한은 따로 두지 않는다. 캐시 크기는 landing-media.ts의 영상 수로 정해지며,
//   현재 5장면 × 라이트/다크 = 최대 10개, 합계 약 2MB다 (테마별 webm 또는 mp4 중 하나만 받는다).
//   랜딩 영상을 크게 늘리거나 다른 화면에서 재사용한다면 상한과 해제 로직을 추가해야 한다.
const fullyLoaded = new Map<string, Promise<string>>();

function loadFully(url: string) {
  let pending = fullyLoaded.get(url);
  if (!pending) {
    pending = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${url}`);
        return res.blob();
      })
      .then((blob) => URL.createObjectURL(blob));
    // 실패하면 캐시에서 빼서 다음에 다시 시도할 수 있게 한다
    pending.catch(() => fullyLoaded.delete(url));
    fullyLoaded.set(url, pending);
  }
  return pending;
}

// 영상별 내려받기 상태: (없음) → loading → ready(blob) | fallback(스트리밍)
//                       fallback → (화면 밖에서 재시도 성공) → ready
// effect가 다시 실행돼도 유지되도록 video 요소의 data-state 속성에 저장한다.
type VideoLoadState = "loading" | "ready" | "fallback";

function getLoadState(video: HTMLVideoElement) {
  return video.dataset.state as VideoLoadState | undefined;
}

function setLoadState(video: HTMLVideoElement, state: VideoLoadState) {
  video.dataset.state = state;
}

/** 재생을 멈추고, 재생 중에 받아 둔 blob(pendingSrc)이 있으면 이때 교체한다 */
function pauseAndApplyPending(video: HTMLVideoElement) {
  video.pause();
  const pending = video.dataset.pendingSrc;
  if (pending) {
    delete video.dataset.pendingSrc;
    video.src = pending;
    setLoadState(video, "ready");
  }
}

function pickSource(video: HTMLVideoElement, source: LandingVideoSource) {
  return video.canPlayType('video/webm; codecs="vp9"')
    ? source.webm
    : source.mp4;
}

/**
 * 앱 화면 데모 영상 프레임.
 * - 소리 없이 반복 재생하며, 화면에 보일 때만 재생하고 벗어나면 멈춘다.
 * - 라이트/다크 영상을 모두 두고 현재 테마의 영상만 내려받고 재생한다.
 * - 끊김 방지: 화면에 들어오기 한 화면 전부터 영상 파일 '전체'를 미리 받아 blob으로 재생한다.
 *   (장면당 100~300KB) 브라우저의 canplaythrough·preload는 추정치라 느린 망에서 재생 중 멈출 수 있어,
 *   재생 중에는 네트워크를 쓰지 않도록 했다. 다 받기 전까지는 포스터(스크린샷)가 보인다.
 *   받기에 실패하면 일반 스트리밍 재생으로 대체하고, 화면 밖에 있을 때 한 번 더 전체 받기를 시도한다.
 * - priority: 첫 화면(히어로)처럼 바로 보이는 영상은 마운트 즉시 내려받는다.
 * - '동작 줄이기'를 켠 사용자에게는 정지 화면만 보여준다.
 */
export default function LandingVideo({
  media,
  alt,
  className,
  priority = false,
}: {
  media: LandingMedia;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const reducedMotion = usePrefersReducedMotion();
  // 재생 시점: 프레임이 30% 이상 보일 때
  const { ref: inViewRef, inView } = useInView({ threshold: 0.3 });
  // 내려받기 시점: 화면에 들어오기 한 화면 전부터 (한 번 시작하면 유지)
  const { ref: nearRef, inView: isNear } = useInView({
    rootMargin: PREFETCH_ROOT_MARGIN,
    triggerOnce: true,
  });
  const setFrameRef = useCallback(
    (node: HTMLDivElement | null) => {
      inViewRef(node);
      nearRef(node);
    },
    [inViewRef, nearRef],
  );
  const lightRef = useRef<HTMLVideoElement>(null);
  const darkRef = useRef<HTMLVideoElement>(null);
  // 비동기 내려받기가 끝났을 때 '그 시점의' 최신 상태로 다시 동기화하기 위한 참조
  const syncRef = useRef<(options?: { allowRetry?: boolean }) => void>(
    () => {},
  );

  useEffect(() => {
    if (reducedMotion) return;

    const shouldLoad = priority || isNear;
    // 이 effect가 다시 실행되거나 정리되면 대기 중인 리스너와 비동기 콜백을 무효화
    const listeners = new AbortController();

    // allowRetry: inView·isNear 변화로 effect가 실행될 때만 실패한 전체 받기를 재시도한다
    // (내려받기 완료 콜백·테마 변경에서 재시도하면 연속 실패 시 곧바로 반복되므로 제외)
    const sync = ({ allowRetry = false }: { allowRetry?: boolean } = {}) => {
      const targets = [
        [lightRef.current, media.video.light],
        [darkRef.current, media.video.dark],
      ] as const;

      for (const [video, source] of targets) {
        if (!video) continue;
        // 현재 테마가 아닌 영상은 dark:hidden / hidden dark:block 으로 display: none 이므로 받지도, 재생하지도 않는다
        const isCurrentTheme = getComputedStyle(video).display !== "none";
        if (!isCurrentTheme) {
          pauseAndApplyPending(video);
          continue;
        }

        const loadState = getLoadState(video);
        const attempts = Number(video.dataset.attempts ?? 0);
        const isFirstLoad = !loadState;
        const isRetry =
          allowRetry &&
          !inView &&
          loadState === "fallback" &&
          !video.dataset.retrying &&
          attempts < MAX_FULL_LOAD_ATTEMPTS;

        if (shouldLoad && (isFirstLoad || isRetry)) {
          video.dataset.attempts = String(attempts + 1);
          if (isFirstLoad) {
            setLoadState(video, "loading");
          } else {
            // 재시도 중에도 스트리밍 재생은 그대로 쓸 수 있도록 상태는 fallback 유지
            video.dataset.retrying = "true";
          }

          loadFully(pickSource(video, source))
            .then((blobUrl) => {
              if (video.paused) {
                video.src = blobUrl;
                setLoadState(video, "ready");
              } else {
                // 스트리밍으로 재생 중이면 처음으로 튀지 않도록 보관해 두고,
                // sync가 화면 밖·테마 전환으로 영상을 멈출 때 교체한다 (pauseAndApplyPending)
                video.dataset.pendingSrc = blobUrl;
              }
            })
            .catch(() => {
              // 재시도가 실패한 경우는 이미 스트리밍으로 재생 중이므로 그대로 둔다.
              // 시도 횟수는 MAX_FULL_LOAD_ATTEMPTS로 제한되어 더 반복되지 않는다.
              if (isFirstLoad) {
                video.preload = "auto";
                video.load();
                setLoadState(video, "fallback");
              }
            })
            .finally(() => {
              delete video.dataset.retrying;
              // 내려받는 사이 effect가 다시 실행됐을 수 있으므로 최신 sync를 호출한다
              syncRef.current();
            });
        }

        if (!inView || getLoadState(video) === "loading") {
          pauseAndApplyPending(video);
          continue;
        }

        if (video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
          video.play().catch(() => {});
        } else {
          video.addEventListener(
            "canplaythrough",
            () => video.play().catch(() => {}),
            { once: true, signal: listeners.signal },
          );
        }
      }
    };

    syncRef.current = sync;
    sync({ allowRetry: true });
    // 보고 있는 중에 테마가 바뀌면 해당 테마 영상으로 내려받기·재생을 넘긴다
    const observer = new MutationObserver(() => sync());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      observer.disconnect();
      listeners.abort();
      syncRef.current = () => {};
    };
  }, [inView, isNear, priority, reducedMotion, media]);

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
    <div
      ref={setFrameRef}
      role="img"
      aria-label={alt}
      className={frameClassName}
    >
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
