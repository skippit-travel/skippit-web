import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import transformOffer from 'utils/transform/booking/transform-offer';

export default function useCheckAvailability(id) {
  const router = useRouter();
  const { from, to, guests } = router.query;
  const [availableDates, setAvailableDates] = useState([]);
  const [offer, setOffer] = useState(undefined);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.AVAILABILITY, { crew: id })
        .then(res => (Array.isArray(res.data) && !!res.data.length) ? res.data : [])
        .then(availableDates => setAvailableDates(availableDates
          ?.map(date => new Date(date))
          ?.sort((a, b) => new Date(a) - new Date(b))
        ))
        .catch(() => {});
    }
  }, [id]);

  useEffect(() => {
    if (id && from && to) {
      ajaxService.get(Backend.AVAILABILITY_CHECK, { path: id, from, to })
        .then(res => setOffer(transformOffer(res.data.offer)))
        .catch(() => {});
    } else {
      setOffer(undefined);
    }
  }, [id, from, to, router]);

  return {
    from,
    to,
    guests: guests ?? '1',
    availableDates,
    offer,
  };
}
