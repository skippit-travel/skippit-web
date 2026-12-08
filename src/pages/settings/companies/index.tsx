import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Card from 'components/general/card';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';
import CompanyDef from 'utils/shapes/general/company-def';
import Company from 'components/settings/companies/company';
import LayoutDefault from 'components/layout/layout-default';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import styles from 'pages/settings/companies/settings-companies-page.module.scss';

const SettingsCompaniesPage = () => {
  const { t } = useI18n();
  const { data: companies, mutate } = useSWR<CompanyDef[]>(paths.companies);

  const onDelete = (id: number) => () => {
    api.del(paths.company(id)).then(() => mutate());
  };

  return (
    <LayoutDefault>
      <Breadcrumb />
      <div className={styles.container}>
        {
          companies?.map((company: CompanyDef) => (
            <Card key={company.id} href={`${ROUTES.SETTINGS_COMPANIES}/${company.id}`} className={styles.item}>
              <Company
                label={company.registeredName ?? `Company #${company.id}`}
                onDelete={onDelete(Number(company.id))}
              />
            </Card>
          ))
        }
        <Link href={ROUTES.SETTINGS_COMPANIES_ADD} className={styles.addCompany}>
          <Card className={styles.item}>
            {t('settings.company.add')}
            <AddIcon className={styles.addIcon} />
          </Card>
        </Link>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(SettingsCompaniesPage);
