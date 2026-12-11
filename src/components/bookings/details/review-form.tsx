import { Form, Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import TextField from 'components/general/fields/text-field';
import RatingField from 'components/general/fields/rating-field';
import { primaryButtonClass } from 'components/general/button/button-class';
import useCreateReview, { type ReviewValues } from 'hooks/review/use-create-review';

const validate = ({ rating, description }: ReviewValues) => {
  const errors: FormikErrors<ReviewValues> = {};
  if (!rating) errors.rating = 'ReviewForm.rating.required';
  if (!description.trim()) errors.description = 'ReviewForm.description.required';
  return errors;
};

type Props = { booking: BookingDef; onChanged: () => unknown };

const ReviewForm = ({ booking, onChanged }: Props) => {
  const { t } = useI18n();
  const onSubmit = useCreateReview(booking, onChanged);
  return (
    <Formik<ReviewValues> initialValues={{ rating: 0, description: '' }} validate={validate} onSubmit={onSubmit}>
      {({ isSubmitting }) => (
        <Form noValidate className="flex flex-col items-start gap-5">
          <RatingField name="rating" label={t('ReviewForm.rating')} />
          <TextField name="description" label={t('ReviewForm.description')} multiline minRows={4} maxLength={1000} className="w-full" />
          <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>{t('ReviewForm.submit')}</button>
          <p className="m-0 text-sm text-muted">{t('ReviewForm.public')}</p>
        </Form>
      )}
    </Formik>
  );
};

export default ReviewForm;
