import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';

const pillars = [
  {
    index: '01',
    title: 'Precision Hardware',
    text: 'Flagship smartphones selected for engineering restraint, material honesty, and sustained everyday clarity.',
  },
  {
    index: '02',
    title: 'Timeless Horology',
    text: 'Brushed 316L steel, anti-reflective sapphire, and movements calibrated for decades rather than seasons.',
  },
  {
    index: '03',
    title: 'Olfactory Character',
    text: 'Authenticated fragrances defined by structured amber, crisp citrus, and quiet architectural poise.',
  },
  {
    index: '04',
    title: 'Cohesive Essentials',
    text: 'Every accessory — from magnetic power to wireless audio — shares one disciplined tactile language.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#121110]/12 bg-[#F6F1E7] py-28 text-[#121110] lg:py-36"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="font-semibold text-[#8A6C37]">05</span>
              <span className="text-[#6E6557]">About MYG</span>
            </div>

            <h2
              className="mt-5 font-medium leading-[0.98] tracking-[-0.02em]"
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: 'clamp(2.8rem, 5.2vw, 4.8rem)',
              }}
            >
              One House.
              <br />
              <span className="italic text-[#8A6C37]">Four Disciplines.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="max-w-2xl text-lg leading-relaxed text-[#38332C] sm:text-xl">
              MYG exists where technology meets personal craft. Rather than separating
              devices, timepieces, fragrances, and daily carry into noisy aisles, we
              curate four disciplines under one calm, uncompromising standard.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C5447]">
              From titanium silhouettes to faceted crystal glass, every object presented
              under the MYG mark is evaluated for material permanence, visual balance,
              and tactile trust.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#121110]/15 pt-8">
              {[
                { num: '04', label: 'Core Divisions' },
                { num: '100%', label: 'Curated Authenticity' },
                { num: '2026', label: 'Signature Edition' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-3xl font-medium text-[#8A6C37] sm:text-4xl"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    {stat.num}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6557]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <StaggerGrid className="mt-20 grid grid-cols-1 gap-px border border-[#121110]/12 bg-[#121110]/12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.index} data-stagger-item className="bg-[#F6F1E7] p-8">
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#8A6C37]">
                {pillar.index}
              </span>
              <h3
                className="mt-4 text-2xl font-medium text-[#121110]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5447]">{pillar.text}</p>
            </div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

