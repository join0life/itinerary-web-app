import { Link } from "react-router";
import ThemeButton from "./theme-button";
import ProfileEnterButton from "./profile-enter-button";

export default function GlobalHeader() {
  return (
    <header className="flex h-15 shrink-0 border-b">
      <div className="m-auto flex h-full w-full items-center justify-between px-4 lg:px-8">
        {/* lg 이상에서는 사이드바에 로고가 있으므로 헤더 로고는 숨긴다 */}
        <Link to={"/"} className="lg:invisible">
          <div className="font-brand text-lg font-bold">단순여행</div>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeButton />
          <ProfileEnterButton />
        </div>
      </div>
    </header>
  );
}
