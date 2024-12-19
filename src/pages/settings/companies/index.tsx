import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Card from 'components/general/Card';
import { Backend, ajaxService } from 'actions';
import Link from 'components/general/link/Link';
import { AddIcon } from 'components/general/icons';
import { useState, useEffect, useCallback } from 'react';
import CompanyDef from 'utils/shapes/general/CompanyDef';
import Company from 'components/settings/companies/Company';
import LayoutDefault from 'components/layout/LayoutDefault';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import styles from 'pages/settings/companies/SettingsCompaniesPage.module.css';

const SettingsCompaniesPage = () => {
  const { t } = useI18n();
  const [companies, setCompanies] = useState<CompanyDef[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.COMPANIES)
      .then(res => setCompanies(res.data));
  }, []);

  const onDelete = useCallback((id: number) => () => {
    ajaxService.delete(Backend.COMPANIES, id)
      .then(() => setCompanies(state => state.filter(s => s.id !== id)));
  }, []);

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
