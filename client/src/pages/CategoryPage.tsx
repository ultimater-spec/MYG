import { Link, useParams } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import type { CategorySlug } from '@/types/category';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { CategoryRail } from '@/components/category/CategoryRail';
import { CatalogBrowser } from '@/components/category/CatalogBrowser';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = categoriesData.find((c) => c.slug === slug);

  if (!category) {
    return (
      <Container className="py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-myg-orange">
          Category Not Found
        </p>
        <h1 className="mt-3 font-display text-display-md font-bold">
          This collection does not exist.
        </h1>
        <Link to="/shop" className="mt-6 inline-block">
          <Button variant="secondary">Return to Catalogue</Button>
        </Link>
      </Container>
    );
  }

  return (
    <div>
      <CategoryRail />

      <section className="border-b border-myg-border bg-myg-surface">
        <Container className="py-12 lg:py-14">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Shop', href: '/shop' },
              { label: category.name },
            ]}
          />

          <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="font-semibold text-myg-orange">{category.index}</span>
                <span className="text-myg-muted">{category.eyebrow}</span>
              </div>
              <h1 className="mt-3 font-display text-display-xl font-bold uppercase tracking-[-0.03em] text-myg-black">
                {category.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-myg-muted">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {category.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 border border-myg-border bg-myg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-black"
                  >
                    <span className="h-1.5 w-1.5 bg-myg-orange" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-myg-border bg-myg-white lg:col-span-5">
              <img
                src={category.imageUrl}
                alt={category.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 lg:py-16">
        <CatalogBrowser
          lockedCategory={slug as CategorySlug}
          emptyMessage={`No matching items found in ${category.name}.`}
        />
      </Container>
    </div>
  );
}
