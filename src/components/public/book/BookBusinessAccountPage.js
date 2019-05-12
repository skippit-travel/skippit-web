import React, { Component } from 'react';
import qs from 'query-string';
import { DateUtils } from 'utils';
import { Formik, Form } from 'formik';
import { ajaxService, Backend } from 'actions';
import Button from 'components/general/button';
import SelectDayRange from 'components/general/date/SelectDayRange';

class BookBusinessAccountPage extends Component {

	state = {
		availabilities: [],
		min:0,
		max:0
	};

	async componentDidMount() {
		const { id } = this.props.match.params;
		const params = qs.parse(this.props.location.search);
		this.initialValues = {
			account: { id },
			from: new Date(params.date),
			to: DateUtils.addDays(new Date(params.date), Number(params.days) - 1)
		};

		const res = await ajaxService.get(Backend.AVAILABILITIES, {accountId:id});
		if ( res ) {
			this.setState({
				min: res.minDays,
				max: res.maxDays,
				availabilities: res.availabilities
					.flatMap(a => a.items.map(i => new Date(i.date)))
					.sort((a, b) => new Date(a) - new Date(b))
			});
		}
	}

	onSubmit = values => ajaxService.post(Backend.ORDERS, {...values});

	render() {
		const { min, max, availabilities } = this.state;
		return (
			<>
				{
					availabilities && availabilities.length > 0 &&
					<Formik
						initialValues={this.initialValues}
						validate={validate}
						onSubmit={this.onSubmit}
						enableReinitialize={true}
						render={
							({ handleSubmit, handleChange, handleBlur, setFieldValue, values, errors, touched }) => (
								<Form className="book">
									<SelectDayRange
										min={min}
										max={max}
										availableDays={availabilities}
										initialValues={{from:this.initialValues.from, to:this.initialValues.to}}
										onDayChange={period => {
											setFieldValue("from", period.from);
											setFieldValue("to", period.to);
										}}/>
									{errors && errors.period && <span>{errors.period}</span>}
									<Button type="submit">Book</Button>
								</Form>
							)
						}/>
				}
			</>
		);
	}
}

function validate(values) {
	const errors = {};
	if ( !values.from || !values.to ) errors.period = "Please select period";
	return errors;
}

export default BookBusinessAccountPage;