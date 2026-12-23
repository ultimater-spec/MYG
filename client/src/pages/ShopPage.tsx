import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { CategoryRail } from '@/components/category/CategoryRail';
import { CatalogBrowser } from '@/components/category/CatalogBrowser';

export default function ShopPage() {
  return (
    <div>
      <CategoryRail />
      <Container className="py-12 lg:py-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'All Catalogue' }]} />

        <div className="mt-6">
          <SectionHeading
            index="00"
            eyebrow="Complete Storefront"
            title="MYG Product Catalogue"
            description="Shop new mobiles, certified used mobiles, perfumes, watches, and mobile accessories with real-time filtering, sorting, wishlist, and persistent cart."
          />
        </div>

        <div className="mt-8">
          <CatalogBrowser />
        </div>
      </Container>
    </div>
  );
}
