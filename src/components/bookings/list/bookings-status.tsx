import { LoaderCircle } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

const BookingsStatus = ({ failed, loading, retry }: { failed: boolean; loading: boolean; retry: () => void }) => {
  const { t } = useI18n();
  if (failed) {
    return (
      <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-panel bg-danger-tint p-5 text-danger">
        {t('BookingsList.failed')}
        <button type="button" className="cursor-pointer font-bold underline" onClick={retry}>
          {t('BookRequest.retry')}
        </button>
      </div>
    );
  }
  return loading && <LoaderCircle aria-label={t('BookingsList.loading')} className="mx-auto my-10 size-7 animate-spin text-muted" />;
};

export default BookingsStatus;
