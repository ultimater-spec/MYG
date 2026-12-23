import { BatteryCharging, Box, CheckCircle2, Cpu, HardDrive, Palette, ShieldCheck } from 'lucide-react';
import type { UsedDeviceDetails } from '@/types/product';

interface UsedDeviceSpecsCardProps {
  details: UsedDeviceDetails;
  compact?: boolean;
}

export function UsedDeviceSpecsCard({ details, compact = false }: UsedDeviceSpecsCardProps) {
  const items = [
    { icon: BatteryCharging, label: 'Battery Health', value: details.batteryHealth },
    { icon: HardDrive, label: 'Storage', value: details.storage },
    { icon: Cpu, label: 'RAM', value: details.ram },
    { icon: Palette, label: 'Colour', value: details.color },
    { icon: ShieldCheck, label: 'Warranty', value: details.warranty },
  ];

  return (
    <div className="border border-myg-black/15 bg-myg-surface p-4 sm:p-5">
      <div className="flex items-start gap-2.5 border-b border-myg-border pb-3.5">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-myg-orange" />
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-orange">
            Certified Pre-Owned Audit
          </p>
          <p className="mt-1 text-xs leading-relaxed text-myg-black">{details.condition}</p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-myg-white p-2.5 border border-myg-border">
            <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-muted">
              <Icon className="h-3 w-3 text-myg-orange" />
              {label}
            </dt>
            <dd className="mt-1 font-display text-xs font-bold text-myg-black">{value}</dd>
          </div>
        ))}
      </dl>

      {!compact && details.accessoriesIncluded.length > 0 && (
        <div className="mt-4 border-t border-myg-border pt-3.5">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
            <Box className="h-3 w-3 text-myg-orange" />
            Accessories Included
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {details.accessoriesIncluded.map((acc) => (
              <span
                key={acc}
                className="border border-myg-border bg-myg-white px-2.5 py-1 font-mono text-[10px] text-myg-black"
              >
                {acc}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

