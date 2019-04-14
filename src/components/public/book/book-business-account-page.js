import React, { Component } from 'react';
import { ajaxService, Backend } from 'actions';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import SelectDayRange from 'components/general/date/select-day-range';

class BookBusinessAccountPage extends Component {

	state = {
		availabilities: []
	};

	componentDidMount() {
		const { id } = this.props.match.params;
		ajaxService.get(Backend.AVAILABILITIES, {accountId:id})
			.then(res => this.setState({ availabilities: res.availabilities.flatMap(a => a.items.map(i => new Date(i.date))) }));
		this.initialValues = {
			account: { id },
			from: null,
			to: null
		}
	}

	onSubmit = values => ajaxService.post(Backend.ORDERS, {order:values});

	render() {
		const { availabilities } = this.state;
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
										availableDays={availabilities}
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