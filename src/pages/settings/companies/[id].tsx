import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import CompanyFormPage from 'components/settings/companies/CompanyFormPage';

const CompanyEditPage = () => (
  <CompanyFormPage />
);

export default withAuth(CompanyEditPage, [Permission.BUSINESS]);
