import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CategoryCard } from '@/components/category/CategoryCard';

export function CategoryShowcaseSection() {
  return (
    <section id="categories" className="border-b border-myg-border bg-myg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Featured Categories"
            title="Six Divisions. One Standard."
            description="Factory-sealed flagships, certified pre-owned smartphones, authentic fragrances, precision watches, mobile essentials, and same-day device servicing."
            action={
              <Link to="/shop">
                <Button variant="outline" size="md">
                  <span>View All Catalog</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categoriesData.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}

