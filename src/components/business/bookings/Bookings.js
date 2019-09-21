import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import format from 'date-fns/format';
import cloneDeep from 'lodash/cloneDeep';
import { ajaxService, Backend } from 'actions';
import { withAuth } from 'hoc';
import { CommonsUtils } from 'utils';
import { BookStatus } from 'utils/vars';
import BookingMenu from 'components/business/bookings/BookingMenu';
import {Book} from "@material-ui/icons";

const Books = styled.ul`
	width:100%;
`;
const BookItem = styled.li`
	display:grid;
	grid-template-columns: .6fr 2fr 1.5fr 1.5fr 2fr 2.5fr 0.5fr;
	padding:10px 15px;
	justify-content:space-between;
	&:not(:last-child) {
		border-bottom:1px solid #ebebeb;
	}
	&:hover {
		background:#f9f9f9;
	}
`;
const Column = styled.div`
	display:flex;
	flex-direction:column;
	&:nth-last-child(2) {
		justify-self:end;
	};
`;
const Label = styled.label`
	font-style:italic;
	font-size:10px;
`;
const BookingMenuColumn = styled.div`
	align-self:center;
	justify-self:flex-end;
`;

const Bookings = () => {
	const [bookings, setBookings] = useState([]);
	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.BOOKINGS);
			setBookings(res);
		}
		getData();
	}, []);

	const onAccept = useCallback(id => () => {
		ajaxService.post(Backend.BRAINTREE_CHECKOUT_SETTLE, null, { params:{order:id} })
			.then(res => {
				// TODO: Properly handle errors in payment settlement
				setBookings(state => {
					const bookings = cloneDeep(state);
					return bookings.map(book => book.id === id
						? { ...book, bookStatus:BookStatus.PAYMENT_CONFIRMED }
						: book
					);
				});
			})
	}, []);

	return (
		<>
			<h1>Bookings</h1>
			<Books>
				{
					bookings.map(o => (
						<BookItem key={o.id}>
							<Column>
								<Label>Order</Label>
								<span>{o.id}</span>
							</Column>
							<Column>
								<Label>User</Label>
								<span>{`${o.user.firstName} ${o.user.lastName}`}</span>
							</Column>
							<Column>
								<Label>From</Label>
								<span>{o.from}</span>
							</Column>
							<Column>
								<Label>To</Label>
								<span>{o.to}</span>
							</Column>
							<Column>
								<Label>Status</Label>
								<span>{o.bookStatus}</span>
							</Column>
							<Column>
								<Label>Created</Label>
								<span>{format(new Date(o.insertedAt), 'MMM dd, yyyy H:mm:ss a')}</span>
							</Column>
							<BookingMenuColumn>
								<BookingMenu
									onAccept={o.bookStatus === BookStatus.PAYMENT_PENDING && onAccept(o.id)}
								/>
							</BookingMenuColumn>
						</BookItem>
					))
				}
			</Books>
		</>
	);
};

export default withAuth([CommonsUtils.Roles.BUSINESS])(Bookings);