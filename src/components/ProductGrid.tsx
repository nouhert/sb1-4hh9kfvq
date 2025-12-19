import { ProductCard } from './ProductCard';
import type { ProductWithVariants } from '../lib/database.types';

interface ProductGridProps {
  products: ProductWithVariants[];
  onProductClick: (product: ProductWithVariants) => void;
  title?: string;
  maxProducts?: number;
}

export function ProductGrid({ products, onProductClick, title, maxProducts = 8 }: ProductGridProps) {
  const displayProducts = products.slice(0, maxProducts);

  return (
    <div className="w-full">
      {title && (
        <h2 className="text-2xl md:text-3xl font-bold text-white dark:text-white light:text-slate-900 mb-6">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
        ))}
      </div>
    </div>
  );
}
