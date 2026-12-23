import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, ShieldCheck, Wrench } from 'lucide-react';
import { repairServicesData } from '@/data/repairs';
import { submitRepairBooking } from '@/services/repairService';
import type { RepairBookingResponse } from '@/types/repair';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { formatPrice } from '@/lib/format';

export default function RepairServicePage() {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceBrand, setDeviceBrand] = useState('Apple');
  const [deviceModel, setDeviceModel] = useState('');
  const [serviceType, setServiceType] = useState(repairServicesData[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RepairBookingResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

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
        serviceType,
        preferredDate,
        notes,
      });
      setResult(response);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="border-b border-myg-border bg-myg-black text-myg-white">
        <Container className="py-14 lg:py-20">
          <div className="opacity-75">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Repair Lab' }]} />
          </div>
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-myg-orange">
                06 // Express Servicing
              </p>
              <h1 className="mt-3 font-display text-display-xl font-bold uppercase tracking-[-0.03em]">
                Precision Mobile Repair & Care
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-myg-muted-dark">
                Same-day diagnostics, OEM-grade displays, battery renewals, and
                micro-soldering performed inside our flagship ESD-safe repair lab.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.1em] text-myg-white/85">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-myg-orange" /> 60-Min Express Options
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-myg-orange" /> 90-Day Warranty
                </span>
                <span className="inline-flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-myg-orange" /> Certified Technicians
                </span>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-myg-border-dark lg:col-span-5">
              <img
                src="/images/cat-repair-services.jpg"
                alt="MYG precision mobile repair lab"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <Container id="services" className="py-16 lg:py-20">
        <SectionHeading
          index="01"
          eyebrow="Transparent Pricing"
          title="Servicing Menu"
          description="Final quote confirmed after free visual inspection prior to repair authorization."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repairServicesData.map((srv) => (
            <div
              key={srv.id}
              className="flex flex-col justify-between border border-myg-border bg-myg-white p-6 transition-colors hover:border-myg-black"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-myg-orange">{srv.code}</span>
                  <span className="text-myg-muted">{srv.turnaround}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-myg-black">{srv.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-myg-muted">{srv.description}</p>
              </div>
              <div className="mt-6 flex items-baseline justify-between border-t border-myg-border pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted">
                  {srv.warranty}
                </span>
                <span className="font-display text-lg font-bold text-myg-black tabular-nums">
                  From {formatPrice(srv.startingPrice)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <section id="booking" className="border-t border-myg-border bg-myg-surface py-16 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl border border-myg-border bg-myg-white p-6 sm:p-10">
            <SectionHeading
              index="02"
              eyebrow="Express Queue"
              title="Book a Repair Slot"
              description="Submit your device details — connected directly to POST /api/v1/repairs when live backend mode is enabled."
            />

            {result ? (
              <div className="mt-8 border border-myg-black bg-myg-surface p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-myg-orange" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-myg-orange">
                      Reference: {result.bookingId}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-myg-black">
                      Repair request received
                    </h3>
                    <p className="mt-2 text-sm text-myg-muted">{result.message}</p>
                    <Button
                      className="mt-5"
                      variant="secondary"
                      onClick={() => setResult(null)}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    name="customerName"
                    required
                    placeholder="Alex Morgan"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+1 555 010 9284"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input
                    label="Preferred Date"
                    name="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                      { label: 'Xiaomi', value: 'Xiaomi' },
                      { label: 'Other', value: 'Other' },
                    ]}
                  />
                  <Input
                    label="Device Model"
                    name="deviceModel"
                    required
                    placeholder="e.g. 15 Pro Max"
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                  />
                </div>

                <Select
                  label="Service Required"
                  name="serviceType"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  options={repairServicesData.map((s) => ({ label: s.name, value: s.name }))}
                />

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="notes"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-myg-black"
                  >
                    Diagnostic Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe the issue..."
                    className="w-full border border-myg-border bg-myg-white px-3.5 py-2.5 text-sm text-myg-black placeholder:text-myg-muted/70 focus:border-myg-black focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs font-medium text-myg-orange">{error}</p>}

                <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
                  {submitting ? 'Submitting Request...' : 'Confirm Repair Slot'}
                </Button>
              </form>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}

