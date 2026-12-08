import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import styles from 'components/general/NotFoundComponent.module.scss';
const NotFoundImage = '/img/404.png';

const NotFoundComponent = () => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Image width={1024} height={499} src={NotFoundImage} alt={t('general.not.found')} />
    </div>
  );
};

export default NotFoundComponent;
