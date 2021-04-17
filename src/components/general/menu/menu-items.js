import PropTypes from 'prop-types';
import Link from 'components/general/link/Link';
import styled from 'styled-components';

const ItemSC = styled.li`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  &:not(:last-child) {
    margin-bottom: 15px;
    white-space: nowrap;
  }
  .menu-icon {
    margin-right: ${props => props.theme.space.xxsmall};
    font-size: inherit;
  }
`;
const ButtonSC = styled.button`
  display: flex;
  align-items: center;
  padding: 0;
  cursor: pointer;
`;
const LinkSC = styled(Link)`
  display: flex;
  align-items: center;
  padding: 0;
  cursor: pointer;
  text-decoration: none;
`;

//
// Button
//
const MenuItemButton = ({ icon: Icon, onClick, children, className }) => (
  <ItemSC className={className}>
    { Icon && <Icon className="menu-icon" /> }
    <ButtonSC
      type="button"
      onClick={onClick}
    >
      {children}
    </ButtonSC>
  </ItemSC>
);

MenuItemButton.propTypes = {
  icon: PropTypes.object,
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node,
  className: PropTypes.string,
};

MenuItemButton.defaultProps = {
  icon: undefined,
  children: null,
  className: '',
};

//
// NextLink
//
const MenuItemLink = ({ icon: Icon, href, children, className }) => (
  <ItemSC className={className}>
    { Icon && <Icon className="menu-icon" /> }
    <LinkSC href={href}>
      {children}
    </LinkSC>
  </ItemSC>
);

MenuItemLink.propTypes = {
  icon: PropTypes.object,
  href: PropTypes.string.isRequired,
  children: PropTypes.node,
  className: PropTypes.string,
};

MenuItemLink.defaultProps = {
  icon: undefined,
  children: null,
  className: '',
};

export { MenuItemButton, MenuItemLink };
