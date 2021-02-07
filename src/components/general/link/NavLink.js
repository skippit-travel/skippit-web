import PropTypes from 'prop-types';
import { useRouter } from 'next/router';
import Link from 'components/general/link/Link';

const NavLink = ({ className, activeClassName, children, ...props }) => {
  const { asPath } = useRouter();
  // eslint-disable-next-line react/destructuring-assignment,react/prop-types
  const classNameLocal = asPath === props.href || asPath === props.as
    ? `${className} ${activeClassName}`
    : className;

  return (
    <Link className={classNameLocal} {...props}>
      {children}
    </Link>
  );
};

NavLink.propTypes = {
  className: PropTypes.string,
  activeClassName: PropTypes.string.isRequired,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.element, PropTypes.string]).isRequired,
};
NavLink.defaultProps = {
  className: '',
};

export default NavLink;
