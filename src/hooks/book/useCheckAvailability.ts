import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { OfferDef } from 'utils/shapes/OfferShape';
import transformOffer from 'utils/transform/booking/transform-offer';

type UseCheckAvailabilityReturn = {
  availableDates: Date[];
  offer: OfferDef | null | undefined;
};

export default function useCheckAvailability(id: number, from?: string, to?: string): UseCheckAvailabilityReturn {
  const router = useRouter();
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [offer, setOffer] = useState<OfferDef | null | undefined>(undefined);

  useEffect(() => {
    if (id) {
      ajaxService
        .get(Backend.AVAILABILITY, { product: id })
        .then(res => (Array.isArray(res.data) && !!res.data.length ? res.data : []))
        .then(availableDates =>
          setAvailableDates(availableDates?.map(date => new Date(date))?.sort((a, b) => new Date(a).getTime() - new Date(b).getTime()))
        )
        .catch(() => {});
    }
  }, [id]);

  useEffect(() => {
    if (id && from && to) {
      ajaxService
        .get(Backend.AVAILABILITY_CHECK, { path: id, from, to })
        .then(res => setOffer(transformOffer(res.data.offer)))
        .catch(() => {});
    } else {
      setOffer(undefined);
    }
  }, [id, from, to, router]);

  return {
    availableDates,
    offer,
  };
}
