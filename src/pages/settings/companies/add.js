import { Permission, withAuth } from 'auth';
import CompanyFormPage from 'components/settings/companies/CompanyFormPage';

const CompanyAddPage = () => (
  <CompanyFormPage />
);

export default withAuth(CompanyAddPage, [Permission.BUSINESS]);
