import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import CompanyFormPage from 'components/settings/companies/CompanyFormPage';

const CompanyAddPage = () => (
  <CompanyFormPage />
);

export default withAuth(CompanyAddPage, [Permission.BUSINESS]);
