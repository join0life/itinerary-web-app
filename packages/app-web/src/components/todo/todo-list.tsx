import { useEventsData } from "@/hooks/queries/use-events-data";
import airplaneYellow from "@/assets/airplane-yellow.png";
import type { GroupedByUser } from "@itinerary/shared";
import Fallback from "../fallback";
import Loader from "../loader";
import EmptyTodo from "../empty-todo";
import TodoItem from "./todo-item";

export default function TodoList({ projectId }: { projectId: number }) {
  const { data, error, isPending } = useEventsData(projectId);

  const groupedByUser = data?.reduce(
    (acc, event) => {
      if (!event.owner) return acc;
      const userId = event.owner.id;

      if (!acc[userId]) {
        acc[userId] = {
          owner: event.owner,
          events: [],
        };
      }

      acc[userId].events.push(event);
      return acc;
    },
    {} as Record<string, GroupedByUser>,
  );

  const grouped = groupedByUser && Object.values(groupedByUser);

  if (error) return <Fallback />;
  if (isPending) return <Loader />;
  if (!grouped || grouped.length === 0) return <EmptyTodo />;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-12">
      {grouped?.map(({ owner, events }) => (
        <div key={owner.id} className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <img
              className="h-6 w-6 rounded-full object-cover"
              src={airplaneYellow}
            ></img>
            <div className="text-sm font-semibold">{owner.nickname}</div>
          </div>

          {events.map((event) => (
            <TodoItem {...event} key={event.id} />
          ))}
        </div>
      ))}
    </div>
  );
}
