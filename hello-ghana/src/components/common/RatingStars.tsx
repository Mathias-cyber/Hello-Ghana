import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  showText?: boolean;
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, count, showText = true }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-300 fill-slate-100'
            }`}
          />
        ))}
      </div>
      {showText && (
        <span className="text-sm font-semibold text-slate-800">
          {rating.toFixed(1)} {count !== undefined && <span className="text-slate-500 font-normal">({count})</span>}
        </span>
      )}
    </div>
  );
};
