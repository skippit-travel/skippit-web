import Image from 'next/image';
import useI18n from 'i18n/use-i18n';

const NotFoundImage = '/img/404.png';

const NotFoundComponent = () => {
  const { t } = useI18n();
  return (
    <div className="flex w-full items-center justify-center">
      <Image width={1024} height={499} src={NotFoundImage} alt={t('general.not.found')} className="h-auto w-full max-w-5xl" />
    </div>
  );
};

export default NotFoundComponent;
