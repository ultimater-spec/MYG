import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { primaryNavLinks } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { MygLogo } from '@/components/brand/MygLogo';
import { useScrollLock } from '@/hooks/useScrollLock';
import { drawerBackdropVariants, drawerPanelVariants } from '@/lib/motion';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenuDrawer({ isOpen, onClose }: MobileMenuDrawerProps) {
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <motion.div
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="absolute inset-0 bg-myg-black/50"
          />

          <motion.nav
            variants={drawerPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-myg-white"
          >
            <div>
              <div className="flex h-[72px] items-center justify-between border-b border-myg-border px-6">
                <MygLogo size="md" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-myg-border text-myg-black transition-colors hover:border-myg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="divide-y divide-myg-border border-b border-myg-border">
                {primaryNavLinks.map((link, idx) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-myg-surface"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-myg-orange">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-lg font-semibold text-myg-black">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-myg-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-myg-border bg-myg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
                Contact
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 text-sm font-medium text-myg-black transition-colors hover:text-myg-orange"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2 text-xs text-myg-muted transition-colors hover:text-myg-orange"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-xs text-myg-muted transition-colors hover:text-myg-orange"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-myg-orange" aria-hidden="true" />
                <span>{siteConfig.contact.flagshipAddress}</span>
              </a>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}

