import addDays from 'date-fns/addDays'

export default class DateUtils {

	static now() {
		const now = new Date();
		now.setHours(12,0,0,0);
		return now;
	}

	static equalDate(date1, date2) {
		if ( !date1 || !date2 ) return false;
		const d1 = new Date(date1);
		const d2 = new Date(date2);
		d1.setHours(12,0,0,0);
		d2.setHours(12,0,0,0);
		return d1.getTime() === d2.getTime()
	}

	static getDates(startDate, stopDate) {
		const dateArray = [];
		const start = startDate;
		const stop = stopDate;
		start.setHours(12,0,0,0);
		stop.setHours(12,0,0,0);
		let next = start;
		while (next <= stop) {
			const current = next;
			current.setHours(12,0,0,0);
			dateArray.push(current);
			next = addDays(current, 1);
		}
		return dateArray;
	}

	static addDays(date, days) {
		const dateNew = new Date(date);
		dateNew.setDate(dateNew.getDate() + days);
		return dateNew;
	}
}