import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Reveal } from '@/animations/Reveal';
import { showcaseNavItems, type ShowcaseChapter } from './showcaseConfig';

interface ContactFooterProps {
  onNavigate: (id: ShowcaseChapter['id']) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="relative bg-[#0E0D0C] pt-28 pb-12 text-[#F6F1E7]"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="border-b border-[#C9A96E]/20 pb-16">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="font-semibold text-[#C9A96E]">06</span>
              <span className="text-[#B8AE9D]">Contact & Showroom</span>
            </div>

            <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <h2
                className="font-medium leading-[0.94] tracking-[-0.02em]"
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: 'clamp(3rem, 7vw, 6.2rem)',
                }}
              >
                Experience <span className="italic text-[#E8D5B0]">MYG.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-[#B8AE9D]">
                Reach us by phone, email, or visit our location in Al Ain, Abu Dhabi.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-baseline gap-1.5 font-display text-3xl font-bold tracking-[-0.06em]">
              <span>MYG</span>
              <span className="inline-block h-2.5 w-2.5 bg-[#C9A96E]" aria-hidden="true" />
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B8AE9D]">
              Mobiles · Watches · Perfumes · Accessories.
              <br />
              A curated house of modern craft.
            </p>
          </div>

          <div className="space-y-4 text-sm lg:col-span-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Contact
            </h3>
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-[#F6F1E7]/85 transition-colors hover:text-[#E8D5B0]"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">
                {siteConfig.contact.flagshipAddress}
              </span>
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="group flex items-center gap-2.5 text-[#F6F1E7]/85 transition-colors hover:text-[#E8D5B0]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">
                {siteConfig.contact.phone}
              </span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="group flex items-center gap-2.5 text-[#F6F1E7]/85 transition-colors hover:text-[#E8D5B0]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
              <span className="break-all underline-offset-4 group-hover:underline sm:break-normal">
                {siteConfig.contact.email}
              </span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {showcaseNavItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F6F1E7]/75 transition-colors hover:text-[#E8D5B0]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F6F1E7]/75 transition-colors hover:text-[#E8D5B0]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#C9A96E]/15 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8D8476] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MYG. All rights reserved.</p>
          <p>Ivory · Charcoal · Champagne Gold · Soft Silver</p>
        </div>
      </div>
    </footer>
  );
}

