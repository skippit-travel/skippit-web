import useI18n from 'i18n/useI18n';
import CompanyDef from 'utils/shapes/general/CompanyDef';
import Typography from 'components/general/typography/Typography';
import CrewListingCompanyPreviewItem from 'components/business/profile/CrewListingCompanyPreviewItem';
import styles from 'components/business/profile/CrewListingCompanyPreview.module.scss';

type Props = {
  company: CompanyDef,
  className?: string,
};

const CrewListingCompanyPreview = ({ company, className }: Props) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      <Typography variant="h3" className={styles.title}>{t('CrewListingCompanyPreview.title', { company: company.registeredName })}</Typography>
      <section className={styles.section}>
        {company.registeredName && (
          <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.registeredName')} value={company.registeredName} />
        )}
        {company.brandName && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.brandName')} value={company.brandName} />}
      </section>
      <section className={styles.section}>
        {company.country && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.country')} value={company.country.name} />}
        {company.city && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.city')} value={company.city} />}
        {company.state && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.state')} value={company.state} />}
        {company.zip && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.zip')} value={company.zip} />}
        {company.address && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.address')} value={company.address} />}
      </section>
      <section className={styles.section}>
        {company.phone && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.phone')} value={company.phone.value} />}
        {company.email && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.email')} value={company.email} />}
      </section>
      <section className={styles.section}>
        {company.vatCode && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.vatCode')} value={company.vatCode} />}
        {company.vatNumber && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.vatNumber')} value={company.vatNumber} />}
      </section>
      <section className={styles.section}>
        {company.directorName && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.directorName')} value={company.directorName} />}
      </section>
    </div>
  );
};

export default CrewListingCompanyPreview;
