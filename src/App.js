import 'scss/defaults.scss';
import 'scss/layout/layout.scss';
import React, { Component } from 'react';
import { Switch, Route } from 'react-router-dom';
import LayoutCms from 'components/layout/layout-cms';
import LayoutDefault from 'components/layout/layout-default';
import BusinessAccountForm from 'components/business/business-account-form';
import CompleteProfile from 'components/business/complete-profile';
import EditProfile from 'components/business/edit-profile';

class App extends Component {
	render() {
		return (
			<div className="App">
				<Switch>
					<Route path="/complete-profile" component={CompleteProfile} />
					<Route path="/edit-profile" component={EditProfile} />
					<Route path="/account" component={BusinessAccountForm} />
					<Route path="/cms" component={LayoutCms}/>
					<Route path="/" component={LayoutDefault}/>
				</Switch>
			</div>
		);
	}
}

export default App;
