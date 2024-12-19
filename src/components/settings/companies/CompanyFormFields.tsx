import useI18n from 'i18n/useI18n';
import { useFormikContext, getIn } from 'formik';
import CompanyDef from 'utils/shapes/general/CompanyDef';
import { getLogoPlaceholderImage } from 'utils/media-utils';
import { CountryDef } from 'utils/shapes/commons/LocationShapes';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import { TextField, PhoneField, SelectField } from 'components/general/fields';
import styles from 'components/settings/companies/CompanyFormFields.module.css';

type Props = {
  countries: CountryDef[],
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>,
  onDeleteLogo: () => Promise<void>,
};

const CompanyFormFields = ({ countries, onUploadLogo, onDeleteLogo }: Props) => {
  const { t } = useI18n();
  const { values, errors, touched, setFieldValue } = useFormikContext<{ company: CompanyDef }>();
  const countryError = getIn(touched, 'company.country') && getIn(errors, 'company.country');
  const phoneError = getIn(touched, 'company.phone') && getIn(errors, 'company.phone');
  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.name.title')} description={t('listing.crew.company.name.description')} />
        <div className={styles.flexWrapper}>
          <TextField
            name="company.registeredName"
            label={t('listing.crew.company.registeredName')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField name="company.brandName" label={t('listing.crew.company.brandName')} variant="outlined" minLength={2} maxLength={50} required />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.location.title')} />
        <div className={styles.flexWrapper}>
          <SelectField
            name="company.country.id"
            label={t('listing.crew.company.country')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            options={countries}
            required
            error={countryError}
            style={{ width: '230px' }}
          />
          <TextField name="company.state" label={t('listing.crew.company.state')} variant="outlined" minLength={2} maxLength={50} />
          <TextField name="company.city" label={t('listing.crew.company.city')} variant="outlined" minLength={2} maxLength={50} required />
          <TextField name="company.zip" label={t('listing.crew.company.zip')} variant="outlined" minLength={2} maxLength={50} required />
          <TextField name="company.address" label={t('listing.crew.company.address')} variant="outlined" minLength={2} maxLength={50} required />
          <TextField name="company.address2" label={t('listing.crew.company.address2')} variant="outlined" minLength={2} maxLength={50} />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.contact.title')} />
        <div className={styles.flexWrapper}>
          <PhoneField
            name="company.phone.value"
            label={t('listing.crew.company.phone')}
            variant="outlined"
            onChange={(value: any, country: any) => {
              setFieldValue('company.phone', {
                dialCode: country.dialCode,
                rawValue: value.slice(country.dialCode.length),
                value,
                country,
              });
            }}
            error={phoneError}
            isValid={() => !phoneError}
          />
          <TextField name="company.email" label={t('listing.crew.company.email')} variant="outlined" minLength={2} maxLength={50} required />
          <TextField name="company.website" label={t('listing.crew.company.website')} variant="outlined" minLength={2} maxLength={50} />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.vat.title')} />
        <div className={styles.flexWrapper}>
          <TextField name="company.vatCode" label={t('listing.crew.company.vatCode')} variant="outlined" minLength={2} maxLength={50} required />
          <TextField name="company.vatNumber" label={t('listing.crew.company.vatNumber')} variant="outlined" minLength={2} maxLength={50} required />
        </div>
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.company.directorName.title')} />
        <TextField
          name="company.directorName"
          label={t('listing.crew.company.directorName.title')}
          variant="outlined"
          minLength={2}
          maxLength={50}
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
