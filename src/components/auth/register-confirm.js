import 'scss/auth/register-confirm.scss';
import React, { Fragment, PureComponent } from 'react';
import { connect } from 'react-redux';
import { registerConfirm } from 'actions/auth';

class RegisterConfirm extends PureComponent {

	state = {};

	componentDidMount() {
		this.props.registerConfirm(
			this.props.match.params.token,
			path => this.props.history.push(path),
			() => this.setState({hasErrors: true}));
	}

	render() {
		return (
			<Fragment>
				{
					this.state.hasErrors &&
					<div className="register-confirm"><span>An error has been occured when trying to verify your account.</span></div>
				}
			</Fragment>
		)
	}
}

export default connect(null, { registerConfirm })(RegisterConfirm);