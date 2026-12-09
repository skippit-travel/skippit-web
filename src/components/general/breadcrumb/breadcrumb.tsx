import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import type { ParsedUrlQuery } from 'querystring';
import { ChevronRight } from 'lucide-react';
import Crumb from 'components/general/breadcrumb/crumb';
import { DefaultHomeCrumb } from 'utils/breadcrumb-utils';

type Generator = (param: string, query: ParsedUrlQuery) => (() => Promise<string>) | undefined;
type CrumbItem = { href: string; label: string; hrefGenerator?: () => Promise<string>; textGenerator?: () => Promise<string> };

type Props = {
  homeCrumb?: { href: string; label: string };
  hideCrumbs?: string[];
  hideHomeCrumb?: boolean;
  getHrefGenerator?: Generator;
  getTextGenerator?: Generator;
  getDefaultTextGenerator?: (paths: string[]) => string;
};

const defaultGetDefaultTextGenerator = (paths: string[]) => `crumb.${paths.join('.')}`;

const generatePathParts = (pathStr: string) => {
  return pathStr
    .split('?')[0]
    .split('/')
    .filter(v => v.length > 0);
};

const Breadcrumb = ({
  homeCrumb = DefaultHomeCrumb,
  hideCrumbs = [],
  hideHomeCrumb = false,
  getHrefGenerator,
  getTextGenerator,
  getDefaultTextGenerator = defaultGetDefaultTextGenerator,
}: Props) => {
  const { t } = useI18n();
  const router = useRouter();

  const asPathNestedRoutes = generatePathParts(router.asPath).filter(path => !hideCrumbs.includes(path));
  const pathnameNestedRoutes = generatePathParts(router.pathname).filter(path => !hideCrumbs.includes(path));

  const crumbs = asPathNestedRoutes.map((path, idx): CrumbItem => {
    const param = pathnameNestedRoutes[idx].replace('[', '').replace(']', '');
    return {
      href: `/${asPathNestedRoutes.slice(0, idx + 1).join('/')}`,
      label: getDefaultTextGenerator(asPathNestedRoutes.slice(0, idx + 1)),
      hrefGenerator: getHrefGenerator?.(param, router.query),
      textGenerator: getTextGenerator?.(param, router.query),
    };
  });

  const breadcrumbs: CrumbItem[] = hideHomeCrumb ? crumbs : [homeCrumb, ...crumbs];

  return (
    <nav aria-label={t('breadcrumb.label')} className="mb-4 font-sans text-sm">
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-muted">
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            <Crumb
              label={t(crumb.label)}
              href={crumb.href}
              isLast={index === breadcrumbs.length - 1}
              hrefGenerator={crumb.hrefGenerator}
              textGenerator={crumb.textGenerator}
            />
            {index < breadcrumbs.length - 1 && <ChevronRight className="size-3.5" aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
