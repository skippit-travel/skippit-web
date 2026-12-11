import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import type * as Api from 'utils/shapes/api-types';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

const NO_PAYOUTS: Api.AdminPayoutResponse[] = [];

export default function useAdminPayouts() {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { data: payouts = NO_PAYOUTS, mutate } = useSWR<Api.AdminPayoutResponse[]>(paths.adminPayouts);

  const act = (action: 'pay' | 'undo') => async ({ bookingId, amount }: Api.AdminPayoutResponse) => {
    const message = t(`admin.payouts.${action}.confirm`, { id: bookingId, amount: formatCurrency(amount / 100) });
    const confirmed = await showConfirmationModal({ message }).then(() => true, () => false);
    if (!confirmed) return;
    try {
      await trackLoading(api.put(paths.adminPayout(bookingId), { paid: action === 'pay' }));
    } catch (error) {
      const isConflict = isAxiosError(error) && error.response?.status === HttpResponseCode.CONFLICT;
      notifyError(`admin.payouts.${action}.${isConflict ? 'conflict' : 'failed'}`);
    }
    await mutate();
  };

  return { payouts, onPay: act('pay'), onUndo: act('undo') };
}
