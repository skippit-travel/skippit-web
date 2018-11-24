import 'scss/defaults.scss';
import 'scss/layout/layout.scss';
import React, { Component } from 'react';
import { Switch, Route } from 'react-router-dom';
import LayoutDefault from 'components/layout/layout-default';
import LayoutCms from 'components/layout/layout-cms';

class App extends Component {
	render() {
		return (
			<div className="App">
				<Switch>
					<Route path="/cms" component={LayoutCms}/>
					<Route path="/" component={LayoutDefault}/>
				</Switch>
			</div>
		);
	}
}

export default App;
