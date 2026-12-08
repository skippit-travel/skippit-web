import useI18n from 'i18n/useI18n';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/newsletter/UnsubscribeNotFound.module.scss';

const UnsubscribeNotFound = () => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h2">{t('newsletter.unsubscribe.not-found.title')}</Typography>
    </div>
  );
};

export default UnsubscribeNotFound;
