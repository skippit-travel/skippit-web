import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import format from 'date-fns/format';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import SelectDayRange from 'components/general/date/SelectDayRange';

const BusinessProfileCheckAvailability = ({ id, requireApproval, onBook }) => {
  const router = useRouter();
  const { from, to } = router.query;
  const [config, setConfig] = useState({});
  const [fromDate, setFromDate] = useState(from ? new Date(from) : undefined);
  const [toDate, setToDate] = useState(to ? new Date(to) : undefined);
  const [offer, setOffer] = useState('loading');

  useEffect(() => {
    ajaxService.get(Backend.AVAILABILITIES, { accountId: id })
      .then(res => setConfig({
        min: res.minDays,
        max: res.maxDays,
        availabilities: res.availabilities
          .flatMap(a => a.items.map(i => new Date(i.date)))
          .sort((a, b) => new Date(a) - new Date(b)),
      }));
  }, [id]);

  useEffect(() => {
    if (fromDate && toDate) {
      const fromFormatted = format(fromDate, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
      const toFormatted = format(toDate, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
      router.push({
        query: {
          from: fromFormatted,
          to: toFormatted,
        },
      });
      ajaxService.get(Backend.CHECK_AVAILABILITY, { path: id, from: fromFormatted, to: toFormatted })
        .then(res => setOffer(res.offer));
    } else {
      setOffer(undefined);
    }
  }, [id, fromDate, toDate, router]);

  return (
    <>
      {
        !offer && (
          <span>Add dates for prices</span>
        )
      }
      {
        offer?.eurocents === 0 && (
          <span>Nothing available</span>
        )
      }
      {
        offer?.eurocents !== 0 && (
          <span>
            &euro;
            {offer.eurocents}
          </span>
        )
      }
      {
        config?.availabilities?.length > 0 && (
          <SelectDayRange
            min={config.min}
            max={config.max}
            availableDays={config.availabilities}
            initialValues={{ from: fromDate, to: toDate }}
            onDayChange={period => {
              setFromDate(period.from);
              setToDate(period.to);
            }}
          />
        )
      }
      {
        !requireApproval && (
          <Button type="button" onClick={onBook}>Book</Button>
        )
      }
      {
        requireApproval && (
          <Button type="button" onClick={onBook}>Request to Book</Button>
        )
      }
    </>
  );
};

BusinessProfileCheckAvailability.propTypes = {
  id: PropTypes.number.isRequired,
  requireApproval: PropTypes.bool.isRequired,
  onBook: PropTypes.func.isRequired,
};

export default BusinessProfileCheckAvailability;
