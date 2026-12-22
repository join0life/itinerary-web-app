import { cn } from "@itinerary/shared";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

/**
 * 스크롤로 화면에 들어올 때 살짝 떠오르며 나타나는 래퍼.
 * 시스템에서 '동작 줄이기'를 켠 사용자에게는 애니메이션 없이 바로 보여준다.
 */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={cn(
        inView
          ? "animate-in fade-in slide-in-from-bottom-4 duration-700"
          : "opacity-0",
        "motion-reduce:animate-none motion-reduce:opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
