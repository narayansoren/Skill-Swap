import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, max = 5, size = 16, interactive = false, onChange, className = '' }) => {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={`${
            i < Math.round(rating)
              ? 'text-amber-400 fill-amber-400'
              : 'text-slate-600'
          } ${interactive ? 'cursor-pointer hover:text-amber-300 transition-colors' : ''}`}
          onClick={interactive && onChange ? () => onChange(i + 1) : undefined}
        />
      ))}
    </div>
  );
};

export default StarRating;
