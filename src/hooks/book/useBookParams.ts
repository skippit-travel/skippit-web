import { useRouter } from 'next/router';

type UseBookParamsReturn = {
  from?: string;
  to?: string;
  guests: number | '';
  departure: number | '';
};

export default function useBookParams(): UseBookParamsReturn {
  const { from, to, guests, departure } = useRouter().query;
  return {
    from: from as string,
    to: to as string,
    guests: guests ? Number(guests) : '',
    departure: departure ? Number(departure) : '',
  };
}
