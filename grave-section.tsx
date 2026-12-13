"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skull, Flame } from "lucide-react";
import type { DeadLanguage, ZombieLanguage } from "@/lib/dead-languages";

function Grave({ language }: { language: DeadLanguage }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative mx-auto w-full max-w-[220px] cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950 rounded-lg"
        aria-label={`История языка ${language.name}`}
      >
        <div className="rounded-t-[999px] border-2 border-b-0 border-zinc-700 bg-gradient-to-b from-zinc-800 to-zinc-900 px-6 pt-8 pb-10 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6),0_10px_24px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-zinc-500 group-focus-visible:-translate-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            {language.born} — {language.died}
          </p>
          <h3 className="engraved mt-3 text-lg font-bold text-zinc-100">{language.name}</h3>
          <div className="mx-auto mt-4 w-10 border-t border-dashed border-zinc-600" />
          <p className="engraved mt-4 text-[11px] leading-snug text-zinc-400">
            {language.epitaph}
          </p>
        </div>
        <div className="mx-2 h-1.5 rounded-b-sm bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
        <div className="mx-6 mt-1 h-2.5 rounded-[100%] bg-zinc-800/80 blur-[2px] transition-colors group-hover:bg-zinc-700/80" />
      </button>

      <DialogContent className="border-zinc-800 bg-zinc-950 text-zinc-100 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-baseline justify-between gap-4 text-2xl">
            <span className="engraved">{language.name}</span>
            <span className="font-mono text-xs font-normal tracking-[0.2em] text-zinc-500">
              {language.born} — {language.died}
            </span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
          <p className="italic text-amber-200/90">«{language.epitaph}»</p>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Причина смерти
            </p>
            <p>{language.cause}</p>
            {language.killer && (
              <p className="mt-3 text-xs text-zinc-500">
                Предполагаемый убийца:{" "}
                <span className="font-semibold text-red-400/90">{language.killer}</span>
              </p>
            )}
          </div>
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Наследие
            </p>
            <p>{language.legacy}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ZombieCard({ zombie }: { zombie: ZombieLanguage }) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-emerald-900/60 bg-emerald-950/20 p-5 transition-colors hover:border-emerald-800">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-mono text-base font-bold text-emerald-300/90">{zombie.name}</h3>
          <span className="font-mono text-xs text-emerald-200/60">с {zombie.born}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{zombie.habitat}</p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-500">{zombie.note}</p>
      </div>
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-emerald-200/70">
          <span>жив</span>
          <span>{zombie.level}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500/70"
            style={{ width: `${zombie.level}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function GraveyardSection({ languages }: { languages: DeadLanguage[] }) {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
        Участок заслуженных языков
      </h2>
      <p className="mt-3 text-center text-sm text-zinc-500">
        Нажмите на надгробие, чтобы прочитать дело
      </p>
      <div className="mt-12 grid grid-cols-2 justify-items-center gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-5">
        {languages.map((language) => (
          <Grave key={language.name} language={language} />
        ))}
      </div>
    </section>
  );
}

export function ZombieSection({ zombies }: { zombies: ZombieLanguage[] }) {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 py-16">
      <div className="mb-10 flex items-center gap-4">
        <div className="fence flex-1" />
        <h2 className="flex items-center gap-2 whitespace-nowrap text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          <Skull className="size-5 text-emerald-500/80" aria-hidden />
          Отдел зомби
        </h2>
        <div className="fence flex-1" />
      </div>
      <p className="mx-auto max-w-xl text-center text-sm leading-relaxed text-zinc-500">
        Формально мертвы, но до сих пор ходят и едят: производственные системы,
        банкоматы и военные контракты не дают им покинуть этот мир
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {zombies.map((zombie) => (
          <ZombieCard key={zombie.name} zombie={zombie} />
        ))}
      </div>
    </section>
  );
}

export function CandleButton() {
  const [lit, setLit] = useState(false);

  const toggle = () => {
    const next = !lit;
    setLit(next);
    document.documentElement.classList.toggle("candle-lit", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={lit}
      className="group flex flex-col items-center gap-2 rounded-lg px-4 py-3 text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
    >
      <span
        className={`flame ${lit ? "" : "opacity-40"}`}
        style={{ transition: "opacity 0.4s ease" }}
      >
        <Flame className={`size-6 ${lit ? "text-amber-400" : "text-zinc-500"}`} aria-hidden />
      </span>
      <span>{lit ? "Погасить свечу" : "Зажечь свечу"}</span>
    </button>
  );
}