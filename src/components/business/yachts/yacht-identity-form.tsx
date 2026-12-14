import { Form, Formik } from 'formik';
import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import OwnerReviewPanel from 'components/business/yachts/owner-review-panel';
import { secondaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  yacht: Api.OwnerYachtResponse;
  categories: Api.YachtOption[];
  onPropose: (identity: Api.OwnerIdentityDto) => Promise<unknown>;
  onReviewChanged: () => unknown;
};

const YachtIdentityForm = ({ yacht, categories, onPropose, onReviewChanged }: Props) => {
  const { t } = useI18n();
  const review = yacht.identityReview;
  const initialValues = {
    name: review?.proposal?.name ?? yacht.name ?? '',
    category: review?.proposal?.category ?? yacht.category ?? '',
    builder: review?.proposal?.builder ?? yacht.builder ?? '',
    model: review?.proposal?.model ?? yacht.model ?? '',
  };
  return (
    <div className="flex flex-col gap-4">
      {review?.state !== 'PENDING' && (
        <Formik
          key={review?.id ?? 'new'}
          initialValues={initialValues}
          onSubmit={values => onPropose({ name: values.name.trim(), category: Number(values.category), builder: values.builder.trim(), model: values.model.trim() })}
        >
          {({ isSubmitting }) => (
            <Form className="grid gap-4 sm:grid-cols-2" aria-label={t('yachts.identity.title')}>
              <TextField name="name" label={t('yachts.field.name')} required maxLength={120} />
              <SelectField name="category" label={t('yachts.field.category')} options={categories.map(item => ({ value: item.id, label: item.name }))} required />
              <TextField name="builder" label={t('yachts.field.builder')} required maxLength={120} />
              <TextField name="model" label={t('yachts.field.model')} required maxLength={120} />
              <div className="sm:col-span-2">
                <button type="submit" disabled={isSubmitting} className={secondaryButtonClass}>{t('yachts.identity.propose')}</button>
              </div>
            </Form>
          )}
        </Formik>
      )}
      {review && <OwnerReviewPanel reviewId={review.id} onChanged={onReviewChanged} />}
    </div>
  );
};

export default YachtIdentityForm;
