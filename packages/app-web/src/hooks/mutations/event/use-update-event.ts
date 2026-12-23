import { updateEvent } from "@/api/event";
import { QUERY_KEYS } from "@itinerary/shared";
import type {
  EventItemWithConfirmButton,
  UseMutationCallback,
} from "@itinerary/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invalidateProjectEvents } from "./invalidate-project-events";

export function useUpdateEvent(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEvent,

    onMutate: async (updatedEvent) => {
      await queryClient.cancelQueries({
        queryKey: QUERY_KEYS.event.listByProject(updatedEvent.project_id!),
      });

      const prevEvents = queryClient.getQueryData<EventItemWithConfirmButton[]>(
        QUERY_KEYS.event.listByProject(updatedEvent.project_id!),
      );
      queryClient.setQueryData<EventItemWithConfirmButton[]>(
        QUERY_KEYS.event.listByProject(updatedEvent.project_id!),
        (prevEvents) => {
          if (!prevEvents) return [];
          return prevEvents.map((prevEvent) =>
            prevEvent.id === updatedEvent.id
              ? { ...prevEvent, ...updatedEvent }
              : prevEvent,
          );
        },
      );

      return { prevEvents };
    },

    onError: (error, variables, context) => {
      if (context && context.prevEvents) {
        queryClient.setQueryData<EventItemWithConfirmButton[]>(
          QUERY_KEYS.event.listByProject(variables.project_id!),
          context.prevEvents,
        );
      }
      if (callbacks?.onError) callbacks.onError(error);
    },

    onSuccess: (_, variables) => {
      invalidateProjectEvents(queryClient, variables.project_id!);
      if (callbacks?.onSuccess) callbacks.onSuccess();
    },
  });
}
