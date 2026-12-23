import {
  CalendarCheck,
  FolderOpen,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./reveal";
import LandingSectionHeading from "./landing-section-heading";

const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: FolderOpen,
    title: "프로젝트로 모아요",
    description:
      "여행마다 프로젝트를 만들고, 비밀번호만 공유하면 팀원이 바로 참여해요.",
  },
  {
    icon: Users,
    title: "함께 정리해요",
    description:
      "내 일정뿐 아니라 팀원이 올린 일정도 같이 고치고 정리할 수 있어요.",
  },
  {
    icon: CalendarCheck,
    title: "확정하면 캘린더로",
    description:
      "확정한 일정만 주간 캘린더에 모여서 여행 동선을 한눈에 볼 수 있어요.",
  },
];

export default function LandingFeatures() {
  return (
    <section className="bg-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 lg:px-8 lg:py-24">
        <LandingSectionHeading
          title="같이 떠나는 여행, 계획도 같이"
          description="단톡방에 흩어진 일정을 하나로 모아 정리해요."
        />

        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Reveal className="bg-card text-card-foreground rounded-card shadow-card flex h-full flex-col gap-4 border p-6">
                <div className="bg-brand-subtle text-brand-strong flex h-11 w-11 items-center justify-center rounded-full">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
