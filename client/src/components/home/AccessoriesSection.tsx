import { ArrowRight, BatteryCharging, Headphones, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { ParallaxFrame } from '@/animations/ParallaxFrame';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatPrice } from '@/lib/format';

const pillars = [
  { icon: Zap, title: '100W GaN Charging', detail: 'Compact thermal-safe power bricks and braided leads.' },
  { icon: BatteryCharging, title: 'Qi2 Magnetic Packs', detail: 'Snap-on 10,000mAh everyday backup cells.' },
  { icon: Headphones, title: 'Adaptive ANC Audio', detail: 'Balanced studio tuning with multi-device switch.' },
  { icon: Shield, title: 'Armored Protection', detail: 'Matte polycarbonate & sapphire lens shields.' },
];

export function AccessoriesSection() {
  const { addItem } = useCart();
  const kit = productsData.find((p) => p.category === 'accessories');

  return (
    <section className="editorial-grid-dark border-b border-myg-border-dark bg-myg-black py-20 text-myg-white lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            dark
            index="06"
            eyebrow="Mobile Accessories"
            title="Daily Carry. Upgraded."
            description="Precision-matched power, audio, and armor engineered to live seamlessly beside your flagship device."
            action={
              <Link to="/category/accessories">
                <Button
                  variant="outline"
                  className="border-myg-white/30 text-myg-white hover:border-myg-white hover:bg-myg-white hover:text-myg-black"
                >
                  <span>Shop Accessories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <StaggerGrid className="grid grid-cols-1 gap-px border border-myg-border-dark bg-myg-border-dark sm:grid-cols-2 lg:col-span-5">
            {pillars.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                data-stagger-item
                className="flex flex-col justify-between bg-myg-black p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center border border-myg-border-dark text-myg-orange">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-bold text-myg-white">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-myg-muted-dark">{detail}</p>
                </div>
              </div>
            ))}
          </StaggerGrid>

          <div className="relative flex flex-col justify-between overflow-hidden border border-myg-border-dark bg-[#0C0C0C] lg:col-span-7">
            <ParallaxFrame offsetY={36} className="aspect-[16/10] w-full">
              <img
                src="/images/showcase-accessories-dark.jpg"
                alt="MYG mobile accessories bundle"
                loading="lazy"
                className="h-full w-full scale-110 object-cover"
              />
            </ParallaxFrame>

            {kit && (
              <div className="flex flex-col gap-4 border-t border-myg-border-dark bg-myg-black p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                    Featured Bundle · Save $30
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-myg-white">
                    {kit.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-myg-muted-dark">{kit.shortDescription}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <div className="text-right tabular-nums">
                    <p className="font-display text-2xl font-bold text-myg-white">
                      {formatPrice(kit.price)}
                    </p>
                    {kit.compareAtPrice && (
                      <p className="font-mono text-[11px] text-myg-muted-dark line-through">
                        {formatPrice(kit.compareAtPrice)}
                      </p>
                    )}
                  </div>
                  <Button variant="primary" size="md" onClick={() => addItem(kit)}>
                    Add Kit
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

