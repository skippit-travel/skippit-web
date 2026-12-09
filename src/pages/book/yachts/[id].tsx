import useSWR from 'swr';
import { useRouter } from 'next/router';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import type { Query } from 'actions/api';
import Product from 'utils/vars/product';
import LayoutDefault from 'components/layout/layout-default';
import BookRequest from 'components/public/book/book-request';
import { transformBookYachtOverview } from 'utils/transform/booking/transform-booking';

const BookYachtPage = () => {
  const { id, from, to, guests } = useRouter().query;
  const { data } = useSWR<Parameters<typeof transformBookYachtOverview>[0]>(
    id && from && to ? [paths.bookingsOverview, { product: id, from, to, guests } satisfies Query] : null
  );
  return (
    <LayoutDefault>
      <BookRequest productType={Product.YACHT} overview={data && transformBookYachtOverview(data)} />
    </LayoutDefault>
  );
};

export default withAuth(BookYachtPage);
