import useI18n from 'i18n/use-i18n';
import { useFormikContext } from 'formik';
import Status from 'utils/vars/commons/status';
import Button from '@mui/material/Button';
import SelectField from 'components/general/fields/select-field';
import { useState } from 'react';
import { SelectChangeEvent } from 'components/general/inputs/select-input';
import type CompanyDef from 'utils/shapes/general/company-def';
import type useCrewListing from 'hooks/listings/use-crew-listing';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { transformCrewListingCompanies } from 'utils/transform/transform-crew-listing';
import Typography from '@mui/material/Typography';
import CompanyFormFields from 'components/settings/companies/company-form-fields';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import CrewListingCompanyPreview from 'components/business/profile/crew-listing-company-preview';
import CrewListingIdentityCardModal from 'components/business/profile/crew-listing-identity-card-modal';
import styles from 'components/business/profile/crew-listing-company-details.module.scss';

type Props = {
  companies: ReturnType<typeof transformCrewListingCompanies>;
  countries: { value: number; label: string }[];
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>;
  onDeleteLogo: () => Promise<void>;
  identityCard: ReturnType<typeof useCrewListing>['identityCard'];
};

const CrewListingCompanyDetails = ({ companies, countries, onUploadLogo, onDeleteLogo, identityCard }: Props) => {
  const { t } = useI18n();
  const [isNew, setIsNew] = useState(false);
  const { values, setFieldValue } = useFormikContext<CrewFormValues>();

  const listedCompany = values.company.id ? companies.find(company => company.id === values.company.id) : undefined;
  let selectedCompany: Partial<CompanyDef> = {};
  if (values.company.id) selectedCompany = listedCompany ?? {};
  else if (values.company.status) selectedCompany = values.company;

  const selectActive = companies.length > 1 || (companies.length === 1 && companies[0].status === Status.ACTIVE);
  const formActive = !companies.length || selectedCompany.status === Status.DRAFT || isNew;
  const dividerActive = selectActive && !formActive;
  const previewCompany = listedCompany?.status === Status.ACTIVE ? listedCompany : undefined;

  const onCompanySelect = (e: SelectChangeEvent) => {
    const selected = companies.filter(comp => comp.id === e.target.value)?.[0];
    setIsNew(false);
    setFieldValue('company', selected.status === Status.ACTIVE ? { id: e.target.value } : { ...CompanyInitialValues, ...selected });
  };

  if (!values.id) return null;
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
      {previewCompany && <CrewListingCompanyPreview company={transformCompanyDetails(previewCompany)} className={styles.companyPreview} />}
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
