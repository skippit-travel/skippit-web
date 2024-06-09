import { useRef, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import { format, isAfterNoTime, isBeforeNoTime } from 'utils/date';
import { transformAvailabilityDates } from 'utils/transform/transform-availability';
import LayoutDefault from 'components/layout/LayoutDefault';
// import { useNotification } from 'components/general/Notification';
// import AvailabilityOptionsForm from 'components/general/availability/AvailabilityOptionsForm';
import AvailabilityCalendar from 'components/general/availability/calendar/AvailabilityCalendar';

// const InitialValuesDefaults = {
//   requireApproval: true,
//   minDays: '',
//   maxDays: '',
// };

const BusinessProfileListingAvailabilitiesPage = () => {
  const { t } = useI18n();
  // const { enqueueNotification } = useNotification();
  const isMounted = useRef(true);
  // const [availability, setAvailability] = useState(InitialValuesDefaults);
  const [availabilityDates, setAvailabilityDates] = useState([]);

  async function fetchData() {
    const headers = { 'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone };
    const res = await ajaxService.get(Backend.BUSINESS_AVAILABILITY, null, { headers });
    if (isMounted.current) {
      // setAvailability(transformAvailability(res.data) ?? InitialValuesDefaults);
      setAvailabilityDates(transformAvailabilityDates(res.data.dates))
    }
  }

  // const onSubmitAvailability = useCallback(async values => {
  //   const res = await ajaxService.post(Backend.BUSINESS_AVAILABILITY, values);
  //   setAvailability(transformAvailability(res.data) ?? InitialValuesDefaults);
  //   enqueueNotification(t('Availability.options.save.success'), { variant: 'success' });
  // }, [enqueueNotification, t]);

  const onSubmitAvailabilityDates = useCallback(async (startDate, endDate, amount, discount) => {
    const res = await ajaxService.post(Backend.BUSINESS_AVAILABILITY_DATES, null, {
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
  }, []);

  const onClearAvailabilityDates = useCallback(async () => {
    await ajaxService.delete(Backend.BUSINESS_AVAILABILITY);
    setAvailabilityDates([]);
  }, [])

  useEffect(() => {
    fetchData();
    return () => {
      isMounted.current = false;
    };
  }, []);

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
