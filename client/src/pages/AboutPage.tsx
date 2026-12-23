import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';

export default function AboutPage() {
  return (
    <Container className="py-12 lg:py-20">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About MYG' }]} />

      <div className="mt-8 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-myg-orange">
          Brand Architecture
        </p>
        <h1 className="mt-3 font-display text-display-xl font-bold uppercase tracking-[-0.03em] text-myg-black">
          Technology & Lifestyle, Verified.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-myg-muted md:text-lg">
          {siteConfig.description}
        </p>
      </div>

      <section id="standards" className="mt-16">
        <SectionHeading
          index="01"
          eyebrow="Refurbishment & Authenticity"
          title="Quality Grading System"
          description="Transparent cosmetic and hardware criteria across every pre-owned smartphone sold by MYG."
        />

        <div className="mt-8 grid grid-cols-1 gap-px border border-myg-border bg-myg-border md:grid-cols-3">
          {[
            {
              grade: 'A+',
              title: 'Pristine',
              text: 'Indistinguishable from new at arm’s length. Zero visible marks on screen and frame, 90%+ battery health.',
            },
            {
              grade: 'A',
              title: 'Excellent',
              text: 'Minimal micro-wear only noticeable under direct studio inspection. Verified 85%+ battery capacity.',
            },
            {
              grade: 'B',
              title: 'Value Good',
              text: 'Light signs of prior daily use with flawless display functionality and full 12-month MYG warranty.',
            },
          ].map((item) => (
            <div key={item.grade} className="bg-myg-white p-8">
              <span className="font-display text-4xl font-bold text-myg-orange">
                {item.grade}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-myg-black">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-myg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="showroom" className="mt-16 border border-myg-border bg-myg-surface p-8 lg:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-myg-orange">
          Location
        </p>
        <a
          href={siteConfig.contact.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-2 inline-flex items-start gap-2.5 text-myg-black transition-colors hover:text-myg-orange"
        >
          <MapPin className="mt-1.5 h-5 w-5 shrink-0 text-myg-orange" aria-hidden="true" />
          <h2 className="font-display text-display-md font-bold underline-offset-4 group-hover:underline">
            {siteConfig.contact.flagshipAddress}
          </h2>
        </a>
        <div className="mt-4 flex flex-col gap-2.5 text-sm text-myg-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-myg-orange"
          >
            <Phone className="h-4 w-4 shrink-0 text-myg-orange" aria-hidden="true" />
            <span>{siteConfig.contact.phone}</span>
          </a>
          <a
            href={siteConfig.contact.emailHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-myg-orange"
          >
            <Mail className="h-4 w-4 shrink-0 text-myg-orange" aria-hidden="true" />
            <span className="break-all sm:break-normal">{siteConfig.contact.email}</span>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/shop">
            <Button variant="secondary">Explore Catalog</Button>
          </Link>
          <Link to="/services/repair">
            <Button variant="primary">Book Repair Lab</Button>
          </Link>
        </div>
      </section>
    </Container>
  );
}

