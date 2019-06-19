import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import { AuthUtils } from 'utils';

function withAuth(roles) {
	return (AuthComponent) => {
		return props => {
			useEffect(() => {
				const { history } = props;
				if ( !AuthUtils.isLoggedIn() ) {
					AuthUtils.logout();
					history.push({
						pathname:'/auth/login',
						search:history.location.search,
						state:{
							from:history.location.pathname
						}
					});
				}
				else {
					if ( !AuthUtils.checkRoles(roles) ) {
						history.push({pathname:'/'});
					}
				}
			}, [props]);
			if ( !AuthUtils.isLoggedIn() ) return null;
			if ( !AuthUtils.checkRoles(roles) ) return null;
			return <AuthComponent {...props} />
		}
	}
}

withAuth.propTypes = {
	roles: PropTypes.array.isRequired,
	history: PropTypes.object.isRequired
};

export default withAuth;