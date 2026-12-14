import { isAxiosError } from 'actions/api';
import useI18n from 'i18n/use-i18n';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';

const TRANSLATED_PREFIX = 'listing.source.';

export default function useApiAction() {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();

  return async <T>(request: Promise<{ data: T }>, success?: string) => {
    try {
      const { data } = await trackLoading(request);
      if (success) enqueueNotification(t(success), { variant: 'success' });
      return { ok: true as const, data };
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : undefined;
      const text = !message ? t('yachts.failed') : message.startsWith(TRANSLATED_PREFIX) ? t(message) : message;
      enqueueNotification(text, { variant: 'error' });
      return { ok: false as const };
    }
  };
}
