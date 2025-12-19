import { useEffect, useRef } from 'react';
import { ProductCard } from './ProductCard';
import type { ProductWithVariants } from '../lib/database.types';

interface AutoScrollCarouselProps {
  products: ProductWithVariants[];
  onProductClick: (product: ProductWithVariants) => void;
}

export function AutoScrollCarousel({ products, onProductClick }: AutoScrollCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || products.length === 0) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (container) {
        scrollPosition += scrollSpeed;

        if (scrollPosition >= container.scrollWidth / 2) {
          scrollPosition = 0;
        }

        container.scrollLeft = scrollPosition;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    const handleMouseEnter = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };

    const handleMouseLeave = () => {
      animationRef.current = requestAnimationFrame(animate);
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [products]);

  const duplicatedProducts = [...products, ...products];

  return (
    <div className="relative overflow-hidden py-4">
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-hidden scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {duplicatedProducts.map((product, index) => (
          <div key={`${product.id}-${index}`} className="flex-none w-64">
            <ProductCard product={product} onClick={() => onProductClick(product)} />
          </div>
        ))}
      </div>
    </div>
  );
}
