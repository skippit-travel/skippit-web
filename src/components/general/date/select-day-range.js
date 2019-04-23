import React, { PureComponent } from 'react';
import compareAsc from 'date-fns/compareAsc';
import DayPicker, { DateUtils} from 'react-day-picker';
import DateUtilsCustom from 'utils/date-utils';

import 'react-day-picker/lib/style.css';
import 'scss/general/date/select-day-range.scss';

const InitialState = {
	from: null,
	to: null,
	enteredTo: null, // Keep track of the last day for mouseEnter.
};

class SelectDayRange extends PureComponent {
	state = {
		availableDays: [],
		nonAvailableDays: [],
		...InitialState
	};

	componentDidMount() {
		const { availableDays } = this.props;
		const nonAvailableDays = DateUtilsCustom.getDates(availableDays[0], availableDays[availableDays.length - 1])
			.filter(d => !(availableDays.filter(a => DateUtilsCustom.equalDate(d, a)).length > 0));
		this.setState({ availableDays, nonAvailableDays });
	}

	containsNonAvailable = (from, to) => this.state.nonAvailableDays.filter(na => compareAsc(na, from) === 1 && compareAsc(na, to) === -1).length > 0;

	isSelectingFirstDay(from, to, day) {
		const isBeforeFirstDay = from && DateUtils.isDayBefore(day, from);
		const isRangeSelected = from && to;
		return !from || isBeforeFirstDay || isRangeSelected;
	}
	handleResetClick = () => this.setState(InitialState);
	handleDayClick = (day, modifiers = {}) => {
		if ( modifiers.disabled ) return;
		const { from, to } = this.state;
		if (from && to && day >= from && day <= to) {
			this.handleResetClick();
			return;
		}
		if (this.isSelectingFirstDay(from, to, day)) {
			this.setState({
				from: day,
				to: null,
				enteredTo: null,
			});
		} else {
			if ( this.containsNonAvailable(this.state.from, day) ) return;
			this.setState({
				to: day,
				enteredTo: day,
			}, () => this.props.onDayChange({from:this.state.from, to:this.state.to}));
		}
	};
	handleDayMouseEnter = day => {
		const { from, to } = this.state;
		if (!this.isSelectingFirstDay(from, to, day)) {
			this.setState({
				enteredTo: day,
			});
		}
	};

	render() {
		const { availableDays, nonAvailableDays, from, enteredTo } = this.state;
		const selectedDays = [from, { from, to: enteredTo }];
		const disabledDays = [{ before:availableDays[0], after:availableDays[availableDays.length - 1] }, ...nonAvailableDays];
		if ( availableDays.length === 0 ) return null;
		return (
			<DayPicker
				className="Range"
				firstDayOfWeek={6}
				numberOfMonths={2}
				modifiers={{ today:'', start: from, end: enteredTo }}
				month={availableDays[0]}
				fromMonth={availableDays[0]}
				toMonth={availableDays[availableDays.length - 1]}
				selectedDays={selectedDays}
				disabledDays={disabledDays}
				onDayClick={this.handleDayClick}
				onDayMouseEnter={this.handleDayMouseEnter}
			/>
		);
	}
}

export default SelectDayRange;