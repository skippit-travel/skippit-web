import React, { PureComponent } from 'react';
import compareAsc from 'date-fns/compareAsc';
import DayPicker, { DateUtils } from 'react-day-picker';
import { DateUtils as DateUtilsCustom } from 'utils';

import 'react-day-picker/lib/style.css';
import 'scss/general/date/select-day-range.scss';

const InitialState = {
	from: null,
	to: null,
	enteredTo: null, // Keep track of the last day for mouseEnter.
};

function isSelectingFirstDay(from, to, day) {
	const isBeforeFirstDay = from && DateUtils.isDayBefore(day, from);
	const isRangeSelected = from && to;
	return !from || isBeforeFirstDay || isRangeSelected;
}

function containsNonAvailable(nonAvailableDays, from, to) {
	return nonAvailableDays
		.filter(na => compareAsc(na, from) === 1)
		.filter(na => compareAsc(na, to) === -1)
		.length > 0;
}

function validateMaxMin(day, from, min, max) {
	return !(
		day < DateUtilsCustom.addDays(from, min - 1) ||	// day clicked should be greater or equal to "from + (min - 1)"
		day > DateUtilsCustom.addDays(from, max -1)		// day clicked should be less or equal to "from + (max - 1)"
	);
}

class SelectDayRange extends PureComponent {

	constructor(props) {
		super(props);
		this.state = {
			...InitialState,
			...this.props.initialValues,
			enteredTo: this.props.initialValues.to,
			availableDays: [],
			nonAvailableDays: []
		};
	}

	componentDidMount() {
		const { availableDays } = this.props;
		const nonAvailableDays = DateUtilsCustom.getDates(availableDays[0], availableDays[availableDays.length - 1])
			.filter(d => !(availableDays.filter(a => DateUtilsCustom.equalDate(d, a)).length > 0));
		this.setState({ availableDays, nonAvailableDays });
	}

	handleResetClick = () => this.setState(InitialState);
	handleDayClick = (day, modifiers = {}) => {
		if ( modifiers.disabled ) return;
		const { nonAvailableDays, from, to } = this.state;
		const { min, max } = this.props;
		if (from && to && day >= from && day <= to) {
			this.handleResetClick();
			return;
		}
		if (isSelectingFirstDay(from, to, day)) {
			this.setState({
				from: day,
				to: null,
				enteredTo: null,
			});
		} else {
			if ( containsNonAvailable(nonAvailableDays, from, day) ) return;
			if ( !validateMaxMin(day, from, min, max) ) return;
			this.setState({
				to: day,
				enteredTo: day,
			}, () => this.props.onDayChange({from:this.state.from, to:this.state.to}));
		}
	};
	handleDayMouseEnter = day => {
		const { from, to } = this.state;
		if (!isSelectingFirstDay(from, to, day)) {
			this.setState({
				enteredTo: day,
			});
		}
	};

	render() {
		const { availableDays, nonAvailableDays, from, enteredTo } = this.state;
		const now = DateUtilsCustom.now();
		let month = availableDays[0] > now ? availableDays[0] : now;
		const selectedDays = [from, { from, to: enteredTo }];
		const disabledDays = [
			{
				before:now > availableDays[0] ? now : availableDays[0],
				after:availableDays[availableDays.length - 1]
			},
			...nonAvailableDays];

		if ( availableDays.length === 0 ) return null;
		return (
			<DayPicker
				className="Range"
				firstDayOfWeek={6}
				numberOfMonths={2}
				modifiers={{ today:'', start: from, end: enteredTo }}
				month={month}
				fromMonth={month}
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