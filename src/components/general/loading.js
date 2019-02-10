import React, { PureComponent } from 'react';
import { connect } from 'react-redux';

import "scss/general/loading.scss";

class Loading extends PureComponent {

	state={renderLoading: false};

	static getDerivedStateFromProps(nextProps){
		if ( !nextProps.isLoading ) {
			return {renderLoading: false};
		}
		return null;
	}

	componentDidUpdate() {
		if(this.props.isLoading) {
			setTimeout(function () {
				this.setState({renderLoading: true});
			}.bind(this), 200)
		}
	}

	render() {
		if ( !this.props.isLoading || !this.state.renderLoading ) return null;
		return (
			<div className="loading">
				<div className="loading__ellipsis">
					<div/><div/><div/><div/>
				</div>
			</div>
		);
	}
}

function mapStateToProps({ isLoading }) {
	return { isLoading };
}

export default connect(mapStateToProps)(Loading)