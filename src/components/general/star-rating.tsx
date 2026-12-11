import { Star } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

const StarRating = ({ rating }: { rating: number }) => {
  const { t } = useI18n();
  return (
    <span role="img" aria-label={t('StarRating.label', { rating })} className="flex gap-0.5 text-ink">
      {[1, 2, 3, 4, 5].map(star => (
        <Star key={star} size={16} className={star <= Math.round(rating) ? 'fill-ink' : undefined} aria-hidden="true" />
      ))}
    </span>
  );
};

export default StarRating;
