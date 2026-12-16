import useSWR from 'swr';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import type { Query } from 'actions/api';
import Product from 'utils/vars/product';
import LayoutDefault from 'components/layout/layout-default';
import BookRequest from 'components/public/book/book-request';
import { transformBookYachtOverview } from 'utils/transform/booking/transform-booking';

const BookYachtPage = () => {
  const { id, from, to, guests, departure } = useRouter().query;
  const { locale } = useI18n();
  const { data, mutate, isLoading } = useSWR<Parameters<typeof transformBookYachtOverview>[0]>(
    id && from && to ? [paths.bookingsOverview, { product: id, from, to, guests, departure, locale } satisfies Query] : null
  );
  return (
    <LayoutDefault>
      <BookRequest
        key={[from, to, guests, departure].join('|')}
        isLoading={isLoading}
        onRetry={() => mutate()}
        productType={Product.YACHT}
        overview={data && transformBookYachtOverview(data)}
        onQuoteChanged={() => mutate()}
      />
    </LayoutDefault>
  );
};

export default withAuth(BookYachtPage);
