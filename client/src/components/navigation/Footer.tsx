import { useRef } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { footerColumns } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { MygLogo } from '@/components/brand/MygLogo';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGsapContext(footerRef, () => {
    const items = footerRef.current?.querySelectorAll('[data-footer-reveal]');
    if (!items?.length) return;

    const rect = footerRef.current?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight * 0.98) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, clearProps: 'transform,opacity' },
      );
      return;
    }

    gsap.set(items, { opacity: 0, y: 20 });
    const tween = gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.68,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform',
      paused: true,
    });

    ScrollTrigger.create({
      trigger: footerRef.current,
      start: 'top 92%',
      invalidateOnRefresh: true,
      onEnter: () => tween.play(),
      onEnterBack: () => tween.play(),
    });
  });

  return (
    <footer
      ref={footerRef}
      className="border-t border-myg-border-dark bg-myg-black text-myg-white"
    >
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div data-footer-reveal className="lg:col-span-4">
            <Link to="/" aria-label="MYG Home">
              <MygLogo tone="light" size="lg" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-myg-muted-dark">
              {siteConfig.description}
            </p>
            <div className="mt-6 space-y-2.5 font-mono text-xs text-myg-muted-dark">
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-myg-white"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span>{siteConfig.contact.flagshipAddress}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-myg-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2 transition-colors hover:text-myg-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span className="break-all sm:break-normal">{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.title} data-footer-reveal>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-myg-orange">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-myg-white/80 transition-colors hover:text-myg-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          data-footer-reveal
          className="mt-16 flex flex-col gap-4 border-t border-myg-border-dark pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-myg-muted-dark">
            © {new Date().getFullYear()} MYG Retail Group. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-myg-muted-dark">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="transition-colors hover:text-myg-orange"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
