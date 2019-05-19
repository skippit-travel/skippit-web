import styled from 'styled-components';
import React, { Suspense } from 'react';
import { Route, Switch } from 'react-router-dom';
import { mediaQueries } from 'utils';
import Header from 'components/layout/Header';
import Footer from 'components/layout/Footer';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import Settings from 'components/public/account/settings';
import BusinessAccountPage from 'components/public/profile/BusinessAccountPage';
import SearchBusinessAccounts from 'components/public/search/SearchBusinessAccounts';
import BookBusinessAccountPage from 'components/public/book/BookBusinessAccountPage';

const BusinessAccountFormRouter = React.lazy(() => import('components/business/account/form/BusinessAccountFormRouter'));
const Bookings = React.lazy(() => import('components/business/bookings/Bookings'));
const AvailabilityForm = React.lazy(() => import('components/business/availability/AvailabilityForm'));

const DefaultLayout = styled.div`
`;
const DefaultHeader = styled(Header)`
`;
const DefaultMain = styled.main`
	width: 100%;
	padding: 10px 15px;
	box-sizing: border-box;
	${mediaQueries.desktop`
		width: 992px;
		margin: 0 auto;
	`}
`;

const LayoutDefault = props => (
	<DefaultLayout>
		<DefaultHeader {...props} />
		<DefaultMain>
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
		</DefaultMain>
        <Footer/>
	</DefaultLayout>
);

export default LayoutDefault;