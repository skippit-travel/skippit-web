import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import format from 'date-fns/format';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import DayRangeInput from 'components/general/inputs/DayRangeInput';

const BusinessProfileCheckAvailability = ({ id, requireApproval, onBook }) => {
  const router = useRouter();
  const { from, to } = router.query;
  const [config, setConfig] = useState({});
  const [offer, setOffer] = useState('loading');

  useEffect(() => {
    ajaxService.get(Backend.AVAILABILITIES, { accountId: id })
      .then(res => setConfig({
        min: res.minDays,
        max: res.maxDays,
        availabilities: res.data.availabilities
          ?.flatMap(a => a.items.map(i => new Date(i.date)))
          ?.sort((a, b) => new Date(a) - new Date(b)),
      }));
  }, [id]);

  useEffect(() => {
    if (id && from && to) {
      ajaxService.get(Backend.CHECK_AVAILABILITY, { path: id, from, to })
        .then(res => setOffer(res.data.offer));
    } else {
      setOffer(undefined);
    }
  }, [id, from, to, router]);

  const onRangeChange = useCallback(period => {
    router.push({
      query: {
        id,
        from: format(period.from, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
        to: format(period.to, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
      },
    });
  }, [router]);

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
            {offer?.eurocents}
          </span>
        )
      }
      {
        config?.availabilities?.length > 0 && (
          <DayRangeInput
            min={config.min}
            max={config.max}
            availableDays={config.availabilities}
            initialValues={{ from: new Date(from), to: new Date(to) }}
            onDayChange={period => onRangeChange(period)}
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
