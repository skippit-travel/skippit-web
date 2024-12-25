import { ReactNode } from 'react';
import { LinkProps } from 'next/link';
import { useRouter } from 'next/router';
import Link from 'components/general/link/Link';

export interface NavLinkProps extends LinkProps {
  className?: string;
  activeClassName?: string;
  children: ReactNode;
}

const NavLink = ({ className = '', activeClassName, children, ...props }: NavLinkProps) => {
  const { asPath } = useRouter();
  const classNameLocal = asPath === props.href || asPath === props.as ? `${className} ${activeClassName}` : className;

  return (
    <Link className={classNameLocal} {...props}>
      {children}
    </Link>
  );
};

export default NavLink;
