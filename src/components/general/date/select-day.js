import 'react-day-picker/lib/style.css';
import React, { PureComponent } from 'react';
import DayPicker from 'react-day-picker';

import DateUtils from 'utils/date-utils';

class SelectDay extends PureComponent {

	onDayClick = () => (day, modifiers = {}) => {
		if ( modifiers.disabled ) return;
		const values = [...this.props.value];
		if ( modifiers.selected ) {
			const selectedIndex = values.findIndex(val => DateUtils.equalDate(val, day));
			values.splice(selectedIndex, 1);
		} else {
			values.push(day);
		}
		this.props.onDayChange(values);
	};

	render() {
		return (
			<DayPicker
				modifiers={{today:''}}
				selectedDays={this.props.value}
				disabledDays={[
					{
						before: new Date(),
					},
				]}
				onDayClick={this.onDayClick()}/>
		);
	}
}

export default SelectDay;