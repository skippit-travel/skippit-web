import React, { PureComponent } from 'react';
import DayPicker from 'react-day-picker';
import { DateUtils } from 'utils';
import 'react-day-picker/dist/style.css';

class SelectDay extends PureComponent {

	onDayClick = () => (day, modifiers = {}) => {
		if ( modifiers.disabled ) return;
		const values = (this.props.value && [...this.props.value]) || [];
		if ( modifiers.selected ) {
			const selectedIndex = values.findIndex(val => DateUtils.equalDate(val.date, day));
			values.splice(selectedIndex, 1);
		} else {
			values.push({date: day});
		}
		this.props.onDayChange(values);
	};


	render() {
		let month = DateUtils.now();
		if ( this.props.value && this.props.value.length > 0 ) {
			const firstDay = new Date(this.props.value[0].date);
			if ( firstDay > month ) {
				month = firstDay;
			}
		}


		return (
			<DayPicker
				firstDayOfWeek={6}
				modifiers={{today:''}}
				month={month}
				selectedDays={(this.props.value && this.props.value.map(v => new Date(v.date))) || []}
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