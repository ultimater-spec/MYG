export function StaticPerfumeFallback({ productName }: { productName: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="pf-fallback-bottle" role="img" aria-label={productName}>
        <div className="pf-fallback-cap" />
        <div className="pf-fallback-neck" />
        <div className="pf-fallback-body">
          <div className="pf-fallback-liquid" />
          <div className="pf-fallback-base" />
          <div className="pf-fallback-label">
            <div className="pf-fallback-label-brand">MYG</div>
            <div className="pf-fallback-label-sub">Parfums</div>
          </div>
        </div>
      </div>
    </div>
  );
}

