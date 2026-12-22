import { LogIn, MonitorSmartphone, Moon, type LucideIcon } from "lucide-react";
import Reveal from "./reveal";

const EXTRAS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Moon,
    title: "다크 모드",
    description: "밤에도 눈이 편하도록 다크 모드를 지원해요.",
  },
  {
    icon: MonitorSmartphone,
    title: "어디서나",
    description: "휴대폰과 PC 모두 화면 크기에 맞춰 보여요.",
  },
  {
    icon: LogIn,
    title: "간편 로그인",
    description: "Google 계정으로 바로 시작할 수 있어요.",
  },
];

export default function LandingExtras() {
  return (
    <section className="border-t">
      <ul className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3 lg:px-8">
        {EXTRAS.map(({ icon: Icon, title, description }) => (
          <li key={title}>
            <Reveal className="flex items-start gap-4">
              <Icon
                className="text-brand-strong mt-0.5 h-6 w-6 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
