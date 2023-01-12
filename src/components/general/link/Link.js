import PropTypes from 'prop-types';
import NextLink from 'next/link';

const Link = ({ className, children, ...props }) => (
  <NextLink passHref {...props} className={className}>
    {children}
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
