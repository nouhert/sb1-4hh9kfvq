import type { ProductWithVariants } from '../lib/database.types';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductCardProps {
  product: ProductWithVariants;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { t } = useLanguage();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const uniqueColors = Array.from(
    new Set(product.variants.map(v => v.color_hex))
  ).slice(0, 3);

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-slate-800 dark:bg-slate-800 light:bg-white rounded-xl overflow-hidden border border-slate-700 dark:border-slate-700 light:border-slate-200 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02]"
    >
      <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 dark:from-slate-700 dark:to-slate-800 light:from-slate-100 light:to-slate-200 relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.is_featured && (
          <div className="absolute top-2 left-2 rtl:left-auto rtl:right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {t('new')}
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
          {product.brand}
        </div>
        <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900 mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-500 light:text-slate-500 mb-0.5">
              {t('startingFrom')}
            </div>
            <div className="text-lg font-bold text-white dark:text-white light:text-slate-900">
              {formatPrice(product.base_price)}
            </div>
          </div>
          <div className="flex items-center gap-1 rtl:flex-row-reverse">
            {uniqueColors.map((hex, i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full border-2 border-slate-600 dark:border-slate-600 light:border-slate-300"
                style={{ backgroundColor: hex }}
              />
            ))}
            {product.variants.length > 3 && (
              <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 ml-1 rtl:ml-0 rtl:mr-1">
                +{product.variants.length - 3}
              </div>
            )}
          </div>
        </div>

        <button className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors">
          {t('viewDetails')}
        </button>
      </div>
    </div>
  );
}
