import React, { useState, useEffect } from 'react';
import { ajaxService, Backend } from 'actions';

const Bookings = () => {
	const [orders, setOrders] = useState([]);
	useEffect(() => {
		async function getData() {
			const res = await ajaxService.get(Backend.ORDERS);
			setOrders(res);
		}
		getData();
	}, []);
	return (
		<>
			<h1>Orders</h1>
			<ul>
				<li><span>Order</span><span>User</span><span>From</span><span>To</span></li>
				{
					orders.map(o => (
						<li><span>{o.id}</span><span>{o.user.id}</span><span>{o.from}</span><span>{o.to}</span></li>
					))
				}
			</ul>
		</>
	);
};

export default React.memo(Bookings);