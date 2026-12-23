import { NavLink } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import { cn } from '@/lib/cn';

export function CategoryRail() {
  return (
    <div className="border-b border-myg-border bg-myg-surface">
      <div className="mx-auto flex w-full max-w-container items-center gap-2 overflow-x-auto px-5 py-3 no-scrollbar sm:px-8 lg:px-12">
        <NavLink
          to="/shop"
          end
          className={({ isActive }) =>
            cn(
              'shrink-0 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors',
              isActive
                ? 'border-myg-black bg-myg-black text-myg-white'
                : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
            )
          }
        >
          All Catalog
        </NavLink>

        {categoriesData.map((category) => (
          <NavLink
            key={category.id}
            to={category.href}
            className={({ isActive }) =>
              cn(
                'inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors',
                isActive
                  ? 'border-myg-orange bg-myg-orange text-myg-white'
                  : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
              )
            }
          >
            <span className="opacity-65">{category.index}</span>
            <span>{category.shortName}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

