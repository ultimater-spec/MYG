import { ArrowRight, ArrowUpRight, Clock, ShieldCheck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { repairServicesData } from '@/data/repairs';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatPrice } from '@/lib/format';

export function RepairServicesSection() {
  return (
    <section className="border-b border-myg-border bg-myg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Mobile Repair & Servicing"
            title="MYG Express Repair Lab."
            description="Same-day display restoration, battery renewal, and micro-soldering diagnostics performed with OEM-grade components."
            action={
              <Link to="/services/repair">
                <Button variant="primary" size="md">
                  <span>Book a Repair Slot</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Repair Lab Photography + SLA */}
          <div className="flex flex-col border border-myg-border bg-myg-surface lg:col-span-4">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/cat-repair-services.jpg"
                alt="MYG mobile repair servicing lab"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div className="space-y-3 text-xs text-myg-black">
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-myg-orange" />
                  <span>Most screens & batteries done in under 60 min</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-myg-orange" />
                  <span>ESD-safe bench & certified technicians</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-myg-orange" />
                  <span>Documented 90–180 day parts warranty</span>
                </p>
              </div>
              <Link
                to="/services/repair#booking"
                className="mt-6 inline-flex items-center justify-between border-t border-myg-border pt-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-myg-black transition-colors hover:text-myg-orange"
              >
                <span>Open Express Booking</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Service Menu Table */}
          <StaggerGrid className="divide-y divide-myg-border border-y border-myg-border lg:col-span-8">
            {repairServicesData.map((srv) => (
              <Link
                key={srv.id}
                data-stagger-item
                to="/services/repair#booking"
                className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-myg-surface sm:grid-cols-12 sm:px-4"
              >
                <span className="font-mono text-[11px] font-medium text-myg-orange sm:col-span-2">
                  {srv.code}
                </span>
                <div className="sm:col-span-5">
                  <h3 className="font-display text-base font-bold text-myg-black group-hover:text-myg-orange">
                    {srv.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-myg-muted">{srv.turnaround}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted sm:col-span-2">
                  {srv.warranty}
                </span>
                <div className="flex items-center justify-between sm:col-span-3 sm:justify-end sm:gap-3">
                  <span className="font-display text-base font-bold text-myg-black tabular-nums">
                    From {formatPrice(srv.startingPrice)}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-myg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-myg-orange" />
                </div>
              </Link>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}

