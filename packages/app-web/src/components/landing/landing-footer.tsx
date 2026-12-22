import airplane from "@/assets/airplane.png";

export default function LandingFooter() {
  return (
    <footer className="text-muted-foreground border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-10 text-sm sm:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <img src={airplane} alt="" className="h-5 w-5" />
          <span className="font-brand text-foreground">단순여행</span>
        </div>
        <span>@join0life</span>
      </div>
    </footer>
  );
}
