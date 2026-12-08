import useSWR from 'swr';
import { Permission, withAuth } from 'auth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import NewsletterTable from 'components/cms/NewsletterTable';

const AdminNewsletterPage = () => {
  const { data: data = [] } = useSWR(paths.newsletter);

  return (
    <LayoutCms>
      <NewsletterTable
        data={data}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminNewsletterPage, [Permission.ADMIN]);
