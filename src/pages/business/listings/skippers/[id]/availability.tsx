import useI18n from 'i18n/use-i18n';
import { useParams } from 'next/navigation';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutTitle from 'components/layout/layout-title';
import LayoutDefault from 'components/layout/layout-default';
import { DashboardHomeCrumb } from 'utils/breadcrumb-utils';
import Switch from 'components/general/switch';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import { formatDateOnly } from 'utils/date';
import { transformAvailabilityDates } from 'utils/transform/transform-availability';
import AvailabilityCalendar from 'components/general/availability/calendar/availability-calendar';
import {
  getAvailabilityHrefGenerator,
  getAvailabilityTextGenerator,
  getAvailabilityDefaultTextGenerator,
} from 'utils/helpers/listing/availability-helpers';
import type * as Api from 'utils/shapes/api-types';

const ListingAvailabilityPage = () => {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const params = useParams();
  const id = params?.id?.toString();
  const { data, mutate } = useSWR<Api.AvailabilityResponse>(id ? paths.businessSkipperAvailability(id) : null);
  const availabilityDates = data ? transformAvailabilityDates(data.dates) : [];

  const onSubmitAvailabilityDates = async (startDate: Date, endDate: Date, amount: number, discount: number) => {
    if (!id) return;
    await api.post(paths.businessSkipperAvailabilityDates(id), null, {
      headers: { Timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
      params: {
        startDate: formatDateOnly(startDate),
        endDate: formatDateOnly(endDate),
        amount: amount * 100,
        discount,
      },
    });
    await mutate();
  };

  const saveInstant = async (instant: boolean) => {
    if (!id || !data) return;
    try {
      const options: Api.AvailabilityDto = { minDays: data.minDays, maxDays: data.maxDays, requireApproval: !instant };
      await api.post(paths.businessSkipperAvailability(id), options);
    } catch {
      notifyError('ListingAvailabilityPage.instant.failed');
    }
    await mutate();
  };

  const onClearAvailabilityDates = async () => {
    if (!id) return;
    await api.del(paths.businessSkipperAvailability(id));
    await mutate();
  };

  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumb
          homeCrumb={DashboardHomeCrumb}
          hideCrumbs={['business', 'skippers']}
          getHrefGenerator={getAvailabilityHrefGenerator}
          getTextGenerator={getAvailabilityTextGenerator}
          getDefaultTextGenerator={getAvailabilityDefaultTextGenerator}
        />
        <LayoutTitle title={t('ListingAvailabilityPage.title')} />
        {data && (
          <section className="mb-8 rounded-panel border border-line p-5 font-sans">
            <Switch checked={data.requireApproval === false} label={t('ListingAvailabilityPage.instant')} onChange={instant => trackLoading(saveInstant(instant))} />
            <p className="m-0 mt-2 text-[15px] text-muted">{t('ListingAvailabilityPage.instant.description')}</p>
          </section>
        )}
        <AvailabilityCalendar data={availabilityDates} onSubmit={onSubmitAvailabilityDates} onClear={onClearAvailabilityDates} />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(ListingAvailabilityPage, [Permission.BUSINESS]);
