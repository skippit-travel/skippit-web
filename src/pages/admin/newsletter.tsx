import useSWR from 'swr';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import NewsletterTable from 'components/cms/NewsletterTable';
import NewsletterDef from 'utils/shapes/general/NewsletterDef';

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
