import React, { PureComponent } from 'react';
import { loadingService } from './loading-service';

import "scss/general/loading.scss";

class Loading extends PureComponent {

	state = {
		isLoading: false,
		renderLoading: false
	};

	constructor(props) {
		super(props);
		loadingService.register(this);
	}

	componentWillUnmount() {
		loadingService.unregister();
	}

	componentDidUpdate() {
		if ( !this.state.isLoading ) {
			this.setState({renderLoading: false});
		}
		if(this.state.isLoading) {
			setTimeout(function () {
				this.setState({renderLoading: true});
			}.bind(this), 200)
		}
	}

	set show(show) {
		this.setState({isLoading:show});
	}

	render() {
		if ( !this.state.isLoading || !this.state.renderLoading ) return null;
		return (
			<div className="loading">
				<div className="loading__ellipsis">
					<div/><div/><div/><div/>
				</div>
			</div>
		);
	}
}

export default Loading;