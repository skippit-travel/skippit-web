import useI18n from 'i18n/useI18n';
import { useFormikContext } from 'formik';
import Status from 'utils/vars/commons/Status';
import Button from 'components/general/button';
import { SelectField } from 'components/general/fields';
import { useState, useCallback, ChangeEvent } from 'react';
import CompanyDef from 'utils/shapes/general/CompanyDef';
import { CountryDef } from 'utils/shapes/commons/LocationShapes';
import Typography from 'components/general/typography/Typography';
import CompanyFormFields from 'components/settings/companies/CompanyFormFields';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import { CompanyEmpty, CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import CrewListingCompanyPreview from 'components/business/profile/CrewListingCompanyPreview';
import CrewListingIdentityCardModal from 'components/business/profile/CrewListingIdentityCardModal';
import styles from 'components/business/profile/CrewListingCompanyDetails.module.css';

type Props = {
  companies: CompanyDef[];
  countries: CountryDef[];
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>;
  onDeleteLogo: () => Promise<void>;
  identityCard: {
    isIdentityCardModalOpen: boolean;
    identityCardErrors: any;
    updateIdentityCardErrors: (errors: any) => void;
    closeIdentityCardModal: () => void;
    onUploadIdentityCard: (values: any) => Promise<undefined | boolean | void>;
  };
};

const CrewListingCompanyDetails = ({ companies, countries, onUploadLogo, onDeleteLogo, identityCard }: Props) => {
  const { t } = useI18n();
  const [isNew, setIsNew] = useState(false);
  const { values, setFieldValue } = useFormikContext<any>();

  let selectedCompany: any = CompanyEmpty;
  if (values.company.id) selectedCompany = companies.filter(company => company.id === values.company.id)?.[0] ?? CompanyEmpty;
  else if (values.company.status) selectedCompany = values.company;

  const selectActive = companies.length > 1 || (companies.length === 1 && companies[0].status === Status.ACTIVE);
  const formActive = !companies.length || selectedCompany.status === Status.DRAFT || isNew;
  const dividerActive = selectActive && !formActive;
  const previewActive = selectedCompany.id && selectedCompany.status === Status.ACTIVE;

  const onCompanySelect = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      const selected = companies.filter(comp => comp.id === e.target.value)?.[0];
      setIsNew(false);
      setFieldValue('company', selected.status === Status.ACTIVE ? { id: e.target.value } : { ...CompanyInitialValues, ...selected });
    },
    [companies, setFieldValue]
  );

  if (!values.id || values.id === '') return null;
  return (
    <div>
      {selectActive && (
        <SelectField
          name="company.id"
          label={t('listing.crew.company')}
          variant="outlined"
          options={companies}
          onChange={onCompanySelect}
          required
        />
      )}
      {dividerActive && <span className={styles.divider}>{t('listing.crew.company.or')}</span>}
      {!formActive && (
        <Button
          type="button"
          variant="outlined"
          style={{ width: '100%' }}
          onClick={() => {
            setIsNew(true);
            setFieldValue('company', CompanyInitialValues);
          }}
        >
          {t('listing.crew.company.new.button')}
        </Button>
      )}
      {selectActive && isNew && (
        <Typography variant="h4" className={styles.title}>
          {t('listing.crew.company.new.title')}
        </Typography>
      )}
      {formActive && <CompanyFormFields countries={countries} onUploadLogo={onUploadLogo} onDeleteLogo={onDeleteLogo} />}
      {previewActive && <CrewListingCompanyPreview company={transformCompanyDetails(selectedCompany)} className={styles.companyPreview} />}
      <CrewListingIdentityCardModal
        isOpen={identityCard.isIdentityCardModalOpen}
        errors={identityCard.identityCardErrors}
        updateErrors={identityCard.updateIdentityCardErrors}
        handleClose={identityCard.closeIdentityCardModal}
        onSubmit={identityCard.onUploadIdentityCard}
      />
    </div>
  );
};

export default CrewListingCompanyDetails;
