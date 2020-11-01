import PropTypes from 'prop-types';
import Link from 'next/link';

const StyledLink = ({ as, href, className, children }) => (
  <Link href={href} as={as} passHref>
    <a className={className}>{children}</a>
  </Link>
);

StyledLink.propTypes = {
  as: PropTypes.object,
  href: PropTypes.string.isRequired,
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.string]).isRequired,
};
StyledLink.defaultProps = {
  as: {},
  className: '',
};

export default StyledLink;
