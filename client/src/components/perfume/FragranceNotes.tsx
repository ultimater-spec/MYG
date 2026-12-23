import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import type { PerfumeVisualConfig } from './perfumeData';

interface FragranceNotesProps {
  visual: PerfumeVisualConfig;
  productName: string;
}

export function FragranceNotes({ visual, productName }: FragranceNotesProps) {
  return (
    <div className="bg-[#EFE5D2] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-[#C9A96E]/40 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A6C37]">
                Olfactory Pyramid · {productName}
              </p>
              <h3 className="pf-serif mt-2 text-4xl font-medium leading-[1.02] tracking-[-0.01em] text-[#1A1714] sm:text-5xl">
                Three Movements of Scent
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#4D4438]">
              {visual.tagline}
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visual.notes.map((group) => (
            <article
              key={group.tier}
              data-stagger-item
              className="pf-note-card flex flex-col justify-between bg-[#F6F0E6] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#9C7A40]">{group.index}</span>
                  <span className="text-[#6E5B3B]">{group.tier}</span>
                </div>

                <h4 className="pf-serif mt-5 text-3xl font-medium leading-tight text-[#1A1714]">
                  {group.headline}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#4D4438]">
                  {group.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-[#C9A96E]/35 pt-5">
                {group.accords.map((accord) => (
                  <span
                    key={accord}
                    className="border border-[#C9A96E]/45 bg-[#EFE5D2]/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2A231B]"
                  >
                    {accord}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
}

