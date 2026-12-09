import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import { TRANSLATION_EMPTY } from 'utils/shapes/general/translation-def';

const LOCALES = Object.keys(TRANSLATION_EMPTY).map(key => key.replace('text', ''));

const TranslationFields = ({ name = 'nameTranslations' }: { name?: string }) => {
  const { t } = useI18n();
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="mb-3 p-0 font-sans text-sm font-medium text-ink">{t('admin.field.name')}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {LOCALES.map(locale => (
          <TextField key={locale} name={`${name}.text${locale}`} label={locale} required={locale === 'EN'} />
        ))}
      </div>
    </fieldset>
  );
};

export default TranslationFields;
