import PropTypes from 'prop-types';
import styled from 'styled-components';
import React from 'react';
import { FastField } from 'formik';
import { NumberField } from 'components/fields';
import { Button } from 'components/general/button';
import { RemoveIcon } from 'components/general/icon';
import SelectDay from 'components/general/date/select-day';

const AvailabilityItem = styled.div`
	display:flex;
	justify-content:space-between;
`;

const Availability = ({ name, items, setItems, remove }) => {
	return (
		<AvailabilityItem>
			<div>
				<FastField name={`${name}.eurocents`} label="Price" component={NumberField} type="currency" />
			</div>
			<div>
				{
					<SelectDay
						value={items}
						onDayChange={setItems} />
				}
			</div>
			<div>
				<Button type="button" onClick={remove}>
					<RemoveIcon viewBox="0 0 40 40">
						<path d="M 10,10 L 30,30 M 30,10 L 10,30"></path>
					</RemoveIcon>
				</Button>
			</div>
		</AvailabilityItem>
	);
};

Availability.propTypes = {
	name: PropTypes.string.isRequired,
	items: PropTypes.array.isRequired,
	setItems: PropTypes.func.isRequired,
	remove: PropTypes.func.isRequired
};

export default Availability;