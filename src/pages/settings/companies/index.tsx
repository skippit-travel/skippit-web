import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/status';
import CompanyDef from 'utils/shapes/general/company-def';
import SettingsList from 'components/settings/settings-list';
import SettingsLayout from 'components/settings/settings-layout';

const SettingsCompaniesPage = () => {
  const { t } = useI18n();
  const { data: companies, mutate } = useSWR<CompanyDef[]>(paths.companies);

  const onDelete = (id: number) => {
    api.del(paths.company(id)).then(() => mutate());
  };

  return (
    <SettingsLayout title={t('settings.companies.title')}>
      {companies && (
        <SettingsList
          items={companies.filter(company => company.status !== Status.DELETED).map(company => ({
            id: Number(company.id),
            label: company.registeredName ?? t('settings.company.fallback', { id: company.id }),
            href: `${ROUTES.SETTINGS_COMPANIES}/${company.id}`,
          }))}
          emptyLabel={t('settings.companies.empty')}
          addHref={ROUTES.SETTINGS_COMPANIES_ADD}
          addLabel={t('settings.company.add')}
          onDelete={onDelete}
        />
      )}
    </SettingsLayout>
  );
};

export default withAuth(SettingsCompaniesPage);
