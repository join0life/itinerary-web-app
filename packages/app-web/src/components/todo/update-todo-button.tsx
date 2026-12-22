import { useOpenEditTodoModal } from "@/store/todo-editor-modal";
import { Button } from "../ui/button";
import type { Event } from "@itinerary/shared";

export default function UpdateTodoButton(props: Event) {
  const openTodoEditorModal = useOpenEditTodoModal();

  const handleButtonClick = () => {
    openTodoEditorModal({
      projectId: props.project_id,
      id: props.id,
      title: props.title,
      allday: props.allday,
      startAt: props.start_at ? new Date(props.start_at) : null,
      endAt: props.end_at ? new Date(props.end_at) : null,
      location: props.location,
      memo: props.memo,
      isConfirmed: props.is_confirmed,
      ownerNickname: props.owner?.nickname,
    });
  };
  return (
    <Button onClick={handleButtonClick} size="xs" variant="outline">
      수정
    </Button>
  );
}
