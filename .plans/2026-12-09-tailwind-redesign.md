# Tailwind redesign and MUI removal

Status: in progress. Layers 1 to 9 are merged; layer 10 (cleanup) is in review.

## Objective

Restyle the whole app in Tailwind with a new visual design, and remove MUI, Emotion, Sass and
every SCSS module. Users see the new design all at once: the work ships as a stack of PRs that is
merged and deployed together.

## Design direction: "Open water"

Calm and photo-led. Greek sea photography carries the feeling; the interface stays quiet.

- Colors, named by their job so the palette can follow the upcoming logo by changing only the
  values:
  - `primary` `#1A817B` for actions (4.7:1 with white text), with `primary-hover` `#177570`. It
    continues today's teal.
  - `ink` `#08394F` for headings and dark surfaces, with `ink-hover` `#0B4A66`.
  - `tint` `#E8F1F0` for tinted surfaces, plus `tint-strong` `#D6E6E4`.
  - `body` `#1F3440` for body text, `muted` `#6A7F86` for secondary text, `line` `#D5E1E0` for
    borders.
  - `danger` `#B42318` for error text and borders (6.6:1 with white), on `danger-tint` `#FDF0EE`
    behind error messages.
  - When the palette changes, `primary` must keep at least 4.5:1 contrast with white text. A
    bright logo color that fails this goes into the logo and small highlights, and `primary`
    takes a darker shade of it.
- Type: Bricolage Grotesque for headings (large, tight, with its optical size axis) and
  Instrument Sans for body and UI.
- Shape: 12px corners on panels, 8px on controls, pill corners only on segmented switches.
- Home is "search first": a short headline and the search panel open the page on a Foam band,
  and photo tiles of the departure marinas start right below. There is no full-screen hero photo.
- Search results: a filter panel on the left and two-column skipper tiles with a large photo.
- Yacht page: a photo mosaic, content on the left, and a booking panel on the right that stays in
  view (a bottom bar on phones).
- Left-aligned text, no decoration beyond photography, and motion only where it shows a change
  of state.

## Technical decisions

- The Tailwind theme holds the design tokens directly. The current mapping onto the SCSS variables
  and the custom breakpoint names goes away, because no component uses Tailwind yet. Tailwind's
  default color palette is removed so only design colors exist. Default spacing, type sizes and
  breakpoints (`sm`, `md`, `lg`, `xl`) stay.
- Fonts are loaded with `next/font` in `_app.tsx` and exposed as CSS variables, so they are served
  from the app itself.
- Preflight stays off and utilities stay unlayered until MUI is gone. The last layer turns on
  Preflight and replaces `global.scss`.
- Interactive parts (Dialog, Menu, Select, Tabs, Popover) use Radix UI primitives styled with
  Tailwind. Dates use react-day-picker, icons lucide-react, and the admin tables TanStack Table.
  Each component and dependency arrives in the first layer that uses it.
- Formik stays. The fields in `components/general/fields/` keep their props and switch their
  markup to the new components.

## Layers

Each layer is one PR in a `gh stack`. Every layer passes lint, typecheck, test and build, and each
screen it touches is checked in the running app at desktop and phone widths.

1. Foundation: this plan, the theme tokens and the fonts. No visible change.
2. App shell: header, footer, default layout, page titles and the home page.
   - The header scrolls with the page, as in the mockup, instead of staying fixed.
   - Home marina tiles come from the active locations. A location shows a photo once its code is
     added to `MARINA_PHOTOS` in `marina-tiles.tsx` with an image in `public/img`; until then it
     shows a plain tile. The photo mosaic is used only when the first tile has a photo.
   - The "Where" field filters as you type (cmdk), since the number of locations can grow.
   - Dropped: the empty "Planner" tab, the lorem-ipsum info banners, the "crew you can hire"
     section (guests can only search skippers) and the footer social links (both pointed at the
     Facebook home page).
3. Auth: login, sign-up (page and modal), forgot password, email verification, upload photo.
   - Every auth screen shares one layout: the form on the left and a sea photo on the right from
     `lg` up; phones show only the form.
   - `TextField` and `CheckboxField` switch to Tailwind for every screen that uses them. MUI-only
     props are gone (`variant`, `slotProps`); `maxLength`, `multiline` and `minRows` stay.
   - The sign-up dialog uses Radix Dialog and offers two choices: book a skipper, or sign up as a
     skipper.
   - Fixed on the way: a wrong password showed the raw key `auth.login.403`, and the photo step
     showed "Continue" before any photo was uploaded, because the backend answers with an empty
     image instead of nothing.
4. Search and listings: search pages, skipper and yacht pages, the availability widgets.
   - Search results are photo tiles with the name, one line of details and the total price. The
     filters sit in a sticky panel from `lg` up and behind a "Filters" button on phones.
   - The price slider becomes two number boxes (min and max), and every filter applies on "Show
     results", as before.
   - Skipper and yacht pages share one layout: a photo mosaic with "Show all photos" (the
     lightbox stays), the details on the left and the booking panel on the right from `lg` up. On
     phones the panel becomes a bar fixed to the bottom with the price, the dates and the button.
   - The booking calendar is the shared `DateRangePicker`, which now greys out unavailable days.
   - The compact teasers (`BusinessProfileTeaser`, `YachtTeaser`) leave the search pages but stay
     for bookings and messaging until those layers.
5. Bookings and payments: booking flow, success pages, trips, bank payment.
   - The skipper and yacht request pages share one component and the product page layout: trip
     facts, message, cancellation policy and the request button on the left, the price card on the
     right from `lg` up and on top on phones.
   - One compact product summary (photo, name, one line) replaces the skipper and yacht teasers in
     the price card, booking details and the messaging panel.
   - Booking and payment statuses show as badges, colored with the existing tokens: no success or
     warning colors are added.
   - Booking details (trips and business bookings) show the real request date and the payment
     status. The fake "Total amount paid: Yes", the payment date (it showed the check-in date) and
     the dead "Download invoice" link are gone.
   - The payment page shows an error message instead of a blank page or a browser alert when
     Braintree fails.
6. Messaging: chat for users and businesses.
   - Three panes from `xl` up (conversations, chat, booking), two from `lg` (the booking opens as
     a side sheet from a "Booking" button), and one on phones: the list at `/messages`, the chat at
     `/messages/{id}` with a back button.
   - Opening Messages no longer jumps to the first conversation, so the list works on phones. Wide
     screens show "Select a conversation" until one is picked.
   - The booking panel shows the status badges, the product summary, the trip facts, the price,
     the approve, reject and cancel actions for the business, and a link to the booking page.
   - One `Avatar` component replaces the messaging and booking avatars.
7. Settings: personal settings, companies, payouts.
   - Every settings page shares one layout: the breadcrumb, the page title and a narrow column.
     The breadcrumb is restyled for every page that uses it.
   - Personal details are rows with an "Edit" link that opens the form in place. The password row
     shows when it was last changed.
   - Companies and bank accounts share one list with a delete button per item and an empty state.
   - The company form groups its fields in titled sections. The skipper listing wizard uses the
     same fields, so it changes too.
   - The country select, the phone field and the delete confirmation stay on MUI until layer 8,
     which owns the rest of their users.
   - Validation messages go through translations. Fixed on the way: the company form showed raw
     keys for most of its errors.
8. Business: dashboard, listings, the skipper listing wizard, availability, business bookings.
   - The shared select, multi-select, date picker, phone field, modal and confirm dialog are
     rebuilt for every screen that uses them, admin included. Single selects are native `<select>`
     elements; multi-selects are a searchable checkbox list in a popover, which also replaces the
     profile editor's MUI autocomplete. The date picker has month and year dropdowns. The phone
     field keeps `react-phone-input-2` with its plain theme.
   - `TextInput` and `NumberInput` stay on MUI until layer 9: only admin screens use them now.
   - The wizard is a focused page: a top bar with Cancel and "Save & exit", the steps as a sidebar
     from `lg` up and a numbered row on phones, one column, and a footer pinned to the bottom
     with Back and Next. Next still saves a draft and moves on; the step marker shows "!" for a
     step with errors.
   - The regions and area groups sections had the same title; regions now has its own.
   - The listing editor reuses the settings rows from layer 7.
   - The dashboard showed the same bookings list as the bookings page, so it now re-exports that
     page. Pending bookings show Approve and Reject buttons instead of a status menu.
   - Fixed on the way: the identity card dialog never showed its "required" errors, the listing
     bio placeholder was lorem ipsum, and cancelling a listing confirmation left an unhandled
     promise rejection.
   - Not covered by any layer yet: the legal pages and the newsletter landing pages still use MUI
     and SCSS. They move in layer 9 with the admin screens.
9. Admin: CRUD tables on TanStack Table, email templates, newsletter, users, plus the legal pages
   and the public newsletter pages.
   - `DataTable` is built on TanStack Table and keeps the DataGrid features we used: a search box,
     sorting by column and pages of 15 rows. `CrudTable` adds and edits a row in a dialog with the
     shared Formik fields, then saves it at once: the extra "save this record?" step is gone.
     Deleting asks first, as before.
   - Admin pages share a sidebar (a scrolling row on phones) and the page title.
   - The email template editor has one tab per language (Radix Tabs) and marks tabs with errors.
   - Deleting availabilities and email templates now asks for confirmation.
   - The legal pages share one article layout; the public newsletter pages reuse the auth layout.
   - Fixed on the way: the newsletter sign-up pages always failed (they sent `accountTypes`, the
     backend expects `crewTypes`), "New template" ignored the chosen event, a template saved
     with an empty body showed no error, the admin areas page could not show disabled area
     groups, and a select with an unknown value showed its first option instead of the
     placeholder.
10. Cleanup: remove MUI, MUI X, Emotion, Sass, the SCSS files and the Roboto font, turn on
    Preflight, and update the agent guide.
    - Preflight sits in the `base` layer, so the unlayered stylesheets of the phone input, the
      lightbox and the payment drop-in still win over it. It replaces `global.scss`; the page text
      color becomes `body`.
    - Toasts keep notistack but render one Tailwind component: a white panel with an icon per
      variant and a close button. The loading overlay becomes a spinner in `primary`, still shown
      after 200 ms. The not-found image scales to the page width.
    - The unused date-range, price-range, price and numeric-format inputs are deleted, with
      `react-number-format`.
