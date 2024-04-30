import PropTypes from 'prop-types';
import NextLink from 'next/link';

const Link = ({ className = '', children, ...props }) => (
  <NextLink passHref {...props} className={className}>
    {children}
  </NextLink>
);

Link.propTypes = {
  href: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
  as: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  replace: PropTypes.bool,
  scroll: PropTypes.bool,
  shallow: PropTypes.bool,
  passHref: PropTypes.bool,
  prefetch: PropTypes.bool,
  locale: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  legacyBehavior: PropTypes.bool,
  onMouseEnter: PropTypes.func,
  onTouchStart: PropTypes.func,
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.element, PropTypes.string]).isRequired,
};

export default Link;
