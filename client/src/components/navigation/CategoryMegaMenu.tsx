import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import { Container } from '@/components/ui/Container';
import { MYG_EASE } from '@/lib/motion';

interface CategoryMegaMenuProps {
  onNavigate: () => void;
}

export function CategoryMegaMenu({ onNavigate }: CategoryMegaMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: MYG_EASE }}
      className="absolute inset-x-0 top-full z-50 border-b border-myg-border bg-myg-white"
    >
      <Container className="py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          {categoriesData.map((category) => (
            <Link
              key={category.id}
              to={category.href}
              onClick={onNavigate}
              className="group flex flex-col justify-between border border-myg-border bg-myg-white p-4 transition-colors hover:border-myg-black"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-myg-orange">{category.index}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-myg-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-myg-black" />
                </div>
                <div className="mt-3 aspect-square overflow-hidden bg-myg-surface">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-myg-black">
                  {category.shortName}
                </h3>
                <p className="mt-1 text-xs text-myg-muted">{category.itemCountLabel}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </motion.div>
  );
}

