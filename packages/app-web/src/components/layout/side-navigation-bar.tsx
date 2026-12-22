import { cn } from "@itinerary/shared";
import { Link, NavLink } from "react-router";
import airplane from "@/assets/airplane.png";
import { useNavigationItems } from "./navigation-items";

// lg(1024px) 이상에서 하단 내비게이션 대신 보여주는 왼쪽 사이드바 (lg 미만에서는 숨김)
export default function SideNavigationBar({
  className,
}: {
  className?: string;
}) {
  const items = useNavigationItems();

  return (
    <aside
      className={cn(
        "bg-background w-side-navigation sticky top-0 hidden h-dvh shrink-0 flex-col border-r lg:flex",
        className,
      )}
    >
      <Link to="/" className="flex h-15 items-center gap-2 border-b px-6">
        <img src={airplane} alt="" className="h-6 w-6" />
        <span className="font-brand text-lg font-bold">단순여행</span>
      </Link>

      <nav aria-label="주요 메뉴" className="flex flex-col gap-1 p-3">
        {items.map(({ to, label, icon: Icon, end, inactive }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
                isActive &&
                  !inactive &&
                  "bg-muted text-foreground font-semibold",
              )
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
