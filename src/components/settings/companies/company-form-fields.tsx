import useI18n from 'i18n/use-i18n';
import { useFormikContext } from 'formik';
import CompanyDef from 'utils/shapes/general/company-def';
import { getLogoPlaceholderImage } from 'utils/media-utils';
import FormSection from 'components/general/form-section';
import TextField from 'components/general/fields/text-field';
import PhoneField from 'components/general/fields/phone-field';
import SelectField from 'components/general/fields/select-field';
import UploadPhoto from 'components/settings/personal/upload-photo';

type Props = {
  countries: { value: number; label: string }[];
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>;
  onDeleteLogo: () => Promise<void>;
};

const gridClass = 'grid gap-4 sm:grid-cols-2';

const CompanyFormFields = ({ countries, onUploadLogo, onDeleteLogo }: Props) => {
  const { t } = useI18n();
  const { values } = useFormikContext<{ company: CompanyDef }>();
  return (
    <div className="flex flex-col divide-y divide-line">
      <FormSection title={t('listing.crew.company.name.title')} description={t('listing.crew.company.name.description')}>
        <div className={gridClass}>
          <TextField name="company.registeredName" label={t('listing.crew.company.registeredName')} required />
          <TextField name="company.brandName" label={t('listing.crew.company.brandName')} required />
        </div>
      </FormSection>
      <FormSection title={t('listing.crew.company.location.title')}>
        <div className={gridClass}>
          <SelectField
            name="company.country.id"
            label={t('listing.crew.company.country')}
            placeholder={t('listing.crew.company.country.select')}
            options={countries}
            required
            errorName="company.country"
          />
          <TextField name="company.state" label={t('listing.crew.company.state')} />
          <TextField name="company.city" label={t('listing.crew.company.city')} required />
          <TextField name="company.zip" label={t('listing.crew.company.zip')} required />
          <TextField name="company.address" label={t('listing.crew.company.address')} required />
          <TextField name="company.address2" label={t('listing.crew.company.address2')} />
        </div>
      </FormSection>
      <FormSection title={t('listing.crew.company.contact.title')}>
        <div className={gridClass}>
          <PhoneField name="company.phone" label={t('listing.crew.company.phone')} required />
          <TextField type="email" name="company.email" label={t('listing.crew.company.email')} required />
          <TextField name="company.website" label={t('listing.crew.company.website')} />
        </div>
      </FormSection>
      <FormSection title={t('listing.crew.company.vat.title')}>
        <div className={gridClass}>
          <TextField name="company.vatCode" label={t('listing.crew.company.vatCode')} required />
          <TextField name="company.vatNumber" label={t('listing.crew.company.vatNumber')} required />
        </div>
      </FormSection>
      <FormSection title={t('listing.crew.company.directorName.title')}>
        <TextField name="company.directorName" label={t('listing.crew.company.directorName.title')} required />
      </FormSection>
      <FormSection title={t('listing.crew.company.logo.title')}>
        <UploadPhoto
          value={values.company?.logo?.small}
          placeholder={getLogoPlaceholderImage().small}
          onUpload={onUploadLogo}
          onDelete={onDeleteLogo}
        />
      </FormSection>
    </div>
  );
};

export default CompanyFormFields;
