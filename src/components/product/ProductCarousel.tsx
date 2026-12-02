import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {
  title: string;
  products: Product[];
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.32);

  const updateProgress = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setProgress(Math.max(0.28, Math.min(1, 0.28 + ratio * 0.72)));
  };

  useEffect(() => {
    updateProgress();
  }, [products]);

  if (products.length === 0) return null;

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = el.clientWidth * 0.75 * (direction === 'left' ? -1 : 1);
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy('left')}
            aria-label="Scroll left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:border-[#04382A] hover:text-[#04382A] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy('right')}
            aria-label="Scroll right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:border-[#04382A] hover:text-[#04382A] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={updateProgress}
        className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[46%] sm:w-[31%] lg:w-[23.6%] shrink-0 snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Horizontal Scroll Progress Indicator Bar (matching Attachment 1) */}
      <div className="mt-5 h-[3px] w-full rounded-full bg-neutral-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-neutral-700 transition-all duration-150"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </section>
  );
};
