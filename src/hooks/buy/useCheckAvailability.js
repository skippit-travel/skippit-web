import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import transformOffer from 'utils/transform/transform-offer';

export default function useCheckAvailability(id) {
  const router = useRouter();
  const { from, to } = router.query;
  const [availableDates, setAvailableDates] = useState([]);
  const [offer, setOffer] = useState(undefined);

  console.log(router.query)

  useEffect(() => {
    ajaxService.get(Backend.PUBLIC_AVAILABILITY, { account: id })
      .then(res => (Array.isArray(res.data) && !!res.data.length) ? res.data : [])
      .then(availableDates => setAvailableDates(availableDates
        ?.map(item => new Date(item.date))
        ?.sort((a, b) => new Date(a) - new Date(b))
      ));
  }, [id]);

  useEffect(() => {
    if (id && from && to) {
      ajaxService.get(Backend.CHECK_AVAILABILITY, { path: id, from, to })
        .then(res => setOffer(transformOffer(res.data.offer)));
    } else {
      setOffer(undefined);
    }
  }, [id, from, to, router]);

  return {
    from,
    to,
    availableDates,
    offer,
  };
}
