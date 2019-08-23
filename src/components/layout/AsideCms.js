import styled from 'styled-components';
import React from 'react';
import { Link } from 'react-router-dom';
import { mediaQueries } from 'utils';

const CmsAside = styled.aside`
	border-right:1px solid rgba(240,240,240,.2);
	${mediaQueries.desktop`padding:20px 0px;`}
	${mediaQueries.xldesktop`padding:20px 0px;`}
`;
const MenuItem = styled.li`
	padding:2px 0;
`;
const MenuLink = styled(Link)`
	display:block;
	${mediaQueries.desktop`padding:10px 15px;`}
	${mediaQueries.xldesktop`padding:10px 25px;`}
	:hover {
		background: #f9f9f9;
	}
`;

const AsideCms = ({className}) => (
	<CmsAside className={className}>
		<ul>
			<MenuItem><MenuLink to="/cms/areas">Areas</MenuLink></MenuItem>
			<MenuItem><MenuLink to="/cms/area-groups">Area Groups</MenuLink></MenuItem>
			<MenuItem><MenuLink to="/cms/users">Users</MenuLink></MenuItem>
			<MenuItem><MenuLink to="/cms/accounts">Accounts</MenuLink></MenuItem>
		</ul>
	</CmsAside>
);

export default AsideCms;