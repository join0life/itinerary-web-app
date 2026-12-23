import { AuthError } from "@supabase/supabase-js";

const AUTH_ERROR_MESSAGE_MAP: Record<string, string> = {
  email_exists: "이미 사용 중인 이메일입니다.",
  phone_exists: "이미 사용 중인 전화번호입니다.",
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  user_not_found: "해당 유저를 찾을 수 없습니다.",
  session_expired: "세션이 만료되었습니다. 다시 로그인해주세요.",
  email_not_confirmed: "이메일 인증이 필요합니다.",
  phone_not_confirmed: "전화번호 인증이 필요합니다.",
  weak_password: "비밀번호가 너무 약합니다.",
  signup_disabled: "현재 회원가입이 불가능한 상태입니다.",
  user_already_exists: "이미 가입된 사용자입니다.",
  captcha_failed: "보안 인증에 실패했습니다. 다시 시도해주세요.",
  over_email_send_rate_limit:
    "이메일 전송 한도를 초과했습니다. 잠시 후 다시 시도해주세요.",
  over_sms_send_rate_limit:
    "문자 전송 한도를 초과했습니다. 잠시 후 다시 시도해주세요.",
  otp_expired: "OTP 코드가 만료되었습니다. 다시 시도해주세요.",
  otp_disabled: "OTP 사용이 비활성화되어 있습니다.",
  email_address_invalid: "유효하지 않은 이메일 주소입니다.",
  same_password: "이전과 동일한 비밀번호는 사용할 수 없습니다.",
  validation_failed: "이메일 주소가 올바르게 입력되지 않았습니다",
};

// PostgREST / Postgres 에러 코드 → 사용자 메시지
// 일정·프로젝트 등 여러 화면에서 함께 쓰므로 특정 도메인에 한정하지 않는 문구로 둔다.
// - PGRST116: .single() 결과가 0행 (RLS로 대상 행이 보이지 않거나 이미 삭제됨)
// - 42501: 권한 부족 (RLS 위반, 작성자/프로젝트 변경 방지 트리거 등)
const DATABASE_ERROR_MESSAGE_MAP: Record<string, string> = {
  PGRST116:
    "대상을 찾을 수 없거나 권한이 없습니다. 새로고침 후 다시 시도해 주세요.",
  "42501": "이 작업을 수행할 권한이 없습니다.",
};

type PostgrestErrorLike = {
  code: string;
  message: string;
  details: unknown;
  hint: unknown;
};

// supabase-js는 throwOnError를 쓰지 않으면 PostgrestError 인스턴스가 아니라
// 응답 JSON을 파싱한 일반 객체를 error로 반환하므로 instanceof로는 판별할 수 없다.
// 대신 PostgREST 에러 응답의 필드 구성(code·message·details·hint)으로 판별한다.
function isPostgrestError(error: unknown): error is PostgrestErrorLike {
  return (
    typeof error === "object" &&
    error !== null &&
    !(error instanceof AuthError) &&
    "code" in error &&
    typeof error.code === "string" &&
    "message" in error &&
    typeof error.message === "string" &&
    "details" in error &&
    "hint" in error
  );
}

export function generateErrorMessage(error: unknown) {
  if (isPostgrestError(error) && DATABASE_ERROR_MESSAGE_MAP[error.code]) {
    return DATABASE_ERROR_MESSAGE_MAP[error.code];
  }

  if (error instanceof AuthError && error.code) {
    return (
      AUTH_ERROR_MESSAGE_MAP[error.code] ??
      "알 수 없는 인증 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
    );
  }

  return "문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
}
