import { useSession } from "@/store/session";

/** '시작하기' 버튼 목적지: 로그인했으면 프로젝트 목록, 아니면 로그인 화면 */
export function useStartPath() {
  const session = useSession();
  return session ? "/project" : "/sign-in";
}
