import React, { Suspense } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/layout/Header';
import Footer from 'components/layout/Footer';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import Settings from 'components/public/account/settings';
import BusinessAccountPage from 'components/public/profile/business-account-page';
import SearchBusinessAccounts from 'components/public/search/SearchBusinessAccounts';
import BookBusinessAccountPage from 'components/public/book/BookBusinessAccountPage';

import 'scss/layout/layout-default.scss';

const BusinessAccountFormRouter = React.lazy(() => import('components/business/account/form/BusinessAccountFormRouter'));
const Bookings = React.lazy(() => import('components/business/bookings/Bookings'));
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
        <Footer/>
	</>
);

export default LayoutDefault;