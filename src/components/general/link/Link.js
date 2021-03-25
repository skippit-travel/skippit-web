import PropTypes from 'prop-types';
import NextLink from 'next/link';

const Link = ({ className, children, ...props }) => (
  <NextLink passHref {...props}>
    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
    <a className={className}>{children}</a>
  </NextLink>
);

Link.propTypes = {
  href: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.element, PropTypes.string]).isRequired,
};
Link.defaultProps = {
  className: '',
};

export default Link;
