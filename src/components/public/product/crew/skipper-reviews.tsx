import { Star } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Review from 'components/general/review';
import type * as Api from 'utils/shapes/api-types';

const SkipperReviews = ({ reviews }: { reviews: Api.ReviewResponse[] }) => {
  const { t } = useI18n();
  const average = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  return (
    <>
      <p className="m-0 mb-6 flex items-center gap-2 text-base font-semibold text-ink">
        <Star size={18} className="fill-ink" aria-hidden="true" />
        {t('SkipperReviews.summary', { average, smart_count: reviews.length })}
      </p>
      <ul className="m-0 flex list-none flex-col gap-8 p-0">
        {reviews.map(review => <li key={review.id}><Review review={review} /></li>)}
      </ul>
    </>
  );
};

export default SkipperReviews;
