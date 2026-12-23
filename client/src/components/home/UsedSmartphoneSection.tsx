import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { ProductPrice } from '@/components/product/ProductPrice';
import { cn } from '@/lib/cn';
import { MYG_EASE } from '@/lib/motion';

const gradeDescriptions = {
  'A+': 'Pristine body — indistinguishable from new at arm’s length, 90%+ battery health.',
  A: 'Excellent cosmetic condition — faint micro-wear only under close studio inspection, 85%+ battery.',
  B: 'Light everyday wear — flawless OLED touch performance and full 12-month MYG warranty.',
} as const;

export function UsedSmartphoneSection() {
  const { addItem } = useCart();
  const [activeGrade, setActiveGrade] = useState<'A+' | 'A' | 'B'>('A+');
  const refurbPhones = productsData.filter((p) => p.category === 'refurbished-smartphones');

  return (
    <section className="border-b border-myg-border bg-myg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Used & Refurbished Smartphones"
            title="Pre-Owned. Zero Guesswork."
            description="Every device passes a documented 62-point hardware and optical audit with guaranteed battery health and a 12-month MYG warranty."
            action={
              <Link to="/category/refurbished-smartphones">
                <Button variant="secondary" size="md">
                  <span>Browse Certified Stock</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        {/* Grade Standard Switcher */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between border border-myg-border bg-myg-surface p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
                Transparent Grading Guide
              </p>

              <div className="mt-4 flex gap-2">
                {(['A+', 'A', 'B'] as const).map((grade) => {
                  const selected = activeGrade === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setActiveGrade(grade)}
                      className={cn(
                        'relative flex-1 border px-4 py-3 font-display text-lg font-bold transition-colors',
                        selected
                          ? 'border-myg-black bg-myg-black text-myg-white'
                          : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                      )}
                    >
                      Grade {grade}
                      {selected && (
                        <motion.span
                          layoutId="refurb-grade-dot"
                          className="absolute right-2 top-2 h-1.5 w-1.5 bg-myg-orange"
                          transition={{ duration: 0.25, ease: MYG_EASE }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <motion.p
                key={activeGrade}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: MYG_EASE }}
                className="mt-5 text-sm leading-relaxed text-myg-black"
              >
                {gradeDescriptions[activeGrade]}
              </motion.p>

              <ul className="mt-6 space-y-2.5 border-t border-myg-border pt-6 text-xs text-myg-black">
                {[
                  '62-point hardware & sensor verification',
                  'Minimum 85% certified battery health',
                  'Ultrasonic sanitized & factory unlocked',
                  '12-month direct MYG hardware warranty',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-myg-orange" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-px border border-myg-border bg-myg-border">
              {[
                { val: '62', label: 'Checks' },
                { val: '85%+', label: 'Battery' },
                { val: '12 MO', label: 'Warranty' },
              ].map((stat) => (
                <div key={stat.label} className="bg-myg-white px-3 py-4 text-center">
                  <p className="font-display text-xl font-bold text-myg-orange tabular-nums">
                    {stat.val}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certified Devices Cards */}
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {refurbPhones.map((phone) => (
              <article
                key={phone.id}
                data-stagger-item
                className="group flex flex-col border border-myg-border bg-myg-white transition-colors hover:border-myg-black"
              >
                <Link
                  to={`/product/${phone.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-myg-surface"
                >
                  <img
                    src={phone.imageUrl}
                    alt={phone.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <ConditionBadge condition={phone.condition} grade={phone.refurbishedGrade} />
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted">
                      {phone.specs[1]?.value ?? 'Verified Battery'}
                    </p>
                    <Link to={`/product/${phone.slug}`}>
                      <h3 className="mt-1 font-display text-xl font-bold text-myg-black group-hover:text-myg-orange">
                        {phone.name}
                      </h3>
                    </Link>
                    <p className="mt-1.5 text-xs leading-relaxed text-myg-muted">
                      {phone.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-myg-border pt-4">
                    <ProductPrice price={phone.price} compareAtPrice={phone.compareAtPrice} />
                    <button
                      type="button"
                      onClick={() => addItem(phone)}
                      className="inline-flex h-9 items-center gap-1.5 border border-myg-black bg-myg-black px-3.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-white transition-colors hover:border-myg-orange hover:bg-myg-orange"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}

