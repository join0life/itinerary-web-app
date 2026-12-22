import { joinProject } from "@/api/project";
import { QUERY_KEYS } from "@itinerary/shared";
import type { UseMutationCallback } from "@itinerary/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useJoinProject(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: joinProject,
    onSuccess: async (_, variables) => {
      // 멤버 정보가 갱신된 뒤에 콜백(일정 페이지 이동)을 실행한다.
      // 먼저 이동하면 일정 페이지가 '멤버 아님' 상태의 캐시를 보고 목록으로 되돌려 보낸다.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.project.byId(variables.projectId),
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.project_members.listByProject(
            variables.projectId,
          ),
        }),
      ]);

      if (callbacks?.onSuccess) callbacks.onSuccess();
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
