import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, ShieldCheck, Wrench } from 'lucide-react';
import { repairServicesData } from '@/data/repairs';
import { submitRepairBooking } from '@/services/repairService';
import type { RepairBookingResponse } from '@/types/repair';
import { gsap } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { Reveal } from '@/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

export function Chapter06Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGGElement>(null);

  const [selectedService, setSelectedService] = useState(repairServicesData[0].name);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceBrand, setDeviceBrand] = useState('Apple');
  const [deviceModel, setDeviceModel] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RepairBookingResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useGsapContext(sectionRef, () => {
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        rotation: 180,
        transformOrigin: '140px 140px',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    }
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await submitRepairBooking({
        customerName,
        email,
        phone,
        deviceBrand,
        deviceModel,
        serviceType: selectedService,
        preferredDate,
        notes: issueDescription,
      });
      setResult(response);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to register repair booking.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="editorial-grid relative border-b border-myg-border bg-myg-white py-24 text-myg-black lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Animated Diagnostic Schematic + Service Menu */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-myg-orange">Chapter 06</span>
                <span className="text-myg-muted">Mobile Repair Lab</span>
              </div>
              <h2 className="mt-3 font-display text-display-xl font-bold uppercase leading-[0.95] tracking-[-0.035em]">
                Precision <span className="text-myg-orange">Servicing.</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-myg-muted">
                ESD-safe laboratory repairs with OEM-grade components, documented weather-seal
                restoration, and rapid express turnaround.
              </p>
            </Reveal>

            {/* Animated SVG Repair Schematic */}
            <div className="mt-8 grid grid-cols-1 items-center gap-6 border border-myg-border bg-myg-surface p-6 sm:grid-cols-12">
              <div className="flex justify-center sm:col-span-5">
                <svg
                  viewBox="0 0 280 280"
                  className="h-44 w-44"
                  aria-label="MYG diagnostic reticle schematic"
                >
                  <g ref={ringRef}>
                    <circle
                      cx="140"
                      cy="140"
                      r="116"
                      fill="none"
                      stroke="#111111"
                      strokeWidth="1.5"
                      strokeDasharray="10 8"
                    />
                    <circle
                      cx="140"
                      cy="140"
                      r="92"
                      fill="none"
                      stroke="#FF6A00"
                      strokeWidth="2"
                      strokeDasharray="48 18"
                    />
                  </g>
                  {/* Device outline */}
                  <rect
                    x="104"
                    y="72"
                    width="72"
                    height="136"
                    rx="10"
                    fill="#111111"
                  />
                  <rect x="112" y="84" width="56" height="112" rx="4" fill="#1C1C1C" />
                  <line x1="122" y1="140" x2="158" y2="140" stroke="#FF6A00" strokeWidth="3" />
                  <circle cx="140" cy="140" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="140" cy="96" r="4" fill="#FF6A00" />
                  {/* Precision crosshair */}
                  <line x1="140" y1="18" x2="140" y2="48" stroke="#111111" strokeWidth="1.5" />
                  <line x1="140" y1="232" x2="140" y2="262" stroke="#111111" strokeWidth="1.5" />
                  <line x1="18" y1="140" x2="48" y2="140" stroke="#111111" strokeWidth="1.5" />
                  <line x1="232" y1="140" x2="262" y2="140" stroke="#111111" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="space-y-3 text-xs sm:col-span-7">
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-myg-orange" />
                  <span className="font-medium">60-minute express screens & batteries</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-myg-orange" />
                  <span className="font-medium">Certified micro-soldering technicians</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-myg-orange" />
                  <span className="font-medium">90–180 day documented repair warranty</span>
                </p>
              </div>
            </div>

            {/* Interactive Service Category Selector */}
            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {repairServicesData.map((srv) => {
                const active = selectedService === srv.name;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedService(srv.name)}
                    className={cn(
                      'flex flex-col justify-between border p-4 text-left transition-colors',
                      active
                        ? 'border-myg-black bg-myg-black text-myg-white'
                        : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                    )}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                      <span className="text-myg-orange">{srv.code}</span>
                      <span className={active ? 'text-myg-white/65' : 'text-myg-muted'}>
                        {srv.turnaround}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-sm font-bold leading-snug">{srv.name}</p>
                    <p
                      className={cn(
                        'mt-2 font-mono text-[11px] tabular-nums',
                        active ? 'text-myg-orange' : 'text-myg-muted',
                      )}
                    >
                      From {formatPrice(srv.startingPrice)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Inline Live Repair Booking Form */}
          <div className="border border-myg-black bg-myg-surface p-6 sm:p-8 lg:col-span-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-myg-orange">
              Instant Queue · Lab Booking
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-myg-black">
              Schedule Your Repair
            </h3>
            <p className="mt-1 text-xs text-myg-muted">
              Selected: <strong className="text-myg-black">{selectedService}</strong>
            </p>

            {result ? (
              <div className="mt-8 border border-myg-black bg-myg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-myg-orange" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-myg-orange">
                      Reference: {result.bookingId}
                    </p>
                    <h4 className="mt-1 font-display text-xl font-bold text-myg-black">
                      Booking Registered
                    </h4>
                    <p className="mt-2 text-sm text-myg-muted">{result.message}</p>
                    <Button className="mt-5" variant="secondary" onClick={() => setResult(null)}>
                      Book Another Device
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    name="customerName"
                    required
                    placeholder="Alex Morgan"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+1 555 010 9284"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input
                    label="Appointment Date"
                    name="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Select
                    label="Device Brand"
                    name="deviceBrand"
                    value={deviceBrand}
                    onChange={(e) => setDeviceBrand(e.target.value)}
                    options={[
                      { label: 'Apple', value: 'Apple' },
                      { label: 'Samsung', value: 'Samsung' },
                      { label: 'Google', value: 'Google' },
                      { label: 'OnePlus', value: 'OnePlus' },
                      { label: 'Other', value: 'Other' },
                    ]}
                  />
                  <Input
                    label="Model"
                    name="deviceModel"
                    required
                    placeholder="e.g. 15 Pro Max"
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="chapter-issue"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-myg-black"
                  >
                    Issue Description
                  </label>
                  <textarea
                    id="chapter-issue"
                    rows={3}
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    placeholder="Briefly describe screen damage, battery drain, or liquid exposure..."
                    className="w-full border border-myg-border bg-myg-white px-3.5 py-2.5 text-sm text-myg-black focus:border-myg-black focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs font-medium text-myg-orange">{error}</p>}

                <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
                  {submitting ? 'Registering Slot...' : 'Confirm Repair Booking'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
