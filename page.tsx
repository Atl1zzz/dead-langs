import { Skull } from "lucide-react";
import { deadLanguages, zombies, suspects } from "@/lib/dead-languages";
import { GraveyardSection, ZombieSection, CandleButton } from "@/components/grave-section";
import { TimelineSection, SuspectsSection } from "@/components/memory-sections";

export default function IndexPage() {
  const totalYears = deadLanguages.reduce(
    (sum, language) => sum + (language.died - language.born),
    0
  );

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <div
        className="starfield pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-60"
        aria-hidden
      />
      <div className="candlelight pointer-events-none fixed inset-0" aria-hidden />

      <header className="relative z-10 flex flex-col items-center px-4 pt-16 text-center">
        <div className="flex items-center gap-3 text-zinc-300">
          <Skull className="size-8" aria-hidden />
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Кладбище языков программирования
          </h1>
        </div>
        <p className="mt-5 max-w-xl text-balance text-sm leading-relaxed text-zinc-400 sm:text-base">
          Здесь покоятся языки, которые когда-то правили кодом. Пройдитесь по аллее,
          поставьте свечу и проверьте отдел зомби — не все мёртвые действительно умерли
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-600">
          1942 — 2020 · всего прожито лет: {totalYears}
        </p>
        <div className="mt-6">
          <CandleButton />
        </div>
      </header>

      <main className="relative z-10">
        <GraveyardSection languages={deadLanguages} />
        <ZombieSection zombies={zombies} />
        <TimelineSection languages={deadLanguages} />
        <SuspectsSection suspects={suspects} />
      </main>

      <footer className="relative z-10 mb-10 mt-8 px-4 text-center">
        <div className="fence mx-auto mb-6 max-w-md" />
        <p className="font-mono text-xs text-zinc-600">
          Уходя, погасите свечу · сайт не несёт ответственности за воскрешение
        </p>
      </footer>
    </div>
  );
}