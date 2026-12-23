import { deleteEvent } from "@/api/event";
import type { UseMutationCallback } from "@itinerary/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidateProjectEvents } from "./invalidate-project-events";

export function useDeleteEvent(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteEvent,
    onSuccess: (deletedEvent) => {
      if (callbacks?.onSuccess) callbacks.onSuccess();

      invalidateProjectEvents(queryClient, deletedEvent.project_id);
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
