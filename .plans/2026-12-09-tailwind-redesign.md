# Tailwind redesign and MUI removal

Status: in progress. Layers 1 (foundation), 2 (app shell) and 3 (auth) are merged; layer 4 (search
and listings) is in review.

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
6. Messaging: chat for users and businesses.
7. Settings: personal settings, companies, payouts.
8. Business: dashboard, listings, the skipper listing wizard, availability, business bookings.
9. Admin: CRUD tables on TanStack Table, email templates, newsletter, users.
10. Cleanup: remove MUI, MUI X, Emotion, Sass, the SCSS files and the Roboto font, turn on
    Preflight, and update the agent guide.
