import useI18n from 'i18n/use-i18n';
import Review from 'components/general/review';
import StarRating from 'components/general/star-rating';
import type * as Api from 'utils/shapes/api-types';

const SkipperReviews = ({ reviews }: { reviews: Api.ReviewResponse[] }) => {
  const { t } = useI18n();
  const average = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <StarRating rating={Number(average)} />
        <p className="m-0 text-[15px] text-muted">{t('SkipperReviews.summary', { average, smart_count: reviews.length })}</p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-8 p-0">
        {reviews.map(review => <li key={review.id}><Review review={review} /></li>)}
      </ul>
    </>
  );
};

export default SkipperReviews;
