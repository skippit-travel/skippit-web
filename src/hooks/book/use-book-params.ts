import { useRouter } from 'next/router';

type UseBookParamsReturn = {
  from?: string;
  to?: string;
  departure: string;
  guests: number | '';
};

export default function useBookParams(): UseBookParamsReturn {
  const { from, to, guests, departure } = useRouter().query;
  return {
    from: from as string,
    to: to as string,
    departure: departure as string,
    guests: guests ? Number(guests) : '',
  };
}
