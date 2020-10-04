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
		{ code: "area.ionian", label: "Ιόνιο" },
		{ code: "area.dodecanese", label: "Δωδεκάνησα" },
		{ code: "area.cyclades", label: "Κυκλάδες" },
		{ code: "area.saronic", label: "Σαρωνικός" },
		{ code: "area.sporades", label: "Σποράδες" },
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