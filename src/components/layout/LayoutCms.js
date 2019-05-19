import React from 'react';
import { Link } from 'react-router-dom';
import Header from 'components/layout/Header';

import 'scss/layout/layout-cms.scss';

const LayoutCms = props => {
	return (
		<div className="layout-cms">
			<Header {...props} />
			<aside>
				<ul>
					<li><Link to="/users">Users</Link></li>
					<li><Link to="/accounts">Accounts</Link></li>
				</ul>
			</aside>
			<main>
				<h1>CMS</h1>
			</main>
		</div>
	);
};

export default LayoutCms;