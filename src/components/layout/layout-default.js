import 'scss/layout/layout-default.scss';
import React, { Component, Fragment } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/layout/header';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import Settings from 'components/public/account/settings';
import BusinessAccountFormRouter from 'components/business/account/form/business-account-form-router'
import CompleteProfile from 'components/business/account/form/complete-profile';
import EditProfile from 'components/business/account/form/edit-profile';
import BusinessAccountPage from 'components/public/profile/business-account-page';
import Bookings from 'components/business/bookings/bookings';
import AvailabilityForm from 'components/business/availability/availability-form';
import SearchBusinessAccounts from 'components/public/search/search-business-accounts';
import BookBusinessAccountPage from 'components/public/book/book-business-account-page';

class LayoutDefault extends Component {
	render() {
		return <Fragment>
			<Header {...this.props} />
			<main>
				<Switch>
					<Route path="/auth" component={AuthRouter} />
					<Route path="/settings" component={Settings} />
					<Route path="/profile" component={BusinessAccountFormRouter} />
					<Route path="/complete-profile" component={CompleteProfile} />
					<Route path="/edit-profile" component={EditProfile} />
					<Route path="/bookings" component={Bookings} />
					<Route path="/availabilities" component={AvailabilityForm} />
					<Route path="/a/:id/book" component={BookBusinessAccountPage} />
					<Route path="/a/:id" component={BusinessAccountPage} />
					<Route path="/search" component={SearchBusinessAccounts} />
					<Route exact path="/" component={Home} />
				</Switch>
			</main>
		</Fragment>
	}
}

export default LayoutDefault;