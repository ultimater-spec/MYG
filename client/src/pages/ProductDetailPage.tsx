import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Info,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { productsData } from '@/data/products';
import { categoriesData } from '@/data/categories';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { getStockStatus } from '@/lib/catalog';
import { cn } from '@/lib/cn';
import type { ProductReview } from '@/types/product';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import {
  ConditionBadge,
  ProductGrid,
  ProductPrice,
  QuickSpecsList,
  RatingStars,
  UsedDeviceSpecsCard,
} from '@/components/product';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const product = productsData.find((p) => p.slug === slug);

  const gallery = useMemo(
    () => (product?.gallery && product.gallery.length > 0 ? product.gallery : product ? [product.imageUrl] : []),
    [product],
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);

  const [customReviews, setCustomReviews] = useState<ProductReview[]>([]);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedOption(product?.options?.[0]?.values[0]);
    setQuantity(1);
    setCustomReviews([]);
    setReviewSubmitted(false);
  }, [product?.id, product?.options]);

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-myg-orange">
          Item Unavailable
        </p>
        <h1 className="mt-3 font-display text-display-md font-bold">
          Product could not be found.
        </h1>
        <Link to="/shop" className="mt-6 inline-block">
          <Button variant="secondary">Back to Catalogue</Button>
        </Link>
      </Container>
    );
  }

  const category = categoriesData.find((c) => c.slug === product.category);
  const stockStatus = getStockStatus(product);
  const wishlisted = isWishlisted(product.id);

  const allReviews: ProductReview[] = [
    ...customReviews,
    ...(product.reviews ?? [
      {
        id: 'default-r1',
        author: 'Verified MYG Customer',
        rating: 5,
        title: 'Solid build quality & fast dispatch',
        comment:
          'Everything arrived exactly as described with proper warranty documentation and clean packaging.',
        date: '2026-12-02',
        verified: true,
      },
    ]),
  ];

  const related = [
    ...productsData.filter((p) => p.category === product.category && p.id !== product.id),
    ...productsData.filter(
      (p) => p.category !== product.category && p.category !== 'repair-services' && p.id !== product.id,
    ),
  ].slice(0, 4);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;
    setCustomReviews((prev) => [
      {
        id: `local-${Date.now()}`,
        author: reviewAuthor.trim(),
        title: reviewTitle.trim(),
        comment: reviewComment.trim(),
        rating: reviewRating,
        date: new Date().toISOString().slice(0, 10),
        verified: false,
      },
      ...prev,
    ]);
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmitted(true);
  };

  return (
    <Container className="py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: category?.shortName ?? 'Shop', href: category?.href ?? '/shop' },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Interactive Large Image Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden border border-myg-border bg-myg-surface">
            <img
              src={gallery[activeImgIdx] ?? product.imageUrl}
              alt={`${product.name} — view ${activeImgIdx + 1}`}
              className="h-full w-full object-cover"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((i) => (i - 1 + gallery.length) % gallery.length)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-myg-black/20 bg-myg-white/95 text-myg-black transition-colors hover:border-myg-black hover:bg-myg-black hover:text-myg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((i) => (i + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-myg-black/20 bg-myg-white/95 text-myg-black transition-colors hover:border-myg-black hover:bg-myg-black hover:text-myg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <span className="absolute bottom-3 right-3 border border-myg-border bg-myg-white/95 px-2.5 py-1 font-mono text-[10px] tabular-nums text-myg-black">
              {activeImgIdx + 1} / {gallery.length}
            </span>
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  aria-label={`Select image ${idx + 1}`}
                  className={cn(
                    'aspect-square overflow-hidden border bg-myg-surface transition-colors',
                    idx === activeImgIdx
                      ? 'border-myg-orange'
                      : 'border-myg-border hover:border-myg-black',
                  )}
                >
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details, Specs & Purchase Panel */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <ConditionBadge condition={product.condition} grade={product.refurbishedGrade} />
            {product.badge && <Badge variant="outline">{product.badge}</Badge>}
            <span
              className={cn(
                'border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]',
                stockStatus === 'in-stock' && 'border-emerald-700/30 bg-emerald-50 text-emerald-800',
                stockStatus === 'low-stock' && 'border-myg-orange bg-myg-orange-soft text-myg-orange',
                stockStatus === 'out-of-stock' && 'border-myg-black bg-myg-black text-myg-white',
              )}
            >
              {stockStatus === 'in-stock'
                ? 'In Stock'
                : stockStatus === 'low-stock'
                  ? `Low Stock (${product.stockCount} left)`
                  : 'Out of Stock'}
            </span>
            {product.isDemoData && (
              <span className="inline-flex items-center gap-1 border border-myg-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                <Info className="h-3 w-3 text-myg-orange" />
                Demo Data
              </span>
            )}
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-myg-muted">
            {product.brand} · SKU: {product.sku}
          </p>
          <h1 className="mt-1.5 font-display text-display-lg font-bold tracking-[-0.03em] text-myg-black">
            {product.name}
          </h1>

          {product.rating !== undefined && (
            <div className="mt-3">
              <RatingStars
                rating={product.rating}
                reviewCount={(product.reviewCount ?? 0) + customReviews.length}
                size="md"
              />
            </div>
          )}

          <div className="mt-5">
            <ProductPrice price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-myg-muted md:text-base">
            {product.description}
          </p>

          {/* Certified Used Mobile Dedicated Panel */}
          {product.usedDetails && (
            <div className="mt-6">
              <UsedDeviceSpecsCard details={product.usedDetails} />
            </div>
          )}

          {product.options?.map((option) => (
            <div key={option.label} className="mt-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-myg-black">
                Select {option.label}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {option.values.map((val) => {
                  const active = (selectedOption ?? option.values[0]) === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSelectedOption(val)}
                      className={cn(
                        'border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors',
                        active
                          ? 'border-myg-black bg-myg-black text-myg-white'
                          : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                      )}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Quantity + Add to Bag + Wishlist */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex h-12 shrink-0 items-center border border-myg-border">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-full w-11 items-center justify-center hover:bg-myg-surface"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-11 text-center font-mono text-sm tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="inline-flex h-full w-11 items-center justify-center hover:bg-myg-surface"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={stockStatus === 'out-of-stock'}
              onClick={() =>
                addItem(product, selectedOption ?? product.options?.[0]?.values[0], quantity)
              }
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {stockStatus === 'out-of-stock' ? 'Currently Out of Stock' : 'Add to Bag'}
              </span>
            </Button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={cn(
                'inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 border px-4 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors sm:w-12 sm:px-0',
                wishlisted
                  ? 'border-myg-orange bg-myg-orange text-myg-white'
                  : 'border-myg-black text-myg-black hover:bg-myg-surface',
              )}
            >
              <Heart className={cn('h-4 w-4', wishlisted && 'fill-current')} />
              <span className="sm:hidden">{wishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border border-myg-border bg-myg-surface p-4 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-xs text-myg-black">
              <ShieldCheck className="h-4 w-4 shrink-0 text-myg-orange" />
              <span>{product.warranty ?? 'Verified MYG Coverage'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-myg-black">
              <Truck className="h-4 w-4 shrink-0 text-myg-orange" />
              <span>Insured dispatch & easy returns</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-myg-black">
              Technical Specifications
            </p>
            <QuickSpecsList specs={product.specs} />
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-20 border-t border-myg-border pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-myg-border pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                  Verified Feedback
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-myg-black">
                  Customer Reviews ({allReviews.length})
                </h2>
              </div>
              {product.rating !== undefined && (
                <RatingStars rating={product.rating} size="md" />
              )}
            </div>

            <div className="divide-y divide-myg-border">
              {allReviews.map((review) => (
                <article key={review.id} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <RatingStars rating={review.rating} showNumeric={false} size="xs" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                      {review.date}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-myg-black">
                    {review.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-myg-muted">
                    {review.comment}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-black">
                    {review.author}{' '}
                    {review.verified && (
                      <span className="text-myg-orange">· Verified Purchase</span>
                    )}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="border border-myg-border bg-myg-surface p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-myg-black">Write a Review</h3>
            <p className="mt-1 text-xs text-myg-muted">
              Demo preview — submitted reviews appear instantly in this session.
            </p>

            <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-black">
                  Your Rating
                </p>
                <div className="mt-1.5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() => setReviewRating(score)}
                      aria-label={`Rate ${score} stars`}
                      className="p-1"
                    >
                      <Star
                        className={cn(
                          'h-5 w-5',
                          score <= reviewRating
                            ? 'fill-myg-orange text-myg-orange'
                            : 'text-myg-muted/40',
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                required
                placeholder="Your name"
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                className="h-10 w-full border border-myg-border bg-myg-white px-3 text-sm focus:border-myg-black focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Review headline"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                className="h-10 w-full border border-myg-border bg-myg-white px-3 text-sm focus:border-myg-black focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Share your experience with this product..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full border border-myg-border bg-myg-white p-3 text-sm focus:border-myg-black focus:outline-none"
              />

              {reviewSubmitted && (
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-700">
                  Review added to session list.
                </p>
              )}

              <Button type="submit" variant="secondary" fullWidth>
                Submit Review
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-20 border-t border-myg-border pt-14">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold text-myg-black">Related Products</h2>
          <Link
            to="/shop"
            className="font-mono text-xs uppercase tracking-[0.1em] text-myg-orange hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={related} />
        </div>
      </section>
    </Container>
  );
}
