import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import Reveal from "./reveal";
import { useStartPath } from "./use-start-path";

export default function LandingCta() {
  const startPath = useStartPath();

  return (
    <section className="bg-brand text-brand-foreground">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center lg:px-8">
        <h2 className="font-brand text-4xl lg:text-5xl">여행을 단순하게</h2>
        <p className="text-lg">다음 여행, 첫 프로젝트부터 만들어 보세요.</p>
        <Button asChild variant="outline" size="xl" className="px-8">
          <Link to={startPath}>시작하기</Link>
        </Button>
      </Reveal>
    </section>
  );
}
