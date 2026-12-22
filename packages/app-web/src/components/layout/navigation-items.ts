import { useRecentProjectId } from "@/store/recent-project-id";
import { Calendar, Folder, Home, ListTodo, type LucideIcon } from "lucide-react";

export type NavigationItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

// 하단 내비게이션(모바일·태블릿)과 사이드 내비게이션(데스크톱)이 공유하는 메뉴 정의
export function useNavigationItems(): NavigationItem[] {
  const recentProjectId = useRecentProjectId();

  return [
    { to: "/", label: "소개", icon: Home },
    { to: "/project", label: "프로젝트", icon: Folder, end: true },
    { to: `/project/${recentProjectId}/todo`, label: "일정", icon: ListTodo },
    {
      to: `/project/${recentProjectId}/calendar`,
      label: "캘린더",
      icon: Calendar,
    },
  ];
}
