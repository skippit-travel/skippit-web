import useSWR from 'swr';
import { useParams } from 'next/navigation';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useApiAction from 'hooks/listings/use-api-action';
import LayoutCms from 'components/layout/cms/layout-cms';
import AdminYachtReview from 'components/cms/yachts/admin-yacht-review';
import type * as Api from 'utils/shapes/api-types';

const AdminYachtReviewPage = () => {
  const { t } = useI18n();
  const run = useApiAction();
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : undefined;
  const { data: detail, mutate } = useSWR<Api.AdminReviewResponse>(id ? paths.adminYachtReview(id) : null);

  const decide = async (request: Promise<{ data: Api.AdminReviewResponse }>, success: string) => {
    const result = await run(request, success);
    if (result.ok) await mutate(result.data, { revalidate: false });
    else await mutate();
    return result.ok;
  };

  return (
    <LayoutCms title={detail ? t('yachts.admin.reviewTitle', { name: detail.listing.name ?? detail.listing.id }) : t('admin.nav.yachtReviews')}>
      {id && detail && (
        <AdminYachtReview
          detail={detail}
          onApprove={() => decide(api.post(paths.adminYachtReviewApprove(id), { revision: detail.revision }), 'yachts.admin.approved')}
          onReject={reason => decide(api.post(paths.adminYachtReviewReject(id), { reason }), 'yachts.admin.rejected')}
        />
      )}
    </LayoutCms>
  );
};

export default withAuth(AdminYachtReviewPage, [Permission.ADMIN]);
