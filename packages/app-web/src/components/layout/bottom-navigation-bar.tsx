import { cn } from "@itinerary/shared";
import { NavLink, useMatch } from "react-router";
import { useNavigationItems } from "./navigation-items";

export default function BottomNavigationBar({
  className,
}: {
  className?: string;
}) {
  const items = useNavigationItems();
  const isCalendarPage = !!useMatch("/project/:projectId/calendar");

  return (
    <nav
      className={cn(
        "text-muted-foreground bg-background sticky bottom-0 flex h-15 w-full items-center justify-center border-t px-1 py-2 text-xs lg:hidden",
        isCalendarPage && "z-30",
        className,
      )}
    >
      {items.map(({ to, label, icon: Icon, end, inactive }) => (
        <div
          key={label}
          className="flex w-full flex-col items-center justify-center gap-0.5"
        >
          <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive && !inactive ? "text-foreground" : ""
            }
          >
            <Icon className="m-auto w-5" />
            <div>{label}</div>
          </NavLink>
        </div>
      ))}
    </nav>
  );
}
