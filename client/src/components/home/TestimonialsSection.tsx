import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonialsData } from '@/data/homepage';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MYG_EASE } from '@/lib/motion';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonialsData[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  return (
    <section className="bg-myg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="09"
            eyebrow="Customer Voices"
            title="Trusted Across Every Division."
            description="Verified reviews from smartphone buyers, collectors, and express repair clients."
            action={
              <div className="flex items-center gap-3 border border-myg-border bg-myg-surface px-4 py-2.5">
                <div className="flex items-center gap-0.5 text-myg-orange" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-myg-orange" />
                  ))}
                </div>
                <span className="font-mono text-xs font-semibold text-myg-black tabular-nums">
                  4.9 / 5.0
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                  (2,400+)
                </span>
              </div>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Active Quote */}
          <div className="flex flex-col justify-between border border-myg-black bg-myg-surface p-8 sm:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MYG_EASE }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-myg-orange">
                    {active.category}
                  </span>
                  <div className="flex items-center gap-0.5 text-myg-orange">
                    {Array.from({ length: active.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-myg-orange" />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-6 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-myg-black md:text-3xl">
                  “{active.quote}”
                </blockquote>

                <div className="mt-8 border-t border-myg-border pt-5">
                  <p className="font-display text-base font-bold text-myg-black">{active.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-myg-muted">
                    {active.role} · {active.purchase}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-myg-muted tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(testimonialsData.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center border border-myg-black bg-myg-white text-myg-black transition-colors hover:bg-myg-black hover:text-myg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center border border-myg-black bg-myg-white text-myg-black transition-colors hover:bg-myg-black hover:text-myg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Selectable Quote List */}
          <StaggerGrid className="divide-y divide-myg-border border-y border-myg-border lg:col-span-5">
            {testimonialsData.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  data-stagger-item
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-start justify-between gap-4 px-4 py-5 text-left transition-colors ${
                    isSelected ? 'bg-myg-black text-myg-white' : 'bg-myg-white text-myg-black hover:bg-myg-surface'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isSelected ? 'text-myg-orange' : 'text-myg-muted'
                      }`}
                    >
                      {item.category}
                    </p>
                    <p className="mt-1 font-display text-base font-bold">{item.name}</p>
                    <p
                      className={`mt-1 text-xs ${
                        isSelected ? 'text-myg-muted-dark' : 'text-myg-muted'
                      }`}
                    >
                      {item.verifiedDate}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-myg-orange' : 'text-myg-muted'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}

