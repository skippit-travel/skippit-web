import { useMemo } from 'react';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { useRouter } from 'next/router';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Crumb from 'components/general/breadcrumb/Crumb';
import { DefaultHomeCrumb } from 'utils/breadcrumb-utils';
import styles from 'components/general/breadcrumb/Breadcrumb.module.css';

const _defaultGetHrefGenerator = (param, paths) => null;
const _defaultGetTextGenerator = (param, query) => null;
const _defaultGetDefaultTextGenerator = paths => `crumb.${paths.join('.')}`;

// Pulled out the path part breakdown because it's
// going to be used by both `asPath` and `pathname`
const generatePathParts = pathStr => {
  return pathStr
    .split('?')[0]
    .split('/')
    .filter(v => v.length > 0);
};

const Breadcrumb = ({
  homeCrumb = DefaultHomeCrumb,
  hideCrumbs = [],
  hideHomeCrumb = false,
  getHrefGenerator = _defaultGetHrefGenerator,
  getTextGenerator = _defaultGetTextGenerator,
  getDefaultTextGenerator = _defaultGetDefaultTextGenerator,
}) => {
  const { t } = useI18n();
  const router = useRouter();

  const breadcrumbs = useMemo(() => {
    const asPathNestedRoutes = generatePathParts(router.asPath).filter(path => !hideCrumbs.includes(path));
    const pathnameNestedRoutes = generatePathParts(router.pathname).filter(path => !hideCrumbs.includes(path));

    const crumbs = asPathNestedRoutes.map((path, idx) => {
      // Pull out and convert "[id]" into "id"
      const param = pathnameNestedRoutes[idx].replace('[', '').replace(']', '');
      return {
        href: `/${asPathNestedRoutes.slice(0, idx + 1).join('/')}`,
        label: getDefaultTextGenerator(asPathNestedRoutes.slice(0, idx + 1)),
        hrefGenerator: getHrefGenerator(param, router.query),
        textGenerator: getTextGenerator(param, router.query),
      };
    });

    return hideHomeCrumb ? crumbs : [homeCrumb, ...crumbs];
  }, [
    homeCrumb,
    hideCrumbs,
    hideHomeCrumb,
    router.asPath,
    router.pathname,
    router.query,
    getHrefGenerator,
    getTextGenerator,
    getDefaultTextGenerator,
  ]);

  return (
    <Breadcrumbs aria-label="breadcrumb" className={styles.breadcrumb}>
      {breadcrumbs.map((crumb, index) => (
        <Crumb
          key={crumb.label}
          label={t(crumb.label)}
          href={crumb.href}
          isLast={index === breadcrumbs.length - 1}
          hrefGenerator={crumb.hrefGenerator}
          textGenerator={crumb.textGenerator}
        />
      ))}
    </Breadcrumbs>
  );
};

Breadcrumb.propTypes = {
  homeCrumb: PropTypes.object,
  hideCrumbs: PropTypes.array,
  hideHomeCrumb: PropTypes.bool,
  getHrefGenerator: PropTypes.func,
  getTextGenerator: PropTypes.func,
  getDefaultTextGenerator: PropTypes.func,
};

export default Breadcrumb;
