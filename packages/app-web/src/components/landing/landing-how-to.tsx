import { cn } from "@itinerary/shared";
import LandingVideo from "./landing-video";
import { LANDING_MEDIA, type LandingMedia } from "./landing-media";
import LandingSectionHeading from "./landing-section-heading";
import Reveal from "./reveal";

const STEPS: {
  title: string;
  description: string;
  media: LandingMedia;
  alt: string;
}[] = [
  {
    title: "프로젝트 만들기",
    description:
      "여행 이름과 설명, 참여 비밀번호를 입력하면 우리만의 여행 공간이 생겨요.",
    media: LANDING_MEDIA.createProject,
    alt: "새 프로젝트의 이름, 설명, 비밀번호를 입력하는 화면",
  },
  {
    title: "팀원 초대하기",
    description:
      "비밀번호를 공유하면 팀원이 프로젝트 목록에서 바로 참여할 수 있어요.",
    media: LANDING_MEDIA.joinProject,
    alt: "비밀번호를 입력해 프로젝트에 참여하는 화면",
  },
  {
    title: "일정 후보 올리기",
    description:
      "가고 싶은 곳과 시간을 각자 등록해요. 팀원별로 묶여 있어 누가 올렸는지 바로 보여요.",
    media: LANDING_MEDIA.todoList,
    alt: "새 일정을 등록하면 팀원별 일정 목록에 추가되는 화면",
  },
  {
    title: "확정하고 확인하기",
    description: "정해진 일정에 체크하면 주간 캘린더에 시간순으로 정리돼요.",
    media: LANDING_MEDIA.calendar,
    alt: "일정을 확정한 뒤 주간 캘린더에서 확인하는 화면",
  },
];

export default function LandingHowTo() {
  return (
    <section id="how-to" className="scroll-mt-15">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-20 lg:gap-24 lg:px-8 lg:py-24">
        <LandingSectionHeading
          title="이용 방법"
          description="네 단계면 여행 준비가 끝나요."
        />

        <ol className="flex flex-col gap-16 lg:gap-24">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                {/* 데스크톱에서는 텍스트와 이미지를 번갈아 배치 */}
                <div
                  className={cn(
                    "flex flex-col gap-4",
                    index % 2 === 1 && "lg:order-2",
                  )}
                >
                  <span className="bg-brand text-brand-foreground flex h-9 w-9 items-center justify-center rounded-full font-semibold">
                    {index + 1}
                  </span>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <LandingVideo media={step.media} alt={step.alt} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
