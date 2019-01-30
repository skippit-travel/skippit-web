import React, { PureComponent } from 'react';
import { FastField } from 'formik';
import { NumberField } from 'components/fields';
import SelectDay from 'components/general/date/select-day';

class Availability extends PureComponent {
	render() {
		const { name, items, setItems, remove } = this.props;
		return (
			<div className="availability--item">
				<div className="availability--item__col">
					<FastField name={`${name}.price`} label="Price" component={NumberField} />
				</div>
				<div className="availabilities--item__col">
					{
						<SelectDay
							value={items}
							onDayChange={setItems} />
					}
				</div>
				<div className="availabilities--item__col">
					<button type="button" onClick={remove}>
						<svg className="availability__remove" viewBox="0 0 40 40">
							<path d="M 10,10 L 30,30 M 30,10 L 10,30"></path>
						</svg>
					</button>
				</div>
			</div>
		);
	}
}

export default Availability;