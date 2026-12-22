import { deleteEvent } from "@/api/event";
import { QUERY_KEYS } from "@itinerary/shared";
import type { UseMutationCallback } from "@itinerary/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteEvent(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      if (callbacks?.onSuccess) callbacks.onSuccess();

      // 일정 목록(listByProject)뿐 아니라 캘린더(confirmed)도 함께 갱신
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.event.all });
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
