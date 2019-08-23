import styled from 'styled-components';
import React from 'react';
import { Switch, Route } from 'react-router-dom';
import Header from 'components/layout/Header';
import AsideCms from 'components/layout/AsideCms';
import AreasTable from 'components/cms/AreasTable';
import AreaGroupsTable from 'components/cms/AreaGroupsTable';
import UsersTable from 'components/cms/UsersTable';

const CmsLayout = styled.div`
	height: 100vh;
	display: grid;
	grid-template-columns: 250px 1fr 250px;
	grid-template-rows: 50px 1fr;
`;
const CmsHeader = styled(Header)`
	grid-row:1;
	grid-column:1/4;
`;
const CmsAside = styled(AsideCms)`
	grid-row:2;
	grid-column:1;
`;
const CmsMain = styled.main`
	grid-row:2;
	grid-column:2/4;
	padding:20px 40px;
	overflow-y:auto;
`;

const LayoutCms = props => {
	return (
		<CmsLayout>
			<CmsHeader {...props} />
			<CmsAside />
			<CmsMain>
				<Switch>
					<Route path={`${props.match.path}/areas`} component={AreasTable} />
					<Route path={`${props.match.path}/area-groups`} component={AreaGroupsTable} />
					<Route path={`${props.match.path}/users`} component={UsersTable} />
				</Switch>
			</CmsMain>
		</CmsLayout>
	);
};

export default LayoutCms;