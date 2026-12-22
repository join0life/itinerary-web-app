import { useDeleteEvent } from "@/hooks/mutations/event/use-delete-event";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useOpenAlertModal } from "@/store/use-alert-modal";
import { generateErrorMessage } from "@itinerary/shared";

export default function DeleteTodoButton({
  id,
  title,
  ownerNickname,
}: {
  id: number;
  title: string;
  ownerNickname?: string;
}) {
  const openAlertModal = useOpenAlertModal();

  const { mutate: deleteTodo, isPending: isDeleteTodoPending } = useDeleteEvent(
    {
      onSuccess: () => {
        toast.success("일정이 삭제되었습니다.", {
          position: "top-center",
        });
      },
      onError: (error) => {
        toast.error(generateErrorMessage(error), {
          position: "top-center",
        });
      },
    },
  );

  const handleDeleteClick = () => {
    openAlertModal({
      title: "일정 삭제",
      description: ownerNickname
        ? `${ownerNickname}님의 일정 '${title}'을(를) 삭제하시겠습니까?`
        : `'${title}' 일정을 삭제하시겠습니까?`,
      onPositive: () => {
        deleteTodo(id);
      },
    });
  };

  return (
    <Button
      disabled={isDeleteTodoPending}
      onClick={handleDeleteClick}
      size="xs"
      variant="destructive"
    >
      삭제
    </Button>
  );
}
