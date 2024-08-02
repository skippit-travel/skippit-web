import useI18n from 'i18n/useI18n';
import { ProfileShape } from 'utils/shapes/ProfileShapes';
import Typography from 'components/general/typography/Typography';
import AdminListingItem from 'components/cms/listings/AdminListingItem';
import styles from 'components/cms/listings/AdminSkipperListing.module.css';

const AdminSkipperListing = ({ skipper }) => {
  const { t } = useI18n();
  return (
    <div>
      <Typography variant="h3" className={styles.title}>{t('AdminSkipperListing.title')}</Typography>
      <Typography variant="h4" color="textSecondary">{t('AdminSkipperListing.step1')}</Typography>
      <div className={styles.step}>
        <AdminListingItem
          label={t('AdminSkipperListing.firstName')}
          value={skipper.firstName}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.lastName')}
          value={skipper.lastName}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.dob')}
          value={skipper.birthday}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.mobile')}
          value={skipper.phone.value}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.languages')}
          value={skipper.languages.map(lang => t(lang.code)).join(', ')}
        />
      </div>

      <Typography variant="h4" color="textSecondary">{t('AdminSkipperListing.step2')}</Typography>
      <div className={styles.step}>
        <AdminListingItem
          label={t('AdminSkipperListing.bio')}
          value={skipper.bio}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.areaGroups')}
          value={skipper.areaGroups.map(group => t(group.code)).join(', ')}
        />
      </div>

      <Typography variant="h4" color="textSecondary">{t('AdminSkipperListing.step3')}</Typography>
      <div className={styles.step}>
        <AdminListingItem
          label={t('AdminSkipperListing.licenceTypes')}
          value={skipper.licenceTypes.map(type => t(type)).join(', ')}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.qualifications')}
          value={skipper.qualifications.map(qual => t(qual.qualification.title)).join(', ')}
        />
      </div>

      <Typography variant="h4" color="textSecondary">{t('AdminSkipperListing.step4')}</Typography>
      <div className={styles.step}>
        <AdminListingItem
          label={t('AdminSkipperListing.companyRegisteredName')}
          value={skipper.company.registeredName}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyBrandName')}
          value={skipper.company.brandName}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyCountry')}
          value={skipper.company.country.name}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyState')}
          value={skipper.company.state}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyCity')}
          value={skipper.company.city}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyZip')}
          value={skipper.company.zip}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyMainAddress')}
          value={skipper.company.address}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companySecondaryAddress')}
          value={skipper.company.address2}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyPhone')}
          value={skipper.company.phone.value}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyEmail')}
          value={skipper.company.email}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyWebsite')}
          value={skipper.company.website}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyVatCode')}
          value={skipper.company.vatCode}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyVatNumber')}
          value={skipper.company.vatNumber}
        />
        <AdminListingItem
          label={t('AdminSkipperListing.companyDirectorName')}
          value={skipper.company.directorName}
        />
      </div>
    </div>
  )
};

AdminSkipperListing.propTypes = {
  skipper: ProfileShape.isRequired,
};

export default AdminSkipperListing;
