/**
 * 랜딩 페이지에 쓰이는 앱 화면 미디어 (스크린샷 + 반복 재생 영상)
 *
 * - 모두 로컬 데모 DB(가상의 사용자·프로젝트)로 캡처했다. 1600x1200, 4:3
 * - 스크린샷(webp)은 영상 로딩 전 포스터, 그리고 '동작 줄이기' 사용자용 정지 화면으로 쓴다.
 * - 영상은 webm(VP9)을 우선 쓰고, 지원하지 않는 브라우저(Safari 일부)는 mp4(H.264)를 쓴다.
 *
 * 교체 방법: src/assets/landing/ 의 같은 이름 파일을 덮어쓰면 된다.
 * 파일 이름 규칙: {장면}-{light|dark}.{webp|webm|mp4}
 */
import heroLightPoster from "@/assets/landing/hero-light.webp";
import heroLightWebm from "@/assets/landing/hero-light.webm";
import heroLightMp4 from "@/assets/landing/hero-light.mp4";
import heroDarkPoster from "@/assets/landing/hero-dark.webp";
import heroDarkWebm from "@/assets/landing/hero-dark.webm";
import heroDarkMp4 from "@/assets/landing/hero-dark.mp4";
import createProjectLightPoster from "@/assets/landing/create-project-light.webp";
import createProjectLightWebm from "@/assets/landing/create-project-light.webm";
import createProjectLightMp4 from "@/assets/landing/create-project-light.mp4";
import createProjectDarkPoster from "@/assets/landing/create-project-dark.webp";
import createProjectDarkWebm from "@/assets/landing/create-project-dark.webm";
import createProjectDarkMp4 from "@/assets/landing/create-project-dark.mp4";
import joinProjectLightPoster from "@/assets/landing/join-project-light.webp";
import joinProjectLightWebm from "@/assets/landing/join-project-light.webm";
import joinProjectLightMp4 from "@/assets/landing/join-project-light.mp4";
import joinProjectDarkPoster from "@/assets/landing/join-project-dark.webp";
import joinProjectDarkWebm from "@/assets/landing/join-project-dark.webm";
import joinProjectDarkMp4 from "@/assets/landing/join-project-dark.mp4";
import todoListLightPoster from "@/assets/landing/todo-list-light.webp";
import todoListLightWebm from "@/assets/landing/todo-list-light.webm";
import todoListLightMp4 from "@/assets/landing/todo-list-light.mp4";
import todoListDarkPoster from "@/assets/landing/todo-list-dark.webp";
import todoListDarkWebm from "@/assets/landing/todo-list-dark.webm";
import todoListDarkMp4 from "@/assets/landing/todo-list-dark.mp4";
import calendarLightPoster from "@/assets/landing/calendar-light.webp";
import calendarLightWebm from "@/assets/landing/calendar-light.webm";
import calendarLightMp4 from "@/assets/landing/calendar-light.mp4";
import calendarDarkPoster from "@/assets/landing/calendar-dark.webp";
import calendarDarkWebm from "@/assets/landing/calendar-dark.webm";
import calendarDarkMp4 from "@/assets/landing/calendar-dark.mp4";

export type LandingVideoSource = { webm: string; mp4: string };

export type LandingMedia = {
  /** 정지 화면 (영상 포스터 겸용) */
  poster: { light: string; dark: string };
  /** 반복 재생 영상 */
  video: { light: LandingVideoSource; dark: LandingVideoSource };
};

export const LANDING_MEDIA = {
  /** 히어로: 프로젝트 목록 → 일정 → 캘린더 둘러보기 */
  hero: {
    poster: { light: heroLightPoster, dark: heroDarkPoster },
    video: {
      light: { webm: heroLightWebm, mp4: heroLightMp4 },
      dark: { webm: heroDarkWebm, mp4: heroDarkMp4 },
    },
  },
  /** 1단계: 새 프로젝트 정보 입력 */
  createProject: {
    poster: { light: createProjectLightPoster, dark: createProjectDarkPoster },
    video: {
      light: { webm: createProjectLightWebm, mp4: createProjectLightMp4 },
      dark: { webm: createProjectDarkWebm, mp4: createProjectDarkMp4 },
    },
  },
  /** 2단계: 비밀번호로 프로젝트 참여 */
  joinProject: {
    poster: { light: joinProjectLightPoster, dark: joinProjectDarkPoster },
    video: {
      light: { webm: joinProjectLightWebm, mp4: joinProjectLightMp4 },
      dark: { webm: joinProjectDarkWebm, mp4: joinProjectDarkMp4 },
    },
  },
  /** 3단계: 일정 후보 등록 */
  todoList: {
    poster: { light: todoListLightPoster, dark: todoListDarkPoster },
    video: {
      light: { webm: todoListLightWebm, mp4: todoListLightMp4 },
      dark: { webm: todoListDarkWebm, mp4: todoListDarkMp4 },
    },
  },
  /** 4단계: 확정 체크 후 캘린더에서 확인 */
  calendar: {
    poster: { light: calendarLightPoster, dark: calendarDarkPoster },
    video: {
      light: { webm: calendarLightWebm, mp4: calendarLightMp4 },
      dark: { webm: calendarDarkWebm, mp4: calendarDarkMp4 },
    },
  },
} satisfies Record<string, LandingMedia>;
