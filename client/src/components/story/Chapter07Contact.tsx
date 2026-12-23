import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { storyChapters } from '@/config/chapters';
import { MygLogo } from '@/components/brand/MygLogo';
import { Reveal } from '@/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface Chapter07ContactProps {
  onNavigateChapter: (id: string) => void;
}

export function Chapter07Contact({ onNavigateChapter }: Chapter07ContactProps) {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello MYG, I would like to enquire about a product or repair service.',
  )}`;

  return (
    <footer
      id="contact"
      className="editorial-grid-dark relative bg-myg-black pt-24 pb-12 text-myg-white lg:pt-32"
    >
      <Container>
        <Reveal>
          <div className="border-b border-myg-border-dark pb-16">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-myg-orange">Chapter 07</span>
              <span className="text-myg-muted-dark">Contact & Showroom</span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-display-2xl font-bold uppercase leading-[0.92] tracking-[-0.04em]">
                  Visit <span className="text-myg-orange">MYG.</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-myg-muted-dark md:text-lg">
                  Technology engineered to endure. Fragrances and watches chosen for character.
                  Servicing built around precision and transparency.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="lg">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </Button>
                </a>
                <Link to="/shop">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-myg-white/30 text-myg-white hover:border-myg-white hover:bg-myg-white hover:text-myg-black"
                  >
                    Full Catalogue
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <MygLogo tone="light" size="lg" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-myg-muted-dark">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="space-y-3 text-sm lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-myg-orange">
              Contact
            </h3>
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-myg-white/85 transition-colors hover:text-myg-orange"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-myg-orange" aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">
                {siteConfig.contact.flagshipAddress}
              </span>
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="group flex items-center gap-2.5 text-myg-white/85 transition-colors hover:text-myg-orange"
            >
              <Phone className="h-4 w-4 shrink-0 text-myg-orange" aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">
                {siteConfig.contact.phone}
              </span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="group flex items-center gap-2.5 text-myg-white/85 transition-colors hover:text-myg-orange"
            >
              <Mail className="h-4 w-4 shrink-0 text-myg-orange" aria-hidden="true" />
              <span className="break-all underline-offset-4 group-hover:underline sm:break-normal">
                {siteConfig.contact.email}
              </span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-myg-orange">
              Chapters
            </h3>
            <ul className="mt-4 space-y-2.5">
              {storyChapters.map((chapter) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateChapter(chapter.id)}
                    className="inline-flex items-center gap-2 text-xs text-myg-white/80 transition-colors hover:text-myg-orange"
                  >
                    <span className="font-mono text-[10px] text-myg-orange">{chapter.index}</span>
                    <span>{chapter.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-myg-orange">
              Social
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex items-center gap-1 text-xs text-myg-white/80 transition-colors hover:text-myg-orange"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-myg-border-dark pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MYG Retail Group. Demo Experience.</p>
          <p>Orange #FF6A00 · Black #111111 · White #FFFFFF</p>
        </div>
      </Container>
    </footer>
  );
}
