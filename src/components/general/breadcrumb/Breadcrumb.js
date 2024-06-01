import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Crumb from 'components/general/breadcrumb/Crumb';
import { DefaultHomeCrumb } from 'utils/breadcrumb-utils';
import styles from 'components/general/breadcrumb/Breadcrumb.module.css';

const _defaultGetTextGenerator = (param, query) => null;
const _defaultGetDefaultTextGenerator = paths => `crumb.${paths.join('.')}`;

// Pulled out the path part breakdown because it's
// going to be used by both `asPath` and `pathname`
const generatePathParts = pathStr => {
	return pathStr
		.split("?")[0]
		.split("/")
		.filter(v => v.length > 0);
}

const Breadcrumb = ({
  homeCrumb = DefaultHomeCrumb,
  hideHomeCrumb = false,
	getTextGenerator = _defaultGetTextGenerator,
	getDefaultTextGenerator = _defaultGetDefaultTextGenerator
}) => {
  const { t } = useI18n();
	const router = useRouter();

	const breadcrumbs = useMemo(() => {
		const asPathNestedRoutes = generatePathParts(router.asPath);
		const pathnameNestedRoutes = generatePathParts(router.pathname);

		const crumbs = asPathNestedRoutes.map((path, idx) => {
			// Pull out and convert "[id]" into "id"
			const param = pathnameNestedRoutes[idx].replace("[", "").replace("]", "");
			return {
				href: `/${asPathNestedRoutes.slice(0, idx + 1).join("/")}`,
				label: getDefaultTextGenerator(asPathNestedRoutes.slice(0, idx + 1)),
				textGenerator: getTextGenerator(param, router.query),
			};
		});

		return hideHomeCrumb
      ? crumbs
      : [homeCrumb, ...crumbs];
	}, [hideHomeCrumb, homeCrumb, router.asPath, router.pathname, router.query, getTextGenerator, getDefaultTextGenerator]);

	return (
		<Breadcrumbs aria-label="breadcrumb" className={styles.breadcrumb}>
			{breadcrumbs.map((crumb, index) => (
				<Crumb
					key={crumb.label}
					label={t(crumb.label)}
					href={crumb.href}
          isLast={index === breadcrumbs.length - 1}
					textGenerator={crumb.textGenerator}
				/>
			))}
		</Breadcrumbs>
	);
}

Breadcrumb.propTypes = {
  homeCrumb: PropTypes.object,
  hideHomeCrumb: PropTypes.bool,
	getTextGenerator: PropTypes.func,
	getDefaultTextGenerator: PropTypes.func,
};

export default Breadcrumb;
