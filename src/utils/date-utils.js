export default class DateUtils {
	static equalDate(date1, date2) {
		if ( !date1 || !date2 ) return false;
		const d1 = new Date(date1);
		const d2 = new Date(date2);
		d1.setHours(12,0,0,0);
		d2.setHours(12,0,0,0);
		return d1.getTime() === d2.getTime()
	}
}