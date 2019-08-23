class CommonsUtils {

	static Roles = {
		ADMIN: 'role.admin',
		BUSINESS: 'role.business.account',
		USER: 'role.user'
	};

	static BUSINESS_ACCOUNT_TYPES = [
		{ code: "SKIPPER", descr: "Skipper"},
		{ code: "DECKHAND", descr: "Deckhand"},
		{ code: "HOSTESS", descr: "Hostess"}
	];

	static LANGUAGES = [
		{ code: "lang.greek", descr: "Greek" },
		{ code: "lang.english", descr: "English" }
	];

	static WORKING_AREAS = [
		{ code: "area.ionian", descr: "Ιόνιο" },
		{ code: "area.dodecanese", descr: "Δωδεκάνησα" },
		{ code: "area.cyclades", descr: "Κυκλάδες" },
		{ code: "area.all.greece", descr: "Όλη την Ελλάδα" },
		{ code: "area.saronic", descr: "Σαρωνικός" },
		{ code: "area.sporades", descr: "Σποράδες" },
	];

	static PhotoTypes = {
		PROFILE: 'PROFILE',
		LICENCE: 'LICENCE'
	};

	static Statuses = [
		{ code:'ACTIVE', label:'ACTIVE' },
		{ code:'DISABLED', label:'DISABLED' }
	];
}

export default CommonsUtils;