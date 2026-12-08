import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import CompanyFormPage from 'components/settings/companies/company-form-page';

const CompanyAddPage = () => (
  <CompanyFormPage />
);

export default withAuth(CompanyAddPage, [Permission.BUSINESS]);
