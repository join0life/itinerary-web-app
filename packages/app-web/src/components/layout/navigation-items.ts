import { useRecentProjectId } from "@/store/recent-project-id";
import {
  Calendar,
  Folder,
  Home,
  ListTodo,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  /** true면 현재 경로와 일치해도 활성 상태로 표시하지 않는다 (fallback 링크용) */
  inactive?: boolean;
};

// 하단 내비게이션(모바일·태블릿)과 사이드 내비게이션(데스크톱)이 공유하는 메뉴 정의
export function useNavigationItems(): NavigationItem[] {
  const recentProjectId = useRecentProjectId();

  // 아직 방문한 프로젝트가 없으면 /project/null/... 같은 잘못된 경로 대신
  // 프로젝트 목록으로 보낸다. 이때 '프로젝트' 메뉴와 함께 활성화되지 않도록 inactive 처리.
  const projectPath = (page: "todo" | "calendar") =>
    recentProjectId
      ? { to: `/project/${recentProjectId}/${page}` }
      : { to: "/project", inactive: true };

  return [
    { to: "/", label: "소개", icon: Home },
    { to: "/project", label: "프로젝트", icon: Folder, end: true },
    { ...projectPath("todo"), label: "일정", icon: ListTodo },
    { ...projectPath("calendar"), label: "캘린더", icon: Calendar },
  ];
}
