import { Link } from "react-router";
import airplane from "@/assets/airplane.png";
import { Button } from "@/components/ui/button";
import ThemeButton from "@/components/layout/header/theme-button";
import { useSession } from "@/store/session";

export default function LandingHeader() {
  const session = useSession();

  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={airplane} alt="" className="h-6 w-6" />
          <span className="font-brand text-lg font-bold">단순여행</span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeButton />
          <Button asChild variant={session ? "outline" : "brand"} size="sm">
            <Link to={session ? "/project" : "/sign-in"}>
              {session ? "내 프로젝트" : "로그인"}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
