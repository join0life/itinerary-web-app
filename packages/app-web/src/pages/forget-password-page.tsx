import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRequestPasswordResetEmail } from "@/hooks/mutations/use-request-password-reset-email";
import { generateErrorMessage } from "@itinerary/shared";
import { useState } from "react";
import { toast } from "sonner";

export default function ForgetPasswordPage() {
  const [email, setEmail] = useState("");

  const {
    mutate: requestPasswordResetEmail,
    isPending: isRequestPasswordResetEmailPending,
  } = useRequestPasswordResetEmail({
    onSuccess: () => {
      toast.info("인증 메일이 발송되었습니다.", {
        position: "top-center",
      });
      setEmail("");
    },
    onError: (error) => {
      toast.error(generateErrorMessage(error), {
        position: "top-center",
      });
      setEmail("");
    },
  });

  const handleSendEmailClick = () => {
    if (email.trim() === "") return;
    requestPasswordResetEmail(email);
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5">
      <div className="text-xl font-bold">비밀번호를 잊으셨나요?</div>
      <div className="text-muted-foreground">
        이메일로 비밀번호를 재설정할 수 있는 인증 링크를 보내드립니다.
      </div>
      <div>
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="example@abc.com"
          className="mb-2 px-4 py-6"
          disabled={isRequestPasswordResetEmailPending}
        ></Input>
      </div>
      <Button
        onClick={handleSendEmailClick}
        disabled={isRequestPasswordResetEmailPending}
      >
        인증 메일 요청하기
      </Button>
    </div>
  );
}
