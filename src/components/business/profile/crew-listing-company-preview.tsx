import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import useCountries from 'hooks/settings/use-countries';
import CompanyDef from 'utils/shapes/general/company-def';
import FactList from 'components/general/fact-list';

const CrewListingCompanyPreview = ({ company }: { company: CompanyDef }) => {
  const { t } = useI18n();
  const { countryName } = useCountries();
  const facts = [
    { label: t('CrewListingCompanyPreview.registeredName'), value: company.registeredName },
    { label: t('CrewListingCompanyPreview.brandName'), value: company.brandName },
    { label: t('CrewListingCompanyPreview.country'), value: countryName(company.country.id) },
    { label: t('CrewListingCompanyPreview.city'), value: company.city },
    { label: t('CrewListingCompanyPreview.state'), value: company.state },
    { label: t('CrewListingCompanyPreview.zip'), value: company.zip },
    { label: t('CrewListingCompanyPreview.address'), value: company.address },
    { label: t('CrewListingCompanyPreview.phone'), value: company.phone?.value && `+${company.phone.value}` },
    { label: t('CrewListingCompanyPreview.email'), value: company.email },
    { label: t('CrewListingCompanyPreview.vatCode'), value: company.vatCode },
    { label: t('CrewListingCompanyPreview.vatNumber'), value: company.vatNumber },
    { label: t('CrewListingCompanyPreview.directorName'), value: company.directorName },
  ];
  return (
    <section className="flex flex-col gap-5 rounded-panel border border-line p-5 font-sans sm:p-6">
      <h2 className="m-0 font-display text-xl font-semibold tracking-tight text-ink">{t('CrewListingCompanyPreview.title')}</h2>
      <FactList facts={facts} />
      <Link
        href={`${ROUTES.SETTINGS_COMPANIES}/${company.id}`}
        target="_blank"
        className="inline-flex items-center gap-2 self-start text-[15px] font-semibold text-primary no-underline hover:underline"
      >
        {t('CrewListingCompanyPreview.edit')}
        <ExternalLink className="size-4" aria-hidden />
      </Link>
    </section>
  );
};

export default CrewListingCompanyPreview;
