import {useEffect, useState} from 'react';
import { Backend, ajaxService } from 'actions';

export default function useBookingMeInfo(bookingId) {
  const [bookingMeInfo, setBookingMeInfo] = useState({ isBusiness: false });

  useEffect(() => {
    if (bookingId) {
      (async () => {
        const res = await ajaxService.get(Backend.BOOKINGS_ME_INFO(bookingId));
        setBookingMeInfo(res.data);
      })();
    }
  }, [bookingId]);

  return bookingMeInfo;
}