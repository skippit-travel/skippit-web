import useSWR from 'swr';
import { useRouter } from 'next/router';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import type { Query } from 'actions/api';
import Product from 'utils/vars/product';
import LayoutDefault from 'components/layout/layout-default';
import BookRequest from 'components/public/book/book-request';
import { transformBookSkipperOverview } from 'utils/transform/booking/transform-booking';

const BookSkipperPage = () => {
  const { id, from, to, guests, departure } = useRouter().query;
  const { data } = useSWR<Parameters<typeof transformBookSkipperOverview>[0]>(
    id && from && to ? [paths.bookingsOverview, { product: id, from, to, guests, departure } satisfies Query] : null
  );
  return (
    <LayoutDefault>
      <BookRequest productType={Product.SKIPPER} overview={data && transformBookSkipperOverview(data)} />
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
