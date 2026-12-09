import useI18n from 'i18n/use-i18n';

const SocialDivider = () => {
  const { t } = useI18n();
  return (
    <div className="my-6 flex items-center gap-4 text-sm text-muted">
      <span className="h-px flex-1 bg-line" />
      {t('SocialDivider.or')}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
};

export default SocialDivider;
