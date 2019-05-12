import 'scss/layout/layout-default.scss';
import React, { Component, Fragment } from 'react';
import Header from 'components/layout/Header';

class LayoutCms extends Component {
	render() {
		return <Fragment>
			<Header {...this.props} />
			<main>
				<h1>CMS</h1>
			</main>
		</Fragment>
	}
}

export default LayoutCms;