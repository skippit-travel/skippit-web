import React, { Component, Suspense } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/layout/header';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import Settings from 'components/public/account/settings';
import BusinessAccountPage from 'components/public/profile/business-account-page';
import SearchBusinessAccounts from 'components/public/search/search-business-accounts';
import BookBusinessAccountPage from 'components/public/book/book-business-account-page';

import 'scss/layout/layout-default.scss';

const BusinessAccountFormRouter = React.lazy(() => import('components/business/account/form/BusinessAccountFormRouter'));
const CompleteProfile = React.lazy(() => import('components/business/account/form/complete-profile'));
const EditProfile = React.lazy(() => import('components/business/account/form/edit-profile'));
const Bookings = React.lazy(() => import('components/business/bookings/bookings'));
const AvailabilityForm = React.lazy(() => import('components/business/availability/AvailabilityForm'));

const LayoutDefault = props => (
	<>
		<Header {...props} />
		<main>
			<Suspense fallback={null}>
				<Switch>
					<Route path="/auth" component={AuthRouter} />
					<Route path="/settings" component={Settings} />

					{/* Business account related */}
					<Route path="/profile" component={BusinessAccountFormRouter} />
					<Route path="/complete-profile" component={CompleteProfile} />
					<Route path="/edit-profile" component={EditProfile} />
					<Route path="/bookings" component={Bookings} />
					<Route path="/availabilities" component={AvailabilityForm} />

					{/* Public pages */}
					<Route path="/a/:id/book" component={BookBusinessAccountPage} />
					<Route path="/a/:id" component={BusinessAccountPage} />
					<Route path="/search" component={SearchBusinessAccounts} />
					<Route exact path="/" component={Home} />
				</Switch>
			</Suspense>
		</main>
	</>
);

export default LayoutDefault;