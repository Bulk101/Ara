import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}

export const StarRating: React.FC<StarRatingProps> = ({ rating, reviewCount, size = 'sm' }) => {
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const filledStars = Math.round(rating);

  return (
    <div className="flex items-center gap-1.5" aria-label={`${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, idx) => {
          const isFilled = idx < filledStars;
          return (
            <Star
              key={idx}
              className={`${iconSize} ${
                isFilled ? 'fill-[#16A34A] text-[#16A34A]' : 'fill-neutral-200 text-neutral-200'
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {typeof reviewCount === 'number' && (
        <span className="text-xs text-neutral-500 tabular-nums">({reviewCount})</span>
      )}
    </div>
  );
};
