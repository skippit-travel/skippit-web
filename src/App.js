import React, { Component } from 'react';
import { Switch, Route, Link } from 'react-router-dom';
import './App.css';
import RegisterForm from './components/auth/register-form';

class App extends Component {
	render() {
		return (
			<div className="App">
				<header>
					<Link to="/register">Register</Link>
				</header>
				<Switch>
					<Route path="/register" component={RegisterForm} />
				</Switch>
			</div>
		);
	}
}

export default App;
