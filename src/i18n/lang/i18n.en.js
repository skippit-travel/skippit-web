import Tag from 'utils/vars/commons/Tag';
import Status from 'utils/vars/commons/Status';
import SortBy from 'utils/vars/commons/SortBy';
import Country from 'utils/vars/commons/Country';
import Language from 'utils/vars/commons/Language';
import AccountType from 'utils/vars/commons/AccountType';
import LicenceType from 'utils/vars/commons/LicenceType';
import BookingStatus from 'utils/vars/bookings/BookingStatus';
import PaymentStatus from 'utils/vars/bookings/PaymentStatus';
import MessageStatus from 'utils/vars/messaging/MessageStatus';

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  //
  // Commons
  //
  'options.all': 'All',
  // Account Types
  [AccountType.SKIPPER]: 'Skipper',
  [AccountType.DECKHAND]: 'Deckhand',
  [AccountType.HOSTESS]: 'Host/Hostess',
  [AccountType.COOK]: 'Cook',
  [AccountType.CLIENT]: 'Client',
  [AccountType.OTHER]: 'Other',
  // Licence Types
  [LicenceType.SAILBOAT]: 'Sailboat',
  [LicenceType.POWERBOAT]: 'Motorboat',
  // Booking Status
  [BookingStatus.APPROVAL_PENDING]: 'Pending approval',
  [BookingStatus.APPROVED]: 'Approved',
  [BookingStatus.REJECTED]: 'Rejected',
  [BookingStatus.CANCELED]: 'Cancelled',
  // Payment Status
  [PaymentStatus.PAYMENT_PENDING]: 'Pending payment',
  [PaymentStatus.PAYMENT_CONFIRMED]: 'Payment confirmed',
  // Listing Status
  [Status.DRAFT]: 'Draft',
  [Status.ACTIVE]: 'Active',
  [Status.HIDDEN]: 'Hidden',
  // Tags
  [Tag.PARTY]: 'Party',
  [Tag.RELAX]: 'Relax',
  [Tag.ADVENTURE]: 'Adventure',
  [Tag.NIGHT_SAILING]: 'Night Sailing',
  // Countries
  [Country.GREECE]: 'Greece',
  // Languages
  [Language.ENGLISH]: 'English',
  [Language.GREEK]: 'Greek',
  [Language.SPANISH]: 'Spanish',
  [Language.FRENCH]: 'French',
  [Language.GERMAN]: 'German',
  [Language.TURKISH]: 'Turkish',
  [Language.ITALIAN]: 'Italian',
  [Language.RUSSIAN]: 'Russian',
  // Sort By
  [SortBy.DEFAULT]: 'Default',
  [SortBy.PRICE_ASC]: 'Price cheap first',
  [SortBy.PRICE_DESC]: 'Price expensive first',
  // Area Groups
  'area.group.all': 'All',
  'area.group.main-land': 'Main Land',
  'area.group.dodecanese': 'Dodecanese',
  'area.group.ionian': 'Ionian',
  'area.group.northern-greece': 'Northern Greece',
  'area.group.saronic': 'Saronic',
  'area.group.cyclades': 'Cyclades',
  'area.group.sporades': 'Sporades',
  'area.group.crete': 'Crete',
  'area.group.peloponnese': 'Peloponnese',
  // Areas
  'area.all': 'All',
  'area.athens': 'Athens',
  'area.volos': 'Volos',
  'area.lavrio': 'Lavrio',
  'area.rodos': 'Rodos',
  'area.karpathos': 'Karpathos',
  'area.kos': 'Kos',
  'area.kalimnos': 'Kalimnos',
  'area.astipalaia': 'Astipalaia',
  'area.kasos': 'Kasos',
  'area.tilos': 'Tilos',
  'area.symi': 'Symi',
  'area.leros': 'Leros',
  'area.nisyros': 'Nisyros',
  'area.patmos': 'Patmos',
  'area.chalki': 'Chalki',
  'area.saria': 'Saria',
  'area.lipsi': 'Lipsi',
  'area.pserimos': 'Pserimos',
  'area.agathonisi': 'Agathonisi',
  'area.levitha': 'Levitha',
  'area.kastelorizo': 'Kastelorizo',
  'area.syrna': 'Syrna',
  'area.alimia': 'Alimia',
  'area.arkoi': 'Arkoi',
  'area.nimos': 'Nimos',
  'area.telendos': 'Telendos',
  'area.kinaros': 'Kinaros',
  'area.guali': 'Guali',
  'area.farmakonisi': 'Farmakonisi',
  'area.kefalonia': 'Kefalonia',
  'area.corfu': 'Corfu',
  'area.zakynthos': 'Zakynthos',
  'area.leukada': 'Leukada',
  'area.kythira': 'Kythira',
  'area.ithaca': 'Ithaca',
  'area.paxos': 'Paxos',
  'area.kalamos': 'Kalamos',
  'area.maganisi': 'Meganisi',
  'area.antikythira': 'Antikythira',
  'area.othonoi': 'Othonoi',
  'area.kastos': 'Kastos',
  'area.erikousa': 'Erikousa',
  'area.antipaxos': 'Antipaxos',
  'area.skorpios': 'Skorpios',
  'area.lesvos': 'Lesvos',
  'area.chios': 'Chios',
  'area.samos': 'Samos',
  'area.lemnos': 'Lemnos',
  'area.thasos': 'Thasos',
  'area.imbros': 'Imbros',
  'area.ikaria': 'Ikaria',
  'area.samothraki': 'Samothraki',
  'area.agios-efstratios': 'Agios Efstratios',
  'area.psara': 'Psara',
  'area.tenedos': 'Tenedos',
  'area.fourni': 'Fourni',
  'area.oinousses': 'Oinousses',
  'area.salamina': 'Salamina',
  'area.aegina': 'Aegina',
  'area.hydra': 'Hydra',
  'area.poros': 'Poros',
  'area.spetses': 'Spetses',
  'area.dokos': 'Dokos',
  'area.agkistri': 'Agkistri',
  'area.naxos': 'Naxos',
  'area.andros': 'Andros',
  'area.paros': 'Paros',
  'area.tinos': 'Tinos',
  'area.milos': 'Milos',
  'area.kea': 'Kea',
  'area.amorgos': 'Amorgos',
  'area.ios': 'Ios',
  'area.kythnos': 'Kythnos',
  'area.mykonos': 'Mykonos',
  'area.syros': 'Syros',
  'area.santorini': 'Santorini',
  'area.serifos': 'Serifos',
  'area.sifnos': 'Sifnos',
  'area.sikinos': 'Sikinos',
  'area.anafi': 'Anafi',
  'area.kimolos': 'Kimolos',
  'area.antiparos': 'Antiparos',
  'area.folegandros': 'Folegandros',
  'area.makronisos': 'Makronisos',
  'area.polyaigos': 'Polyaigos',
  'area.irakleia': 'Irakleia',
  'area.gyaros': 'Gyaros',
  'area.keros': 'Keros',
  'area.rineia': 'Rineia',
  'area.donousa': 'Donousa',
  'area.therasia': 'Therasia',
  'area.schoinousa': 'Schoinousa',
  'area.antimilos': 'Antimilos',
  'area.despotiko': 'Despotiko',
  'area.ano-koufonisi': 'Ano Koufonisi',
  'area.kato-koufonisi': 'Kato Koufonisi',
  'area.delos': 'Delos',
  'area.skyros': 'Skyros',
  'area.skopelos': 'Skopelos',
  'area.alonissos': 'Alonissos',
  'area.skiathos': 'Skiathos',
  'area.kyra-panagia': 'Kyra Panagia',
  'area.peristera': 'Peristera',
  'area.gioura': 'Gioura',
  // Tags
  'tag.all': 'All',
  'tag.party': 'Party',
  'tag.relax': 'Relax',
  'tag.adventure': 'Adventure',
  'tag.night.sailing': 'Night sailing',

  //
  // General
  //
  'general.navigate.back': 'Back',
  'general.navigate.next': 'Next',

  //
  // Header
  //
  'header.become.skipper': 'Become a Skipper',
  'header.login': 'Login',
  'header.register': 'Signup',
  'Header.dashboard': 'Dashboard',
  'Header.messages': 'Messages',
  'Header.listings': 'Listings',
  'Header.bookings': 'Bookings',
  // User Menu
  'header.user.menu.admin': 'Admin Panel',
  'header.user.menu.dashboard': 'Dashboard',
  'header.user.menu.listings': 'Listings',
  'header.user.menu.messages': 'Messages',
  'header.user.menu.trips': 'Trips',
  'header.user.menu.settings': 'Settings',
  'header.user.menu.logout': 'Logout',
  'header.logout.revoke.failed': 'You are logged out on this device, but the server could not end your session. Please try again later.',

  //
  // Breadcrumb
  //
  'crumb.home': 'Home',
  'crumb.dashboard': 'My Dashboard',
  'crumb.listings': 'My Listings',
  'crumb.listings.availability': 'Availability',
  'crumb.settings': 'Settings',
  'crumb.settings.personal': 'Personal & Security',
  'crumb.settings.companies': 'Companies',
  'crumb.settings.companies.add': 'Add Company',
  'crumb.settings.companies.edit': 'Edit %{name}',
  'crumb.settings.payout': 'Payout',
  'crumb.settings.payout.add': 'Add Payout',

  //
  // Confirmation Modal
  //
  'ConfirmModal.confirm': 'Confirm',
  'ConfirmModal.cancel': 'Cancel',

  //
  // Footer
  //

  //
  // Validations
  //
  'validation.error.email.invalid': 'Email does not have proper format',
  'validation.error.email.null': 'Email is missing',
  'validation.error.firstName.null': 'First name is missing',
  'validation.error.lastName.null': 'Last name is missing',
  'validation.error.password.null': 'Password is missing',
  'validation.error.passwordRepeat.null': 'Password confirmation is missing',
  'validation.error.terms.not-accepted': 'Terms are not accepted',

  //
  // General
  //
  'general.not.found': 'Not Found',
  // UploadGallery
  'UploadGallery.add': 'Add Photo',
  'UploadGallery.alt': 'Gallery %{index}',
  // Pagination
  'Pagination.more': 'Load More',

  //
  // Auth
  //
  // Sigh-up Modal
  'SignUpModal.title': 'What kind of account do you want to create?',
  'SignUpModal.user': 'User',
  'SignUpModal.skipper': 'Skipper',
  // Register
  'UserRegisterPage.title': 'Sign Up',
  'BusinessRegisterPage.title': 'Become a Skipper',
  // RegisterForm
  'RegisterForm.email': 'Email',
  'RegisterForm.email.required': 'Please type your email!',
  'RegisterForm.email.invalid': 'Invalid email address!',
  'RegisterForm.firstName': 'First name',
  'RegisterForm.firstName.required': 'Please type your first name!',
  'RegisterForm.lastName': 'Last name',
  'RegisterForm.lastName.required': 'Please type your last name!',
  'RegisterForm.password': 'Password',
  'RegisterForm.password.required': 'Please choose a password!',
  'RegisterForm.password.length': 'Password should be at least 8 characters',
  'RegisterForm.passwordRepeat': 'Repeat password',
  'RegisterForm.passwordRepeat.required': 'Please enter your password again!',
  'RegisterForm.passwordRepeat.no.match': 'Passwords do not match',
  'RegisterForm.accept': 'Accept',
  'RegisterForm.terms': 'terms and conditions',
  'RegisterForm.terms.required': 'Please accept terms and conditions',
  'RegisterForm.register': 'Register',
  'RegisterForm.409': 'There is already an account with this email',
  // Login
  'auth.login.title': 'Login',
  'auth.login.email': 'Email',
  'auth.login.password': 'Password',
  'auth.login.login': 'Login',
  'auth.login.email.null': 'Please type your email',
  'auth.login.password.null': 'Please choose a password',
  'auth.login.400': 'Invalid Credentials',
  'SocialDivider.or': 'or',
  // Forgot
  'auth.forgot.title': 'Forgot Password',
  'auth.forgot.email': 'Email',
  'auth.forgot.submit': 'Reset Password',
  'auth.forgot.success': 'An email has been sent to you with a link to change your password',
  'auth.forgot.change.title': 'Change password',
  'auth.forgot.change.password.new': 'New password',
  'auth.forgot.change.password.repeat': 'Repeat new password',
  'auth.forgot.change.submit': 'Change password',
  'auth.forgot.change.success': 'Password changed successfully! You can now login with your new password.',

  //
  // ADMIN
  //
  // Email Templates
  'admin.email.templates.id': 'ID',
  'admin.email.templates.event': 'Event',
  'admin.email.templates.subject': 'Subject',
  'admin.email.template.form.error.409': 'You have already setup a template for this Email Event',
  // AdminLocationsPage
  'AdminLocationsPage.save.confirm': 'Are you sure you want to save this location?',
  'AdminLocationsPage.delete.confirm': 'You are about to delete this location. Are you sure?',
  // AdminSkipperListing
  'AdminSkipperListing.title': 'Review Skipper',
  'AdminSkipperListing.step1': 'Step 1 (Personal Details)',
  'AdminSkipperListing.step2': 'Step 2 (Profile)',
  'AdminSkipperListing.step3': 'Step 3 (Licence)',
  'AdminSkipperListing.step4': 'Step 4 (Company Details)',
  'AdminSkipperListing.media': 'Media',
  'AdminSkipperListing.firstName': 'First name:',
  'AdminSkipperListing.lastName': 'Last name:',
  'AdminSkipperListing.dob': 'Date of birth:',
  'AdminSkipperListing.mobile': 'Mobile:',
  'AdminSkipperListing.languages': 'Languages:',
  'AdminSkipperListing.bio': 'Bio:',
  'AdminSkipperListing.areaGroups': 'Area groups:',
  'AdminSkipperListing.licenceTypes': 'Licence types:',
  'AdminSkipperListing.qualifications': 'Qualifications:',
  'AdminSkipperListing.companyRegisteredName': 'Registered name:',
  'AdminSkipperListing.companyBrandName': 'Brand name:',
  'AdminSkipperListing.companyCountry': 'Country:',
  'AdminSkipperListing.companyState': 'State:',
  'AdminSkipperListing.companyCity': 'City:',
  'AdminSkipperListing.companyZip': 'ZIP Code:',
  'AdminSkipperListing.companyMainAddress': 'Main address:',
  'AdminSkipperListing.companySecondaryAddress': 'Secondary address:',
  'AdminSkipperListing.companyPhone': 'Phone:',
  'AdminSkipperListing.companyEmail': 'Email:',
  'AdminSkipperListing.companyWebsite': 'Website:',
  'AdminSkipperListing.companyVatCode': 'VAT Code:',
  'AdminSkipperListing.companyVatNumber': 'VAT Number:',
  'AdminSkipperListing.companyDirectorName': 'Director name:',
  'AdminSkipperListing.profilePhoto': 'Profile Photo',
  'AdminSkipperListing.gallery': 'Gallery',
  'AdminSkipperListing.id': 'Identification Card',
  'AdminSkipperListing.confirm.message': 'You are about to ACCEPT this skipper. Are you sure?',
  'AdminSkipperListing.reject.message': 'You are about to REJECT this skipper. Are you sure?',

  //
  // User Area
  //
  'UserBookingsPage.title': 'Trips',
  'UserBookingsList.id': 'ID',
  'UserBookingsList.crew': 'Skipper',
  'UserBookingsList.guests': 'Guests',
  'UserBookingsList.amount': 'Amount',
  'UserBookingsList.bookStatus': 'Book Status',
  'UserBookingsList.paymentStatus': 'Payment Status',
  'UserBookingsList.empty': 'Nothing to show',

  //
  // Business Area (My Account)
  //
  // My dashboard
  'mydashboard.title': 'Dashboard',
  'mydashboard.listing.title': 'Listing',
  'mydashboard.listing.description': 'Update and edit your profile details',
  'mydashboard.availability.title': 'Availability',
  'mydashboard.availability.description': 'Review and change your availability dates or price\n',
  'mydashboard.profile.title': 'Profile',
  'mydashboard.profile.description': 'Check how your profile is being presented to customers',
  'BusinessDashboard.title': 'Bookings',
  'BusinessBookingsPage.title': 'Bookings',
  'BusinessBookingsList.id': 'ID',
  'BusinessBookingsList.client': 'Client',
  'BusinessBookingsList.guests': 'Guests',
  'BusinessBookingsList.amount': 'Amount',
  'BusinessBookingsList.bookStatus': 'Book Status',
  'BusinessBookingsList.paymentStatus': 'Payment Status',
  'BusinessBookingsList.filters.pending': 'Pending approval',
  'BusinessBookingsList.filters.current': 'Currently on trip',
  'BusinessBookingsList.filters.upcoming': 'Upcoming',
  'BusinessBookingsList.filters.all': 'All',
  'BusinessBookingsList.empty': 'Nothing to show',
  'BusinessBookingsList.approve.confirm': 'You are about to approve this book request. Are you sure?',
  'BusinessBookingsList.approve.reject': 'You are about to reject this book request. Are you sure?',
  'BusinessBookingsItemMenu.approve': 'Approve',
  'BusinessBookingsItemMenu.reject': 'Reject',

  // Business Listings
  'business.listings.title': 'Listings',
  [`useCrewListings.${Status.ACTIVE}.message`]: 'Are you sure you want to make this listing online?',
  [`useCrewListings.${Status.HIDDEN}.message`]: 'Are you sure you want to hide this listing?',
  'useCrewListings.delete.message': 'Are you sure you want to delete this listing?',
  'useCrewListings.confirm': 'Confirm',
  'useCrewListings.cancel': 'Cancel',
  'CrewListingTeaser.user-photo-alt': 'Profile',
  'CrewListingTeaser.edit': 'Edit',
  'CrewListingTeaser.availability': 'Availability',
  'CrewListingTeaser.preview': 'Preview listing',
  'CrewListingTeaser.delete': 'Delete listing',
  [`StatusSwitch.${Status.DRAFT}`]: 'Draft',
  [`StatusSwitch.${Status.PENDING}`]: 'Pending confirmation',
  [`StatusSwitch.${Status.ACTIVE}`]: 'Active',
  [`StatusSwitch.${Status.HIDDEN}`]: 'Hidden',

  //
  // Crew Listing
  //
  'listing.crew.title': 'Listing',
  'listing.crew.title.STEP_1': 'Listing | Personal Details',
  'listing.crew.title.STEP_2': 'Listing | Profile',
  'listing.crew.title.STEP_3': 'Listing | Licence',
  'listing.crew.title.STEP_4': 'Listing | Company Details',
  'listing.crew.aside.personal': 'Personal Details',
  'listing.crew.aside.profile': 'Profile',
  'listing.crew.aside.licence': 'Licence',
  'listing.crew.aside.company': 'Company Details',

  // Personal Details step
  'listing.crew.personal.name.title': 'Full name',
  'listing.crew.personal.name.description': 'Please provide your first and last names, as they are written in your ID/Passport.',
  'listing.crew.personal.first.name': 'First name',
  'listing.crew.STEP_1.firstName.null': 'First name is required',
  'listing.crew.personal.last.name': 'Last name',
  'listing.crew.STEP_1.lastName.null': 'Last name is required',
  'listing.crew.personal.displayName': 'Display name on public profile:',
  'listing.crew.personal.dob.title': 'Date of birth',
  'listing.crew.personal.dob.description': 'Fill out your date of birth. You should be above 18 years old to be part of Skippit.',
  'listing.crew.STEP_1.birthday.null': 'Date of birth is required',
  'listing.crew.STEP_1.birthday.not.adult': 'You should be at least 18 years old',
  'listing.crew.personal.phone.title': 'Mobile number',
  'listing.crew.personal.phone.description':
    'Fill out a valid phone number in case we need to contact you in the future. This will be kept private and will not be posted on your profile.',
  'listing.crew.STEP_1.phone.null': 'Phone is required',
  'listing.crew.STEP_1.phone.invalid': 'Phone is not valid',
  'listing.crew.personal.language.title': 'What languages do you speak?',
  'listing.crew.personal.language.description':
    'Select all the languages you can speak from the list below. You do not have to be fluent as long as you can communicate with your customers.',
  'listing.crew.personal.language.select': 'Select language',
  'listing.crew.STEP_1.languages.null': 'Language is required',

  // Profile step
  'listing.crew.profile.image.title': 'Profile photo',
  'listing.crew.profile.image.description': 'Upload a clear picture of yourself.',
  'listing.crew.STEP_2.userPhoto.null': 'The profile photo is required',
  'listing.crew.profile.bio.title': 'Tell us about yourself',
  'listing.crew.profile.bio.description':
    'This summary will be part of your profile and will help attract customers. We believe that a short and genuine description of yourself will encourage customers to click your profile and hire you.',
  'listing.crew.profile.bio.placeholder':
    "Example: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  'listing.crew.STEP_2.bio.null': 'A short description of yourself is required',
  'listing.crew.profile.gallery.title': 'Upload your gallery photos',
  'listing.crew.profile.gallery.description':
    'It is important to have a nice gallery to show guests what is like traveling with you.  upload at least 3 pictures with the highest quality possible.',
  'listing.crew.STEP_2.galleryPhotos.null': 'Upload at least one photo',
  'listing.crew.profile.working-area.title': 'Working areas',
  'listing.crew.profile.working-area.description':
    'Select the areas that you are willing to start your trips. This will help customers find you as they will select specific islands to start their adventure.',
  'listing.crew.profile.working-area.select': 'Select working areas',
  'listing.crew.STEP_2.regions.null': 'Working areas is required',
  'listing.crew.STEP_2.areaGroups.null': 'Working areas is required',
  'listing.crew.profile.tags.title': 'What do you like to do?',
  'listing.crew.profile.tags.description':
    'Select emotions and characteristics that describe you and your trip styles. We always try to find the perfect match and your selections will help our customers find the ideal Skipper for their adventure.',
  'listing.crew.profile.tags.select': 'Select tags',
  'listing.crew.STEP_2.tags.null': 'Tags are required',

  // Licence Step
  'listing.crew.licence.type.title': 'Licence Type',
  'listing.crew.licence.type.description':
    'Select the types of yachts you are qualified to “navigate/operate/sail/drive”. If you can “navigate/operate/sail/drive” all types, select both options.',
  'listing.crew.STEP_3.licenceTypes.null': 'Please select your licence type',
  'listing.crew.licence.qualifications.title': 'Licences & Qualifications',
  'listing.crew.licence.qualifications.description':
    'Select all the qualifications you have from the list below. If your licence is not listed choose the “other” option and fill out the name manually, you can keep it short if the name of the licence is too long. The qualifications you have selected must prove that you can navigate the types you selected on the previous step. If you hold any qualification like “first aid” add them on the “add qualification option”.',
  'listing.crew.STEP_3.qualifications.null': 'At least one qualification is required',
  'listing.crew.licence.photos.title': 'Licence photos',
  'listing.crew.licence.photos.description':
    'Upload a picture of all the qualifications you have selected above or at least one that proves you can navigate the types of yachts you selected previously. This will help us verify your selections.',
  'listing.crew.licence.add-licence': 'Add Licence',
  'listing.crew.licence.add-licence-form.select': 'Licence',
  'listing.crew.licence.add-licence-form.other': 'Custom licence title',
  'listing.crew.licence.add-qualification': 'Add Qualification',
  'listing.crew.licence.add-qualification.field': 'Qualification',
  'listing.crew.licence.licence.modal.title': 'Add a Licence',
  'listing.crew.licence.licence.modal.select': 'Licence',
  'listing.crew.licence.licence.other': 'Custom licence title',
  'listing.crew.licence.licence.modal.upload.description': 'Upload a photo of your licence',
  'listing.crew.licence.licence.modal.upload.extensions': 'JPG or PNG',
  'listing.crew.licence.qualification.modal.title': 'Add a Qualification',
  'listing.crew.licence.qualification.modal.select': 'Qualification',
  'listing.crew.licence.qualification.other': 'Custom qualification title',
  'listing.crew.licence.qualification.modal.upload.description': 'Upload a photo of your qualification',
  'listing.crew.licence.qualification.modal.upload.extensions': 'JPG or PNG',

  // Company Step
  'listing.crew.company': 'Select company',
  'listing.crew.company.or': 'or',
  'listing.crew.company.new.button': 'Add new company',
  'listing.crew.company.new.title': 'Adding new company',
  'listing.crew.company.name.title': 'Company Name',
  'listing.crew.company.name.description':
    'Please enter in registered name the official name of the company. In the brand name enter how you would like the name to be displayed on the website',
  'listing.crew.company.registeredName': 'Registered name',
  'listing.crew.company.brandName': 'Brand name',
  'listing.crew.company.location.title': 'Location details',
  'listing.crew.company.country': 'Country',
  'listing.crew.company.city': 'City',
  'listing.crew.company.state': 'State',
  'listing.crew.company.zip': 'Zip code',
  'listing.crew.company.address': 'Main address',
  'listing.crew.company.address2': 'Secondary address',
  'listing.crew.company.contact.title': 'Contact details',
  'listing.crew.company.phone.title': 'Phone',
  'listing.crew.company.phone': 'Phone *',
  'listing.crew.company.email': 'Email',
  'listing.crew.company.website': 'Website',
  'listing.crew.company.vat.title': 'VAT',
  'listing.crew.company.vatCode': 'VAT code',
  'listing.crew.company.vatNumber': 'VAT number',
  'listing.crew.company.directorName.title': 'Director name',
  'listing.crew.company.directorName.description': '',
  'listing.crew.company.logo.title': 'Logo',
  'listing.crew.company.logo.description': '',

  'listing.crew.STEP_4.company.registeredName.null': 'Registered name is required',
  'listing.crew.STEP_4.company.brandName.null': 'Brand name is required',
  'listing.crew.STEP_4.company.country.null': 'Country is required',
  'listing.crew.STEP_4.company.city.null': 'City is required',
  'listing.crew.STEP_4.company.zip.null': 'Zip code is required',
  'listing.crew.STEP_4.company.address.null': 'Address is required',
  'listing.crew.STEP_4.company.phone.null': 'Phone is required',
  'listing.crew.STEP_4.company.phone.invalid': 'Phone is not valid',
  'listing.crew.STEP_4.company.email.null': 'Email is required',
  'listing.crew.STEP_4.company.vatCode.null': 'Vat code is required',
  'listing.crew.STEP_4.company.vatNumber.null': 'Vat number is required',
  'listing.crew.STEP_4.company.directorName.null': 'Director name is required',

  // Company preview
  'CrewListingCompanyPreview.title': 'Preview company details (%{company})',
  'CrewListingCompanyPreview.registeredName': 'Registered name',
  'CrewListingCompanyPreview.brandName': 'Brand name',
  'CrewListingCompanyPreview.country': 'Country',
  'CrewListingCompanyPreview.city': 'City',
  'CrewListingCompanyPreview.state': 'State',
  'CrewListingCompanyPreview.zip': 'Zip code',
  'CrewListingCompanyPreview.address': 'Address',
  'CrewListingCompanyPreview.phone': 'Phone',
  'CrewListingCompanyPreview.email': 'Email',
  'CrewListingCompanyPreview.vatCode': 'Vat code',
  'CrewListingCompanyPreview.vatNumber': 'Vat number',
  'CrewListingCompanyPreview.directorName': 'Director name',

  // ID Modal
  'listing.crew.identity.card.title': 'Upload Identity Card image',
  'listing.crew.identity.card.front': 'Upload an image of the front of your identity card',
  'listing.crew.identity.card.back': 'Upload an image of the back of your identity card',
  'listing.crew.identity.card.front.required': 'Front image of identity card is required',
  'listing.crew.identity.card.back.required': 'Back image of identity card is required',
  'listing.crew.identity.card.extensions': 'JPG or PNG',

  'business.listing.profile.licence.type.title': 'Licence Type',
  'business.listing.profile.licence.type.description':
    'Select the types of yachts you are qualified to “navigate/operate/sail/drive”. If you can “navigate/operate/sail/drive” all types, select both options.',
  'business.listing.profile.licence.qualifications.title': 'Licences & Qualifications',
  'business.listing.profile.licence.qualifications.description':
    'Select all the qualifications you have from the list below. If your licence is not listed choose the “other” option and fill out the name manually, you can keep it short if the name of the licence is too long. The qualifications you have selected must prove that you can navigate the types you selected on the previous step. If you hold any qualification like “first aid” add them on the “add qualification option”.',
  'business.listing.profile.licence.photos.title': 'Licence photos',
  'business.listing.profile.licence.photos.description':
    'Upload a picture of all the qualifications you have selected above or at least one that proves you can navigate the types of yachts you selected previously. This will help us verify your selections.',
  'business.listing.profile.licence.add-licence': 'Add Licence',
  'business.listing.profile.licence.add-licence-form.select': 'Licence',
  'business.listing.profile.licence.add-licence-form.other': 'Custom licence title',
  'business.listing.profile.licence.add-qualification': 'Add Qualification',
  'business.listing.profile.licence.add-qualification.field': 'Qualification',
  'business.listing.profile.basics.bio.title': 'Tell us about yourself',
  'business.listing.profile.basics.bio.description':
    'This summary will be part of your profile and will help attract customers. We believe that a short and genuine description of yourself will encourage customers to click your profile and hire you.',
  'business.listing.profile.basics.bio.placeholder':
    "Example: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  'business.listing.profile.basics.phone.title': 'Phone number',
  'business.listing.profile.basics.phone.description':
    'Fill out a valid phone number in case we need to contact you in the future. This will be kept private and will not be posted on your profile.',
  'business.listing.profile.basics.birth.title': 'Date of birth',
  'business.listing.profile.basics.birth.description':
    'Fill out your date of birth. You should be above 18 years old to be part of Skippit.',
  'business.listing.profile.details.language.title': 'What languages do you speak?',
  'business.listing.profile.details.language.description':
    'Select all the languages you can speak from the list below. You do not have to be fluent as long as you can communicate with your customers.',
  'business.listing.profile.details.language.select': 'Select language',
  'business.listing.profile.details.working-area.title': 'Working areas',
  'business.listing.profile.details.working-area.description':
    'Select the areas that you are willing to start your trips. This will help customers find you as they will select specific islands to start their adventure.',
  'business.listing.profile.details.working-area.select': 'Select working areas',
  'business.listing.profile.details.tags.title': 'What do you like to do?',
  'business.listing.profile.details.tags.description':
    'Select emotions and characteristics that describe you and your trip styles. We always try to find the perfect match and your selections will help our customers find the ideal Skipper for their adventure.',
  'business.listing.profile.details.tags.select': 'Select tags',
  'business.listing.profile.photos.title': 'Upload your gallery photos',
  'business.listing.profile.photos.description':
    'It is important to have a nice gallery to show guests what is like traveling with you.  upload at least 3 pictures with the highest quality possible.',
  'business.listing.profile.back': 'Back',
  'business.listing.profile.save.exit': 'Save & Exit',
  'business.listing.profile.next': 'Next',
  'business.listing.profile.submit': 'Submit for Review',
  'business.listing.profile.skip': 'Skip',
  'business.listing.profile.photo.alt': 'Profile',
  'business.listing.profile.photo.upload': 'Upload photo',
  'business.listing.profile.photo.delete': 'Delete',
  'validation.error.areaGroups.null': 'Working areas is required',
  'validation.error.qualifications.null': 'Qualifications is required',
  'validation.error.licenceTypes.null': 'Licence type is required',
  'validation.error.bio.null': 'Bio is required',
  'validation.error.languages.null': 'Languages is required',
  'validation.error.birthday.null': 'Date of birth is required',
  'validation.error.not.adult': 'Should be at least 18 years old',
  // Profile edit
  'business.listing.profile.edit.view.profile': 'View profile',
  'business.listing.profile.edit.photos': 'Photos',
  'business.listing.profile.edit.name': 'Name',
  'business.listing.profile.edit.bio': 'Description',
  'business.listing.profile.edit.languages': 'Speaks',
  'business.listing.profile.edit.workingAreas': 'Travels to',
  'business.listing.profile.edit.tags': 'What I like',
  'business.listing.profile.edit.licenceTypes': 'Licence Types',
  'business.listing.profile.edit.licenceTypes.tip':
    'If you want to edit the types of your qualifications, please contact us at <a href="mailto:support@skippit.com">support@skippit.com</a>',
  'business.listing.profile.edit.qualifications': 'Qualifications',
  'business.listing.profile.edit.qualifications.tip':
    'If you want to edit your qualifications, please contact us at <a href="mailto:support@skippit.com">support@skippit.com</a>',
  'business.listing.profile.edit.phone': 'Phone',
  'business.listing.profile.edit.birth': 'Date of Birth',
  // Availabilities Form
  'ListingAvailabilityPage.title': 'Setup Availability',
  'business.listing.profile.availability.minDays': 'Minimum days',
  'business.listing.profile.availability.minDays.description':
    'Minimum days is the minimum length (in days) for the bookings you are interested. i.e if you put 3days then you will only be available for bookings that are 3days or more',
  'business.listing.profile.availability.maxDays': 'Maximum days',
  'business.listing.profile.availability.maxDays.description':
    'Maximum days is the maximum length (in days) for the bookings you are interested. i.e if you put 7days then you will only be available for bookings that are 7days or less',
  'business.listing.profile.availability.periods': 'Availability periods',
  'business.listing.profile.availability.periods.description':
    'Select the dates and set a price for the periods you will be working. If a date is not selected or a price is not set then you will be shown as unavailable. You can create different calendar periods with different prices by selecting “add pricing period”.',
  'business.account.book.config.form.requireApproval': 'Require approval',
  'business.account.book.config.form.minDays': 'Minimum days',
  'business.account.book.config.form.maxDays': 'Maximum days',
  'business.account.book.config.form.add': 'Add pricing period',
  'Availability.options.save.success': 'Availability options saved successfully!',
  'AvailabilityOptionsForm.min.daysAvailabilityOptionsForm.min.days': 'Minimum days',
  'AvailabilityOptionsForm.max.days': 'Maximum days',
  'AvailabilityOptionsForm.require.approval': 'Require approval',
  'AvailabilityOptionsForm.save': 'Save',
  'AvailabilityCalendar.today': 'Today',
  'AvailabilityCalendar.select.month': 'Select month',
  'AvailabilityCalendar.select.season': 'Select season',
  'AvailabilityCalendar.clear': 'Clear calendar',
  'AvailabilityCalendar.confirm.message': 'This will delete all dates. Are you sure?',
  'Month.initial': 'Initial: ',
  'Month.discount': 'Discount: ',
  'Month.final': 'Final: ',
  'CostModal.title': 'Daily price',
  'CostModal.amount': 'Amount',
  'CostModal.discount': 'Discount',
  'CostModal.done': 'Done',
  'CostModal.cancel': 'Cancel',

  //
  // User
  //
  'user.email': 'Email',
  'user.firstName': 'First name',
  'user.lastName': 'Last name',
  'user.bio': 'Bio',
  'user.phone': 'Phone',
  'user.birthday': 'Birthday',

  //
  // Settings
  //
  'settings.title': 'Settings',
  'settings.profile.photo.title': 'Profile Photo',
  'settings.profile.photo.description': 'Change your profile picture',
  'settings.personal.security.title': 'Personal & Security',
  'settings.personal.security.description': 'Update your e-mail, password and name',
  'settings.companies.title': 'Companies',
  'settings.companies.description': 'Add or edit your companies details',
  'settings.payout.title': 'Payout',
  'settings.payout.description': 'Review your payment method',
  'settings.personal.email.409': 'There is already an account with this email',
  // Personal
  'settings.name': 'Name',
  'settings.email': 'Email',
  'settings.change.password': 'Change password',
  'settings.change.password.last': 'Last changed',
  'settings.change.password.old': 'Current password',
  'settings.change.password.new': 'New password',
  'settings.change.password.repeat': 'Repeat password',
  // Company
  'settings.company.add': 'Add company',
  'settings.company.name': 'Company name',
  'settings.company.name.required': 'Company name is required',
  'settings.company.address': 'Company address',
  'settings.company.address.required': 'Company address is required',
  'settings.company.phone.required': 'Phone is required',
  'settings.company.phone.length': 'Phone length is wrong',
  'settings.company.vat': 'VAT number',
  'settings.company.vat.required': 'VAT number is required',
  'settings.company.submit': 'Save',
  // Payout
  'settings.payout.options.add': 'Add payout option',
  'settings.payout.add.bank.account.title': 'Add bank account info',
  'settings.payout.add.bank.account.holderName': 'Account holder name',
  'settings.payout.add.bank.account.bankName': 'Bank name',
  'settings.payout.add.bank.account.swift': 'SWIFT / BIC ID',
  'settings.payout.add.bank.account.iban': 'IBAN',
  'settings.payout.add.bank.account.ibanConfirm': 'Confirm IBAN',
  'settings.payout.add.bank.account.submit': 'Add',

  //
  // Booking
  //
  'BookSkipperPage.details.title': 'Your trip details',
  'BookSkipperPage.details.checkIn': 'Check in:',
  'BookSkipperPage.details.checkOut': 'Check out:',
  'BookSkipperPage.details.departure': 'Departure:',
  'BookSkipperPage.details.guests': 'Guests',
  'BookSkipperPage.request-explanation.title': 'Your reservation won’t be confirmed until the host accepts your request (within 24 hours).',
  'BookSkipperPage.request-explanation.charge': 'You won’t be charged until then.',
  'BookSkipperPage.back': 'Back',
  'BookSkipperPage.submit': 'Request to Book',
  'BookSkipperPage.messageSkipper.title': 'Send a message to your skipper',
  'BookSkipperPage.messageSkipper.description':
    'Ask your Skipper questions and describe why you are visiting and if have any specifics for your trip.',
  'BookSkipperPage.messageSkipper.placeholder': 'Hello, I am travelling to Greece with my friends and would love to visit Paros nd Naxos.',
  'BookSkipperPage.cancellation.title': 'Cancellation policy',

  'BookYachtPage.details.title': 'Your trip details',
  'BookYachtPage.details.checkIn': 'Check in:',
  'BookYachtPage.details.checkOut': 'Check out:',
  'BookYachtPage.details.guests': 'Guests',
  'BookYachtPage.request-explanation.title': 'Your reservation won’t be confirmed until the host accepts your request (within 24 hours).',
  'BookYachtPage.request-explanation.charge': 'You won’t be charged until then.',
  'BookYachtPage.back': 'Back',
  'BookYachtPage.submit': 'Request to Book',
  'BookYachtPage.message.title': 'Send a message to the yacht owner',
  'BookYachtPage.message.description':
    'Ask the yacht owner questions and describe why you are visiting and if have any specifics for your trip.',
  'BookYachtPage.message.placeholder': 'Hello, I am travelling to Greece with my friends and would love to visit Paros nd Naxos.',
  'BookYachtPage.cancellation.title': 'Cancellation policy',

  'BusinessBookingTeaser.guests': '%{smart_count} guest |||| %{smart_count} guests',
  'BusinessBookingTeaser.approve': 'Approve',
  'BusinessBookingTeaser.reject': 'Reject',
  'BookingDetailsSide.booking': 'Booking #%{bookingId}',
  [`BookingDetailsSide.${BookingStatus.APPROVED}`]: 'Approved',
  [`BookingDetailsSide.${BookingStatus.REJECTED}`]: 'Rejected',
  [`BookingDetailsSide.${BookingStatus.CANCELED}`]: 'Canceled',
  [`BookingDetailsSide.${BookingStatus.APPROVAL_PENDING}`]: 'Pending approval',
  'BookingDetailsContent.client': 'Client',
  'BookingDetailsContent.skipper': 'Skipper',
  'BookingDetailsContent.invoice': 'Download invoice',
  'BookingDetailsContent.booking.date': 'Reservation date:',
  'BookingDetailsContent.total.paid': 'Total amount paid:',
  'BookingDetailsContent.payment.date': 'Payment date:',
  'BookingDetailsContent.cancellation': 'Cancellation:',
  'BookingDetailsContent.season.high': 'High season',
  'BookingDetailsContent.season.low': 'Low season',
  'BookingDetailsContent.refund.full': 'Full refund before %{date}',
  'BookingDetailsContent.refund.partial': 'Partial refund after %{dateAfter} and before %{dateBefore}',
  'BookingDetailsContent.refund.no': 'No refund after %{date}',

  //
  // Public
  //
  // Home mini search widget
  'mini.search.widget.submit': 'Search',
  'search.filters.submit': 'Update',
  'search.load.more': 'Load More',
  // Search page
  'public.search.sort.title': 'Sort by',
  'public.search.filters.check-in': 'Check-in',
  'public.search.filters.check-out': 'Check-out',
  'public.search.filters.location': 'Where',
  'public.search.filters.licence-type': 'Type of Boat',
  'public.search.filters.languages': 'Languages',
  'SearchLayout.priceFrom': 'Min price per day',
  'SearchLayout.priceTo': 'Max price per day',
  'public.search.no.result': "Couldn't find any results for the selected dates",
  // Skipper Teaser
  'public.search.teaser.account.member.since': 'Member since',
  'BusinessProfileTeaser.completedTrips': '%{smart_count} Completed trip |||| %{smart_count} Completed trips',
  'BusinessProfileTeaser.newMember': 'New member',
  // Business Profile
  'BusinessProfile.edit': 'edit',
  'BusinessProfile.completedTrips': '%{smart_count} Completed trip |||| %{smart_count} Completed trips',
  'BusinessProfile.newMember': 'New member',
  'BusinessProfile.about': 'About me',
  'BusinessProfile.speaks': 'Speaks',
  'BusinessProfile.travels': 'Travels to',
  'BusinessProfile.member.since': 'Member since',
  'BusinessProfile.licence-types': 'Licences types',
  'BusinessProfile.tags': 'What I like',
  'BusinessProfile.qualifications': 'Qualifications',
  'BusinessProfile.cv': 'Download CV',
  [`BusinessProfile.type.${AccountType.SKIPPER}`]: 'Professional Skipper',
  [`BusinessProfile.type.${AccountType.DECKHAND}`]: 'Professional Deckhand',
  [`BusinessProfile.type.${AccountType.HOSTESS}`]: 'Professional Hostess',
  'BusinessProfileCheckAvailability.no-charge': "You won't be charged yet",
  'BusinessProfileCheckAvailability.ask': 'Ask something',
  'BusinessProfileCheckAvailability.contact': 'Contact',
  'BusinessProfileCheckAvailability.add-dates': 'Add dates for prices',
  'BusinessProfileCheckAvailability.check-in': 'Check-in',
  'BusinessProfileCheckAvailability.check-out': 'Check-out',
  'BusinessProfileCheckAvailability.dates.required': 'Please select dates',
  'BusinessProfileCheckAvailability.departure': 'Departure',
  'BusinessProfileCheckAvailability.departure.required': 'Please select a departure location',
  'BusinessProfileCheckAvailability.guests': 'Guests',
  'BusinessProfileCheckAvailability.guests.required': 'Please select the number of guests',
  'BusinessProfileCheckAvailability.not-available': 'Not available',
  'BusinessProfileCheckAvailability.book': 'Book',
  'BusinessProfileCheckAvailability.request': 'Request to Book',
  'BusinessProfileCheckAvailability.days': '%{smart_count} day trip |||| %{smart_count} days trip',
  'BusinessProfileCheckAvailability.skippit.fees': 'Skippit fees',
  'BusinessProfileCheckAvailability.vat': 'VAT',
  'BusinessProfileCheckAvailability.total': 'Total',
  'BusinessProfileCheckAvailabilityMobile.add-dates': 'Add dates for prices',
  'BusinessProfileCheckAvailabilityMobile.not-available': 'Not available',
  'BusinessProfileCheckAvailabilityMobile.request': 'Request to Book',
  // Book
  'OverviewOffer.offer': 'Price details',
  'OverviewOffer.days': '%{smart_count} day trip |||| %{smart_count} days trip',
  'OverviewOffer.skippit.fees': 'Skippit fees',
  'OverviewOffer.vat': 'VAT',
  'OverviewOffer.total': 'Total',

  //
  // Messaging
  //
  [MessageStatus.SENT]: 'Sent',
  [MessageStatus.DELIVERED]: 'Delivered',
  [MessageStatus.READ]: 'Read',
  'ConversationsHistory.title': 'Messages',
  'ChatBox.input.placeholder': 'Type a message',
  'ScrollToBottom.new': 'New messages',
  'BookingDetails.title': 'Details',
  'BookingDetails.checkIn': 'Check in:',
  'BookingDetails.checkOut': 'Check out:',
  'BookingDetails.guests': 'Guests:',

  [`BusinessBookingActions.${BookingStatus.APPROVED}`]: 'Approved',
  [`BusinessBookingActions.${BookingStatus.REJECTED}`]: 'Rejected',
  [`BusinessBookingActions.${BookingStatus.CANCELED}`]: 'Canceled',
  'BusinessBookingActions.approve': 'Approve',
  'BusinessBookingActions.approve.confirm': 'You are about to approve this book request. Are you sure?',
  'BusinessBookingActions.reject': 'Reject',
  'BusinessBookingActions.reject.confirm': 'You are about to reject this book request. Are you sure?',
  'BusinessBookingActions.cancel': 'Cancel',
  'BusinessBookingActions.cancel.confirm': 'You are about to cancel this book request. Are you sure?',

  //
  // Newsletter
  //
  'newsletter.unsubscribe.success.title': 'Your email has been successfully deleted from our databases',
  'newsletter.unsubscribe.not-found.title': 'Could not find anything to delete',
  // Launch Newsletter
  'newsletter.launch.business.form.title': 'Give us your email to stay updated of our progress!',
  'newsletter.launch.business.form.types': 'Account Type',
  'newsletter.launch.business.form.types.placeholder': 'Select the accounts your interested in',
  'newsletter.launch.business.form.email': 'Email',
  'newsletter.launch.business.form.submit': 'Keep me updated',
  'newsletter.launch.business.form.success': "Thanks for registering your interest to Skippit! We'll be in touch!",
  'newsletter.launch.business.form.400': 'Something went wrong',
  'newsletter.launch.business.form.409': 'You have already registered your interest!',
  'newsletter.launch.client.form.title': 'Give us your email to stay updated of our progress!',
  'newsletter.launch.client.form.email': 'Email',
  'newsletter.launch.client.form.submit': 'Keep me updated',
  'newsletter.launch.client.form.success': "Thanks for registering your interest to Skippit! We'll be in touch!",
  'newsletter.launch.client.form.400': 'Something went wrong',
  'newsletter.launch.client.form.409': 'You have already registered your interest!',

  //
  // Legal
  //
  'legal.cookies.p1':
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  'legal.cookies.p2':
    'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.',
  'legal.privacy.p1':
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  'legal.privacy.p2':
    'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.',
  'legal.terms.p1':
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  'legal.terms.p2':
    'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.',
};
