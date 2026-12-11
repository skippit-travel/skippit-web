import useI18n from 'i18n/use-i18n';
import Alert from 'components/general/alert';

const ListingRejectionNotice = ({ reason }: { reason?: string }) => {
  const { t } = useI18n();
  return (
    <div className="mb-8">
      <Alert tone="error">
        <p className="m-0 font-semibold">{t('listing.crew.rejected.title')}</p>
        {reason && <p className="m-0 mt-1 break-words whitespace-pre-line">{reason}</p>}
        <p className="m-0 mt-1">{t('listing.crew.rejected.next')}</p>
      </Alert>
    </div>
  );
};

export default ListingRejectionNotice;
