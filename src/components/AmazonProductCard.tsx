import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <aside className="tech-card relative overflow-hidden border-[#d4a359]/35 bg-gradient-to-br from-white via-amber-50/20 to-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#090b10] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f3dfb8]">
            {product.badge}
          </span>
          <h3 className={`mt-3 font-display font-extrabold text-slate-900 ${compact ? "text-lg" : "text-xl sm:text-2xl"}`}>
            {product.title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">{product.subtitle}</p>
          {!compact && product.features.length > 0 && (
            <ul className="mt-3.5 space-y-1.5 text-sm text-slate-700">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a359]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <AmazonButton
            spec={{
              queryES: product.queryES,
              queryUS: product.queryUS,
              asinES: product.asinES,
              asinUS: product.asinUS,
            }}
            label={product.ctaLabel}
            size={compact ? "sm" : "md"}
            showRegionToggle={!compact}
          />
          <span className="font-mono text-[10px] text-slate-400">
            Enlace de afiliado · Sin coste extra
          </span>
        </div>
      </div>
    </aside>
  );
}
