import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { ajaxService, Backend } from 'actions';
import { useRouter } from 'next/router';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfileListingWizard from 'components/business/profile/BusinessProfileListingWizard';
import BusinessProfileFormDetails from 'components/business/profile/BusinessProfileFormDetails';

const InitialValues = {
  types: '',
  languages: '',
  areaGroups: '',
};

const BusinessProfileListingDetailsPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [commons, setCommons] = useState({ languages: [], areaGroups: [] });
  const [data, setData] = useState(InitialValues);
  const onBack = useCallback(() => router.push('/business/profile/photo'), [router]);
  const onSkip = useCallback(() => router.push('/business/profile/licence'), [router]);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  const onSubmit = useCallback((values) => {
    const valuesNew = {
      ...values,
      languages: [...values.languages],
      areaGroups: [...values.areaGroups],
    };
    valuesNew.languages = valuesNew.languages.map(lang => ({ id: lang }));
    valuesNew.areaGroups = valuesNew.areaGroups.map(ag => ({ id: ag }));
    ajaxService.put(Backend.BUSINESS_ACCOUNT_CHARACTERISTICS, valuesNew)
      .then(() => router.push('/business/profile/licence'));
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS)
      .then(res => setCommons(res.data));
    ajaxService.get(Backend.FETCH_BUSINESS_ACCOUNT)
      .then(res => setData({
        types: res.data.types ?? '',
        languages: res.data.languages?.map(lang => lang.id) ?? '',
        areaGroups: res.data.areaGroups?.map(ag => ag.id) ?? '',
      }));
  }, []);

  return (
    <LayoutDefault>
      <BusinessProfileListingWizard>
        <BusinessProfileFormDetails
          data={data}
          languages={commons.languages}
          areaGroupsOptions={areaGroupsOptions}
          onBack={onBack}
          onSkip={onSkip}
          onSubmit={onSubmit}
          t={t}
        />
      </BusinessProfileListingWizard>
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileListingDetailsPage, [Permission.BUSINESS_AUTHORITY]);
