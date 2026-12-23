import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import LandingVideo from "./landing-video";
import { LANDING_MEDIA } from "./landing-media";
import { useStartPath } from "./use-start-path";

export default function LandingHero() {
  const startPath = useStartPath();

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
      <div className="animate-in fade-in slide-in-from-bottom-4 flex flex-col items-start gap-6 duration-700 motion-reduce:animate-none">
        <span className="bg-brand-subtle text-brand-strong rounded-full px-3 py-1 text-sm font-medium">
          함께 짜는 여행 일정
        </span>
        <h1 className="font-brand text-5xl leading-tight lg:text-6xl">
          여행을 단순하게
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          흩어진 여행 계획을 한 프로젝트에 모으고,
          <br className="hidden sm:block" /> 함께 정한 일정만 캘린더에서
          확인해요.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="xl" className="px-8">
            <Link to={startPath}>시작하기</Link>
          </Button>
          <Button asChild variant="outline" size="xl" className="px-8">
            <a href="#how-to">이용 방법</a>
          </Button>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 motion-reduce:animate-none">
        <LandingVideo
          priority
          media={LANDING_MEDIA.hero}
          alt="프로젝트에 입장해 일정 목록과 주간 캘린더를 둘러보는 화면"
        />
      </div>
    </section>
  );
}
