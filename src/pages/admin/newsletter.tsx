import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import NewsletterTable from 'components/cms/newsletter-table';
import NewsletterDef from 'utils/shapes/general/newsletter-def';

const NO_SUBSCRIBERS: NewsletterDef[] = [];

const AdminNewsletterPage = () => {
  const { t } = useI18n();
  const { data = NO_SUBSCRIBERS } = useSWR<NewsletterDef[]>(paths.adminNewsletter);
  return (
    <LayoutCms title={t('admin.nav.newsletter')}>
      <NewsletterTable data={data} />
    </LayoutCms>
  );
};

export default withAuth(AdminNewsletterPage, [Permission.ADMIN]);
