import React, { PureComponent } from 'react';
import { Link } from 'react-router-dom';

export default class BusinessAccountThumbnail extends PureComponent {
	render() {
		const { id, firstName, lastName, types } = this.props.account;
		return (
			<Link to={`/a/${id}`}>
				<img alt="profile" src="" />
				<div>
					{
						firstName && lastName &&
						<label>{firstName}&nbsp;{lastName}</label>
					}
					{
						types.map(t => <span key={t}>{t}</span>)
					}
				</div>
			</Link>
		);
	}
}