import { cn } from "@itinerary/shared";
import { Outlet, useLocation, useMatch } from "react-router";
import BottomNavigationBar from "./bottom-navigation-bar";
import SideNavigationBar from "./side-navigation-bar";
import GlobalHeader from "./header/global-header";
import ProjectHeader from "./header/project-header";

/**
 * 반응형 레이아웃
 * - ~md(767px):  모바일 셸(max-w-app-shell) + 하단 내비게이션
 * - md(768px)~:  셸 폭 확장(max-w-app-shell-md) + 하단 내비게이션
 * - lg(1024px)~: 왼쪽 사이드 내비게이션 + 나머지 영역을 꽉 채우는 콘텐츠
 */
export default function GlobalLayout() {
  const location = useLocation();
  const isIndexPage = location.pathname === "/";
  const isTodoPage = !!useMatch("/project/:projectId/todo");
  const isCalendarPage = !!useMatch("/project/:projectId/calendar");

  const isProjectHeaderPage = isTodoPage || isCalendarPage;

  return (
    <div className="lg:flex">
      <SideNavigationBar />

      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "max-w-app-shell md:max-w-app-shell-md m-auto flex flex-col shadow-xl lg:max-w-none lg:shadow-none",
            // 캘린더는 화면 높이에 고정하고 시간 블록만 내부 스크롤
            isCalendarPage ? "h-dvh" : "min-h-dvh",
          )}
        >
          {!isProjectHeaderPage ? <GlobalHeader /> : <ProjectHeader />}
          <main
            className={cn(
              "m-auto h-full w-full flex-1",
              // 캘린더는 그리드 선이 화면 끝까지 닿도록 좌우 여백 없이 배치
              // (내부 요소 여백은 캘린더 컴포넌트에서 헤더와 동일하게 처리)
              !isIndexPage && !isCalendarPage && "px-4 py-6 lg:px-8 lg:py-8",
              isCalendarPage && "flex min-h-0 flex-col pt-6 lg:pt-8",
            )}
          >
            <Outlet />
          </main>

          {isIndexPage && (
            <footer className="text-muted-foreground border-t py-10 text-center">
              @join0life
            </footer>
          )}

          <BottomNavigationBar />
        </div>
      </div>
    </div>
  );
}
