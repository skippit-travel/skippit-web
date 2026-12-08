import useI18n from 'i18n/use-i18n';
import { useFormikContext } from 'formik';
import CompanyDef from 'utils/shapes/general/company-def';
import { getLogoPlaceholderImage } from 'utils/media-utils';
import UploadPhoto from 'components/settings/personal/upload-photo';
import ListingSection from 'components/business/listing/listing-section';
import ListingQuestion from 'components/business/listing/listing-question';
import TextField from 'components/general/fields/text-field';
import PhoneField from 'components/general/fields/phone-field';
import SelectField from 'components/general/fields/select-field';
import styles from 'components/settings/companies/company-form-fields.module.scss';

type Props = {
  countries: { value: number; label: string }[],
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>,
  onDeleteLogo: () => Promise<void>,
};

const CompanyFormFields = ({ countries, onUploadLogo, onDeleteLogo }: Props) => {
  const { t } = useI18n();
  const { values } = useFormikContext<{ company: CompanyDef }>();
  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.name.title')} description={t('listing.crew.company.name.description')} />
        <div className={styles.flexWrapper}>
          <TextField
            name="company.registeredName"
            label={t('listing.crew.company.registeredName')}
            variant="outlined"
           
           
            required
          />
          <TextField name="company.brandName" label={t('listing.crew.company.brandName')} variant="outlined" required />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.location.title')} />
        <div className={styles.flexWrapper}>
          <SelectField
            name="company.country.id"
            label={t('listing.crew.company.country')}
            variant="outlined"
           
           
            options={countries}
            required
            errorName="company.country"
            style={{ width: '230px' }}
          />
          <TextField name="company.state" label={t('listing.crew.company.state')} variant="outlined" />
          <TextField name="company.city" label={t('listing.crew.company.city')} variant="outlined" required />
          <TextField name="company.zip" label={t('listing.crew.company.zip')} variant="outlined" required />
          <TextField name="company.address" label={t('listing.crew.company.address')} variant="outlined" required />
          <TextField name="company.address2" label={t('listing.crew.company.address2')} variant="outlined" />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.contact.title')} />
        <div className={styles.flexWrapper}>
          <PhoneField name="company.phone" label={t('listing.crew.company.phone')} />
          <TextField name="company.email" label={t('listing.crew.company.email')} variant="outlined" required />
          <TextField name="company.website" label={t('listing.crew.company.website')} variant="outlined" />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.vat.title')} />
        <div className={styles.flexWrapper}>
          <TextField name="company.vatCode" label={t('listing.crew.company.vatCode')} variant="outlined" required />
          <TextField name="company.vatNumber" label={t('listing.crew.company.vatNumber')} variant="outlined" required />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.directorName.title')} />
        <TextField
          name="company.directorName"
          label={t('listing.crew.company.directorName.title')}
          variant="outlined"
         
         
          required
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.logo.title')} />
        <UploadPhoto
          value={values.company?.logo?.small}
          placeholder={getLogoPlaceholderImage().small}
          onUpload={onUploadLogo}
          onDelete={onDeleteLogo}
        />
      </ListingSection>
    </>
  );
};

export default CompanyFormFields;
