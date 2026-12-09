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
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import { format } from 'utils/date';
import { transformAvailabilityDates, type ApiAvailabilityDate } from 'utils/transform/transform-availability';
import AvailabilityCalendar from 'components/general/availability/calendar/availability-calendar';
import {
  getAvailabilityHrefGenerator,
  getAvailabilityTextGenerator,
  getAvailabilityDefaultTextGenerator,
} from 'utils/helpers/listing/availability-helpers';

const ListingAvailabilityPage = () => {
  const { t } = useI18n();
  const params = useParams();
  const id = params?.id?.toString();
  const { data, mutate } = useSWR<{ dates: ApiAvailabilityDate[] }>(id ? paths.businessSkipperAvailability(id) : null);
  const availabilityDates = data ? transformAvailabilityDates(data.dates) : [];

  const onSubmitAvailabilityDates = async (startDate: Date, endDate: Date, amount: number, discount: number) => {
    if (!id) return;
    await api.post(paths.businessSkipperAvailabilityDates(id), null, {
      headers: { Timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
      params: {
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        amount: amount * 100,
        discount,
      },
    });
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
        <AvailabilityCalendar data={availabilityDates} onSubmit={onSubmitAvailabilityDates} onClear={onClearAvailabilityDates} />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(ListingAvailabilityPage, [Permission.BUSINESS]);
