import { useId } from 'react';
import { Star } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import useFormField from 'components/general/fields/use-form-field';

type Props = { name: string; label: string };

const RatingField = ({ name, label }: Props) => {
  const { t } = useI18n();
  const { field, helpers, error } = useFormField<number>(name);
  const errorId = useId();
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1.5 font-sans text-sm font-medium text-ink">{label}</legend>
      <div className="flex">
        {[1, 2, 3, 4, 5].map(star => (
          <label key={star} className="relative cursor-pointer rounded-control p-1 text-ink has-focus-visible:outline-2 has-focus-visible:outline-focus">
            <input type="radio" name={name} value={star} checked={field.value === star} onChange={() => helpers.setValue(star)} className="sr-only" />
            <Star size={28} className={star <= field.value ? 'fill-ink' : undefined} aria-hidden="true" />
            <span className="sr-only">{t('RatingField.stars', { smart_count: star })}</span>
          </label>
        ))}
      </div>
      {error && <span id={errorId} className="font-sans text-sm text-danger">{error}</span>}
    </fieldset>
  );
};

export default RatingField;
