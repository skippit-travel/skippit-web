import React from 'react';
import PropTypes from 'prop-types';
import { mediaQueries } from 'utils';
import Link from 'next/link';
import StyledLink from 'components/general/link/StyledLink';
import styled from 'styled-components';

const AsideCmsSC = styled.aside`
  border-right:1px solid rgba(240,240,240,.2);
  ${mediaQueries.desktop`padding:20px 0px;`}
  ${mediaQueries.xldesktop`padding:20px 0px;`}
`;
const MenuItemSC = styled.li`
  padding:2px 0;
`;
const MenuLinkSC = styled(StyledLink)`
  display:block;
  ${mediaQueries.desktop`padding:10px 15px;`}
  ${mediaQueries.xldesktop`padding:10px 25px;`}
  :hover {
    background: #f9f9f9;
  }
`;

const AsideCms = ({ className }) => (
  <AsideCmsSC className={className}>
    <ul>
      <MenuItemSC><MenuLinkSC href="/cms/areas">Areas</MenuLinkSC></MenuItemSC>
      <MenuItemSC><MenuLinkSC href="/cms/area-groups">Area Groups</MenuLinkSC></MenuItemSC>
      <MenuItemSC><MenuLinkSC href="/cms/users">Users</MenuLinkSC></MenuItemSC>
    </ul>
  </AsideCmsSC>
);

AsideCms.propTypes = {
  className: PropTypes.string,
};
AsideCms.defaultProps = {
  className: '',
};

export default AsideCms;
