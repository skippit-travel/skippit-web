import { useMemo, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import AccountType from 'utils/vars/commons/AccountType';

export default function useSearch() {
  const { t } = useI18n();
  const router = useRouter();
  const [areaGroups, setAreaGroups] = useState([]);
  const accountTypes = useMemo(() => Object.values(AccountType)
    .map(type => ({
      label: t(type),
      value: type,
    })), [t]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_AREA_GROUPS)
      .then(res => {
        setAreaGroups(res.data.map(loc => ({
          label: t(loc.code),
          value: loc.code,
        })));
      });
  }, [t]);

  const onSearch = useCallback(filters => {
    router.push({
      pathname: '/search',
      query: filters,
    });
  }, [router]);

  return {
    options: {
      areaGroups,
      accountTypes,
    },
    filters: {
      from: router.query.from || null,
      to: router.query.to || null,
      location: router.query.location || '',
    },
    onSearch,
  };
}
