import styled from 'styled-components';
import React, { useState, useEffect } from 'react';
import format from 'date-fns/format'
import { ajaxService, Backend } from 'actions';
import { withAuth } from 'hoc';
import { CommonsUtils } from 'utils';

const Orders = styled.ul`
	width:100%;
`;
const OrderItem = styled.li`
	display:grid;
	grid-template-columns: 1fr 3fr 2fr 2fr 2fr;
	padding:10px 15px;
	justify-content:space-between;
	&:not(:last-child) {
		border-bottom:1px solid #ebebeb;
	}
	&:hover {
		background:#f9f9f9;
		cursor:pointer;
	}
`;
const Column = styled.div`
	display:flex;
	flex-direction:column;
	&:last-child {
		justify-self:end;
	};
`;
const Label = styled.label`
	font-style:italic;
	font-size:10px;
	cursor:pointer;
`;

const Bookings = () => {
	const [orders, setOrders] = useState([]);
	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.BOOKINGS);
			setOrders(res);
		}
		getData();
	}, []);
	return (
		<>
			<h1>Orders</h1>
			<Orders>
				{
					orders.map(o => (
						<OrderItem key={o.id}>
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
								<Label>Created</Label>
								<span>{format(new Date(o.insertedAt), 'MMM dd, yyyy H:mm:ss a')}</span>
							</Column>
						</OrderItem>
					))
				}
			</Orders>
		</>
	);
};

export default withAuth([CommonsUtils.Roles.BUSINESS])(Bookings);