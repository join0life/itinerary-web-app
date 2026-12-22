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
 * - lg(1024px)~: 왼쪽 사이드 내비게이션 + 콘텐츠(max-w-content-lg)
 * - xl(1280px)~: 콘텐츠 폭 확장(max-w-content-xl)
 */
export default function GlobalLayout() {
  const location = useLocation();
  const isIndexPage = location.pathname === "/";
  const isTodoPage = !!useMatch("/project/:projectId/todo");
  const isCalendarPage = !!useMatch("/project/:projectId/calendar");

  const isProjectHeaderPage = isTodoPage || isCalendarPage;

  return (
    <div className="lg:flex">
      <SideNavigationBar className="hidden lg:flex" />

      <div className="min-w-0 flex-1">
        <div className="max-w-app-shell md:max-w-app-shell-md lg:max-w-content-lg xl:max-w-content-xl m-auto flex min-h-dvh flex-col shadow-xl lg:shadow-none">
          {!isProjectHeaderPage ? <GlobalHeader /> : <ProjectHeader />}
          <main
            className={cn(
              "m-auto h-full w-full flex-1",
              !isIndexPage && "px-4 py-6 lg:px-8 lg:py-8",
            )}
          >
            <Outlet />
          </main>

          {isIndexPage && (
            <footer className="text-muted-foreground border-t py-10 text-center">
              @join0life
            </footer>
          )}

          <BottomNavigationBar className="lg:hidden" />
        </div>
      </div>
    </div>
  );
}
