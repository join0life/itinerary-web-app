import { QUERY_KEYS } from "@itinerary/shared";
import type { QueryClient } from "@tanstack/react-query";

/**
 * 한 프로젝트의 일정이 바뀌었을 때 그 프로젝트의 일정 목록과 캘린더(확정 일정)만 갱신한다.
 * 팀원이 수정한 일정도 목록·캘린더 양쪽에 바로 반영되도록 두 키를 함께 무효화한다.
 */
export function invalidateProjectEvents(
  queryClient: QueryClient,
  projectId: number,
) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.event.listByProject(projectId),
    }),
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.event.confirmed(projectId),
    }),
  ]);
}
