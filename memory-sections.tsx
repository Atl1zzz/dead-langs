import { Camera } from "lucide-react";
import type { Suspect } from "@/lib/dead-languages";

export function TimelineSection({
  languages,
}: {
  languages: { name: string; born: number; died: number; epitaph: string }[];
}) {
  const sorted = [...languages].sort((a, b) => a.died - b.died);

  return (
    <section className="relative mx-auto w-full max-w-3xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
        Хроника смертей
      </h2>
      <p className="mt-3 text-center text-sm text-zinc-500">
        От первых «крещений» до последних вспышек
      </p>
      <ol className="relative mt-12 space-y-10 border-l border-zinc-800 pl-8">
        {sorted.map((language) => (
          <li key={language.name} className="relative">
            <span
              className="absolute -left-[38px] top-1.5 size-2.5 rounded-full bg-zinc-700 ring-4 ring-zinc-950"
              aria-hidden
            />
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500">{language.died}</p>
            <h3 className="mt-1 font-semibold text-zinc-100">
              {language.name}
              <span className="ml-2 font-mono text-xs font-normal text-zinc-600">
                прожил {language.died - language.born} лет
              </span>
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{language.epitaph}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SuspectsSection({ suspects }: { suspects: Suspect[] }) {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 py-16">
      <div className="mb-10 flex items-center gap-4">
        <div className="fence flex-1" />
        <h2 className="flex items-center gap-2 whitespace-nowrap text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          <Camera className="size-5 text-red-400/80" aria-hidden />
          Улики: кто их убил
        </h2>
        <div className="fence flex-1" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {suspects.map((suspect) => (
          <article
            key={suspect.victim}
            className="flex flex-col rounded-lg border border-zinc-800/80 bg-zinc-900/30 p-5 transition-colors hover:border-zinc-700"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-semibold text-zinc-100">{suspect.name}</h3>
              <span className="font-mono text-xs text-zinc-500">{suspect.year}</span>
            </div>
            <p className="mt-2 text-sm text-zinc-400">
              Орудие: <span className="text-zinc-300">{suspect.weapon}</span>
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Жертва: <span className="text-red-400/90">{suspect.victim}</span>
            </p>
            <p className="mt-3 border-t border-zinc-800/80 pt-3 text-xs italic leading-relaxed text-zinc-500">
              Приметы: {suspect.trait}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}