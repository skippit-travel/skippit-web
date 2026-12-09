# Brand colors and type from the new logo

Status: done.

## Objective

Move the Tailwind redesign ("Open water") from its placeholder teal onto the colors and type of
the new Skippit logo and brand guide, and show the logo itself in the app.

## Brand inputs

- Logo files: a scarlet whale mark with a sky-blue eye, and the "skippit" wordmark. The SVG files
  fill them with `#F24105` and `#81B5FF`.
- Brand guide colors: scarlet `#FF2400`, sky blue `#71B6FF`, cream `#FFFDEE`, white and black.
  The guide's values differ slightly from the logo files; the app follows the logo files, which
  are what users see in the header.
- Brand guide type: Montserrat Semibold (primary) and Avenir Next (secondary).

## Design

The logo maps onto the existing color jobs, so components keep their class names and only the
theme values change:

- `primary` (actions) is the logo's scarlet, darkened to `#CC3604` so white button text keeps
  5.1:1 contrast; `primary-hover` `#B02E02`. The bright scarlet stays in the logo.
- `ink` (headings, dark surfaces) is `#0F1B2D`, the guide's black pulled toward the logo's blue
  so it sits well with the sky tints; `ink-hover` `#1D2F47`.
- `tint` and `tint-strong` (tinted surfaces, hovers, selections) are light shades of the logo's
  sky blue: `#EBF4FF` and `#D7E8FF`.
- `body` `#222B38`, `muted` `#5F6B7A` (4.9:1 on `tint`), `line` `#DAE2EC`: cool neutrals that
  follow `ink`.
- A new `focus` color, `#2E7BD6`, a deeper shade of the logo's sky blue, takes over the input
  borders, rings and outlines that showed focus in `primary`: a scarlet ring read as an error.
- `danger` moves to a crimson `#B4123C` on `#FDEEF2`, so errors no longer look like the scarlet
  actions.
- Cream is not used as a surface: next to white it is too faint to read as a band. It stays a
  print and dark-background color in the brand guide.
- Success and done states that used `primary` would now read as errors in scarlet. They move to
  `ink`: the "success" booking badge becomes solid `ink` with white text, finished steps of the
  listing wizard get an `ink` marker, and the success toast an `ink` icon.
- Type: Montserrat for headings (`font-display`), at semibold as the guide asks. Avenir Next is
  not free to embed, so body and UI text (`font-sans`) use Nunito Sans, its closest open
  counterpart. Both load through `next/font`.
- The header and the listing wizard show the logo instead of the "Skippit" text: the whale mark
  beside the wordmark, in one SVG (`public/img/logo.svg`). The brand files only offer the stacked
  lock-up, which is too small to read at header height, so the mark sits on the wordmark's
  baseline, about as tall as its ascenders. On phones the business header shows only the mark
  (`public/img/logo-mark.svg`): with the business links and the account menu, the full logo does
  not fit a 375 px screen. The favicon is the whale mark.

## Verification

Lint, typecheck, tests and build, and the home, search, profile, booking, messaging, settings,
wizard and admin screens checked in the running app before and after.
