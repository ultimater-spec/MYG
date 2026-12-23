import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <Container className="flex flex-col items-center justify-center py-28 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-myg-orange">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-display-xl font-bold uppercase tracking-[-0.03em] text-myg-black">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-myg-muted">
        The route you requested does not exist in the MYG storefront.
      </p>
      <Link to="/" className="mt-8">
        <Button variant="secondary" size="lg">
          Return Home
        </Button>
      </Link>
    </Container>
  );
}

