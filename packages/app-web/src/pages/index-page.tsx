import LandingHeader from "@/components/landing/landing-header";
import LandingHero from "@/components/landing/landing-hero";
import LandingFeatures from "@/components/landing/landing-features";
import LandingHowTo from "@/components/landing/landing-how-to";
import LandingExtras from "@/components/landing/landing-extras";
import LandingCta from "@/components/landing/landing-cta";
import LandingFooter from "@/components/landing/landing-footer";

/** 소개(랜딩) 페이지: 앱 화면 틀(사이드바·하단 내비게이션) 없이 단독으로 보여준다 */
export default function IndexPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingHowTo />
        <LandingExtras />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
