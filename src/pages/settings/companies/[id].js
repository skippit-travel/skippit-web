import { Permission, withAuth } from 'auth';
import CompanyFormPage from 'components/settings/companies/CompanyFormPage';

const CompanyEditPage = () => (
  <CompanyFormPage />
);

export default withAuth(CompanyEditPage, [Permission.BUSINESS]);
