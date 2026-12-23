import { announcementItems } from '@/config/navigation';

export function AnnouncementBar() {
  const repeated = [...announcementItems, ...announcementItems];

  return (
    <div className="relative flex h-9 items-center overflow-hidden bg-myg-black text-myg-white">
      <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap px-6 hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <span className="h-1.5 w-1.5 shrink-0 bg-myg-orange" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

