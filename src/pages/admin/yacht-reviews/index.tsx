import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import LayoutCms from 'components/layout/cms/layout-cms';
import Switch from 'components/general/switch';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import type * as Api from 'utils/shapes/api-types';

type Row = Api.AdminReviewTeaserResponse;
const NO_REVIEWS: Row[] = [];

const AdminYachtReviewsPage = () => {
  const { t, formatDate } = useI18n();
  const [decided, setDecided] = useState(false);
  const { data: reviews = NO_REVIEWS } = useSWR<Row[]>([paths.adminYachtReviews, { decided }]);
  const when = (value?: string) => (value ? formatDate(new Date(value), 'd MMM yyyy HH:mm') : '');
  const column = createColumns<Row>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor(row => row.listingName ?? String(row.listing), {
      id: 'listing',
      header: t('yachts.admin.listing'),
      cell: ({ row }) => (
        <Link href={ROUTES.ADMIN_YACHT_REVIEW(row.original.id)} className="font-semibold text-ink no-underline hover:underline">
          {row.original.listingName ?? row.original.listing}
        </Link>
      ),
    }),
    column.accessor(row => t(`yachts.reviewKind.${row.kind}`), { id: 'kind', header: t('yachts.admin.kind') }),
    column.accessor('owner', { header: t('yachts.admin.owner') }),
    column.accessor(row => t(`yachts.review.${row.state}`), { id: 'state', header: t('admin.field.status') }),
    column.accessor(row => when(decided ? row.decidedAt : row.submittedAt), { id: 'at', header: t(decided ? 'yachts.admin.decidedAt' : 'yachts.admin.submittedAt') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.yachtReviews')}>
      <DataTable rows={reviews} columns={columns} toolbar={<Switch checked={decided} label={t('yachts.admin.showDecided')} onChange={setDecided} />} />
    </LayoutCms>
  );
};

export default withAuth(AdminYachtReviewsPage, [Permission.ADMIN]);
