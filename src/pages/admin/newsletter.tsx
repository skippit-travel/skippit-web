import useSWR from 'swr';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import NewsletterTable from 'components/cms/newsletter-table';
import NewsletterDef from 'utils/shapes/general/newsletter-def';

const AdminNewsletterPage = () => {
  const { data = [] } = useSWR<NewsletterDef[]>(paths.newsletter);

  return (
    <LayoutCms>
      <NewsletterTable
        data={data}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminNewsletterPage, [Permission.ADMIN]);
