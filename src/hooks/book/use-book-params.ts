import { useRouter } from 'next/router';
import { asCount } from 'hooks/search-hooks';

type UseBookParamsReturn = {
  from?: string;
  to?: string;
  departure?: string;
  place?: string;
  guests: number | '';
};

export default function useBookParams(): UseBookParamsReturn {
  const { from, to, guests, departure, place } = useRouter().query;
  return {
    from: from as string,
    to: to as string,
    departure: typeof departure === 'string' ? departure : undefined,
    place: typeof place === 'string' ? place : undefined,
    guests: asCount(guests) ? Number(guests) : '',
  };
}
