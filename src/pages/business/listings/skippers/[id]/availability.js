import { useParams } from 'next/navigation';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import { useRef, useState, useEffect, useCallback } from 'react';
import { format, isAfterNoTime, isBeforeNoTime } from 'utils/date';
import { transformAvailabilityDates } from 'utils/transform/transform-availability';
import AvailabilityCalendar from 'components/general/availability/calendar/AvailabilityCalendar';
// import useI18n from 'i18n/useI18n';
// import { useNotification } from 'components/general/Notification';
// import AvailabilityOptionsForm from 'components/general/availability/AvailabilityOptionsForm';

// const InitialValuesDefaults = {
//   requireApproval: true,
//   minDays: '',
//   maxDays: '',
// };

const BusinessProfileListingAvailabilitiesPage = () => {
  // const { t } = useI18n();
  const { id } = useParams();
  // const { enqueueNotification } = useNotification();
  const isMounted = useRef(true);
  // const [availability, setAvailability] = useState(InitialValuesDefaults);
  const [availabilityDates, setAvailabilityDates] = useState([]);

  // const onSubmitAvailability = useCallback(async values => {
  //   const res = await ajaxService.post(Backend.BUSINESS_AVAILABILITY(id), values);
  //   setAvailability(transformAvailability(res.data) ?? InitialValuesDefaults);
  //   enqueueNotification(t('Availability.options.save.success'), { variant: 'success' });
  // }, [id, enqueueNotification, t]);

  const onSubmitAvailabilityDates = useCallback(async (startDate, endDate, amount, discount) => {
    const res = await ajaxService.post(Backend.BUSINESS_AVAILABILITY_DATES(id), null, {
      headers: { 'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone },
      params: {
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        amount: amount * 100,
        discount
      }
    });
    setAvailabilityDates(prevState => [
      ...prevState.filter(avail => isBeforeNoTime(avail.date, startDate)),
      ...transformAvailabilityDates(res.data),
      ...prevState.filter(avail => isAfterNoTime(avail.date, endDate)),
    ]);
  }, [id]);

  const onClearAvailabilityDates = useCallback(async () => {
    await ajaxService.delete(Backend.BUSINESS_AVAILABILITY(id));
    setAvailabilityDates([]);
  }, [id]);

  useEffect(() => {
    async function fetchData() {
      const headers = { 'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone };
      const res = await ajaxService.get(Backend.BUSINESS_AVAILABILITY(id), null, { headers });
      if (isMounted.current) {
        // setAvailability(transformAvailability(res.data) ?? InitialValuesDefaults);
        setAvailabilityDates(transformAvailabilityDates(res.data.dates))
      }
    }

    fetchData();
    return () => {
      isMounted.current = false;
    };
  }, [id]);

  return (
    <LayoutDefault isBusinessView>
      {/*<AvailabilityOptionsForm*/}
      {/*  data={availability}*/}
      {/*  onSubmit={onSubmitAvailability}*/}
      {/*/>*/}
      <AvailabilityCalendar
        data={availabilityDates}
        onSubmit={onSubmitAvailabilityDates}
        onClear={onClearAvailabilityDates}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingAvailabilitiesPage, [Permission.BUSINESS]);
