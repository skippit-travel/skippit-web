import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import StarRating from 'components/general/star-rating';
import type * as Api from 'utils/shapes/api-types';

const Review = ({ review }: { review: Api.ReviewResponse }) => {
  const { t } = useI18n();
  const { firstName, lastName } = review.user;
  const name = [firstName, lastName && `${lastName[0]}.`].filter(Boolean).join(' ') || t('Review.anonymous');
  return (
    <article className="flex flex-col gap-2">
      <StarRating rating={review.rating} />
      <p className="m-0 text-base leading-relaxed break-words whitespace-pre-line">{review.description}</p>
      <p className="m-0 text-sm text-muted">{[name, format(new Date(review.insertedAt), 'MMM yyyy')].join(' · ')}</p>
    </article>
  );
};

export default Review;
