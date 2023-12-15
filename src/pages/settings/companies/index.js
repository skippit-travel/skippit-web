import { useState, useEffect, useCallback } from 'react';
import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { Backend, ajaxService } from 'actions';
import Card from 'components/general/Card';
import Link from 'components/general/link/Link';
import { AddIcon } from 'components/general/icons';
import Company from 'components/settings/companies/Company';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 100%;
  display: grid;
  grid-gap: ${props => props.theme.space.small};
  grid-template-columns: 1fr 1fr 1fr 1fr;
`;
const ItemSC = styled(Card)`
  min-height: 120px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.space.medium};
`;
const AddPayoutSC = styled(Link)`
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
const AddIconSC = styled(AddIcon)`
  && {
    margin-left: ${props => props.theme.space.xsmall};
  }
`;

const CompaniesSettingsPage = () => {
  const { t } = useI18n();
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_COMPANIES)
      .then(res => setCompanies(res.data));
  }, []);

  const onDelete = useCallback(id => () => {
    ajaxService.delete(Backend.SETTINGS_COMPANIES, id)
      .then(() => setCompanies(state => state.filter(s => s.id !== id)));
  }, []);

  return (
    <LayoutDefault>
      <Breadcrumb />
      <Typography variant="h4">{t('settings.companies.title')}</Typography>
      <ContainerSC>
        {
          companies?.map(company => (
            <ItemSC key={company.id} href={`${ROUTES.SETTINGS_COMPANIES}/${company.id}`}>
              <Company
                label={company.registeredName ?? `Company #${company.id}`}
                onDelete={onDelete(company.id)}
                t={t}
              />
            </ItemSC>
          ))
        }
        <AddPayoutSC href={ROUTES.SETTINGS_COMPANIES_ADD}>
          <ItemSC>
            {t('settings.company.add')}
            <AddIconSC />
          </ItemSC>
        </AddPayoutSC>
      </ContainerSC>
    </LayoutDefault>
  );
};

export default withAuth(CompaniesSettingsPage);
