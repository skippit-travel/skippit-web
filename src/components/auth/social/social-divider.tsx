import useI18n from 'i18n/use-i18n';
import styles from 'components/auth/social/social-divider.module.scss';

const SocialDivider = () => {
  const { t } = useI18n();
  return (
    <div className={styles.divider}>
      <span className={styles.dividerOr}>
        {t('SocialDivider.or')}
      </span>
    </div>
  );
};

export default SocialDivider;
