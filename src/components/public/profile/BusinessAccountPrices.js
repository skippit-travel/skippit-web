import React, { useState, useEffect } from 'react';
import qs from 'query-string';
import format from 'date-fns/format';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import SelectDayRange from 'components/general/date/SelectDayRange';

const BusinessAccountPrices = ({ id, requireApproval, onBook, history }) => {
	const params = qs.parse(history.location.search);
	const [config, setConfig] = useState({});
	const [from, setFrom] = useState(params.from ? new Date(params.from) : undefined);
	const [to, setTo] = useState(params.to ? new Date(params.to) : undefined);
	const [offer, setOffer] = useState('loading');

	useEffect(() => {
		ajaxService.get(Backend.AVAILABILITIES, {accountId:id})
			.then(res => setConfig({
					min: res.minDays,
					max: res.maxDays,
					availabilities: res.availabilities
						.flatMap(a => a.items.map(i => new Date(i.date)))
						.sort((a, b) => new Date(a) - new Date(b))
				})
			);
	}, [id]);

	useEffect(() => {
		if ( from && to ) {
			console.log(from, to)
			const fromFormatted = format(from, "yyyy-MM-dd", {awareOfUnicodeTokens:true});
			const toFormatted = format(to, "yyyy-MM-dd", {awareOfUnicodeTokens:true});
			const search = qs.stringify({from:fromFormatted, to:toFormatted});
			history.push({search});
			ajaxService.get(Backend.CHECK_AVAILABILITY, {path:id, from:fromFormatted, to:toFormatted})
				.then(res => setOffer(res.offer));
		}
		else {
			setOffer(undefined);
		}
	}, [id, from, to, history]);

	return (
		<>
			{
				!offer &&
				<span>Add dates for prices</span>
			}
			{
				offer && offer.eurocents === 0 &&
				<span>Nothing available</span>
			}
			{
				offer && offer.eurocents !== 0 &&
				<span>{offer.eurocents}&euro;</span>
			}
			{
				config.availabilities && config.availabilities.length > 0 &&
				<SelectDayRange
					min={config.min}
					max={config.max}
					availableDays={config.availabilities}
					initialValues={{from,to}}
					onDayChange={period => {
						setFrom(period.from);
						setTo(period.to);
					}}/>
			}
			{
				!requireApproval &&
				<Button type="button" onClick={onBook}>Book</Button>
			}
			{
				requireApproval &&
				<Button type="button" onClick={onBook}>Request to Book</Button>
			}
		</>
	);
};

export default BusinessAccountPrices;