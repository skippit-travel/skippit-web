import React, { useState, useEffect } from 'react';
import { ajaxService, Backend } from 'actions';

import "scss/business/bookings/bookings.scss";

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
			<ul className="orders">
				{
					orders.map(o => (
						<li key={o.id} className="orders__item">
							<div className="orders__item__col">
								<label className="orders__item__label">Order</label>
								<span className="orders__item__text">{o.id}</span>
							</div>
							<div className="orders__item__col">
								<label className="orders__item__label">User</label>
								<span className="orders__item__text">{`${o.user.firstName} ${o.user.lastName}`}</span>
							</div>
							<div className="orders__item__col">
								<label className="orders__item__label">From</label>
								<span className="orders__item__text">{o.from}</span>
							</div>
							<div className="orders__item__col">
								<label className="orders__item__label">To</label>
								<span className="orders__item__text">{o.to}</span>
							</div>
						</li>
					))
				}
			</ul>
		</>
	);
};

export default React.memo(Bookings);