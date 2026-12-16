import { useState, ReactNode } from 'react';
import { Field, Form, FormikProvider, useFormik } from 'formik';
import { ArrowDownUp, CalendarDays, ChevronDown, MapPin, Sailboat, ShipWheel, SlidersHorizontal, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import Product from 'utils/vars/product';
import ROUTES from 'utils/vars/routes';
import SortBy from 'utils/vars/commons/sort-by';
import LayoutDefault from 'components/layout/layout-default';
import DateRangePicker, { type DateRange } from 'components/general/inputs/date-range-picker';
import PlacePicker from 'components/general/places/place-picker';
import { usePlace } from 'hooks/use-place-search';
import { useSearch, useSearchOptions, useSearchFilters } from 'hooks/search-hooks';
import { isDatedSearch } from 'utils/helpers/search-helpers';
import type Option from 'utils/types/option';

type Props = {
  product: Product;
  children: ReactNode;
};

const chipClass =
  'flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-control border border-line px-2.5 text-sm font-bold text-ink hover:bg-tint aria-expanded:bg-tint sm:gap-2 sm:px-4 sm:text-[15px]';
const controlClass =
  'h-11 w-full rounded-control border border-line bg-white px-3 text-[15px] text-body outline-none focus:border-focus focus:ring-3 focus:ring-focus/20';
const labelClass = 'mb-2 block font-bold text-ink';

const Choices = ({ title, name, options }: { title: string; name: string; options: Option[] }) => (
  <fieldset>
    <legend className={labelClass}>{title}</legend>
    <div className="flex max-h-44 flex-col gap-2 overflow-y-auto">
      {options.map(option => (
        <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[15px]">
          <Field type="checkbox" name={name} value={option.value} className="size-[18px] shrink-0 cursor-pointer accent-primary" />
          {option.label}
        </label>
      ))}
    </div>
  </fieldset>
);

const SearchLayout = ({ product, children }: Props) => {
  const { t, formatDate } = useI18n();
  const { query } = useRouter();
  const onSearch = useSearch(product);
  const filters = useSearchFilters(product);
  const options = useSearchOptions(product);
  const [placeOpen, setPlaceOpen] = useState(false);
  const [datesOpen, setDatesOpen] = useState(false);
  const [draftDates, setDraftDates] = useState<DateRange | null>(null);
  const [panel, setPanel] = useState<string | null>(null);
  const skippers = product === Product.SKIPPER;
  const searchedFrom = filters.from ? parseDateOnly(filters.from) : null;
  const searchedTo = filters.to ? parseDateOnly(filters.to) : null;
  const initialValues = {
    sort: filters.sort ?? SortBy.DEFAULT,
    from: searchedFrom,
    to: searchedTo,
    licenceTypes: filters.licenceTypes ?? [],
    place: filters.place,
    languages: filters.languages ?? [],
    guests: filters.guests ?? '',
    categories: filters.categories ?? [],
    price: [filters.priceFrom ?? '', filters.priceTo ?? ''],
  };

  const form = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: values => {
      setPanel(null);
      onSearch(values);
    },
  });
  const { values } = form;
  const selectedPlace = usePlace(values.place);
  const currentPlace = usePlace(filters.place);
  const dated = isDatedSearch(values.from, values.to);
  const priceBasis = dated ? 'TRIP' : skippers ? 'FROM_PER_DAY' : 'FROM_PER_WEEK';
  const update = (patch: Partial<typeof initialValues>) => {
    const next = { ...values, ...patch };
    if (panel) form.setValues(next);
    else onSearch(next);
  };
  const onDatesChange = ([from, to]: DateRange) => {
    if (!!from !== !!to) return setDraftDates([from, to]);
    setDraftDates(null);
    update({ from, to, price: isDatedSearch(from, to) === dated ? values.price : ['', ''] });
  };

  const boatTypes = skippers ? options.licenceTypes : options.categories;
  const typeLabel = t(skippers ? 'public.search.filters.licence-type' : 'public.search.filters.boat-type');
  const groups = [
    { name: 'guests', label: t('public.search.filters.guests'), active: !!values.guests, show: !skippers },
    { name: 'types', label: typeLabel, active: !!(skippers ? values.licenceTypes : values.categories).length, show: !!boatTypes.length },
    {
      name: 'languages',
      label: t('public.search.filters.languages'),
      active: !!values.languages.length,
      show: skippers && !!options.languages.length,
    },
    { name: 'price', label: t('public.search.filters.price.label'), active: values.price.some(price => price !== ''), show: true },
  ].filter(group => group.show);
  const onTogglePanel = (name: string) => {
    if (panel !== name) return setPanel(name);
    form.resetForm();
    setPanel(null);
  };
  const sharedQuery = {
    ...(filters.from && { from: filters.from, to: filters.to }),
    ...(filters.place && { place: filters.place }),
  };
  const tabs = [
    { value: Product.YACHT, label: t('home.search.yachts'), Icon: Sailboat },
    { value: Product.SKIPPER, label: t('home.search.skippers'), Icon: ShipWheel },
  ];
  const dateLabel =
    values.from && values.to ? `${formatDate(values.from, 'd MMM')} – ${formatDate(values.to, 'd MMM')}` : t('public.search.any.date');

  return (
    <LayoutDefault title={t(`meta.search.${product}.title`)} description={t(`meta.search.${product}.description`)}>
      <FormikProvider value={form}>
        <Form className="mb-6">
          <div className="flex items-center justify-between gap-3">
            <nav aria-label={t('home.search.product')} className="flex gap-6">
              {tabs.map(({ value, label, Icon }) => (
                <Link
                  key={value}
                  href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(value), query: product === value ? query : sharedQuery }}
                  aria-current={product === value ? 'page' : undefined}
                  className="flex items-center gap-2 border-b-[3px] border-transparent py-2.5 font-bold text-muted hover:text-ink aria-[current=page]:border-primary aria-[current=page]:text-ink"
                >
                  <Icon size={20} aria-hidden />
                  {label}
                </Link>
              ))}
            </nav>
            <label className="relative flex h-11 items-center gap-2 rounded-control px-2 text-sm text-muted hover:bg-tint focus-within:ring-2 focus-within:ring-focus sm:px-3 sm:text-[15px]">
              <ArrowDownUp size={18} className="sm:hidden" aria-hidden />
              <span className="sr-only sm:not-sr-only">{t('public.search.sort.title')}</span>
              <span aria-hidden className="hidden sm:inline">
                {options.sortBy.find(option => option.value === values.sort)?.label}
              </span>
              <ChevronDown size={16} className="hidden sm:block" aria-hidden />
              <select
                className="absolute inset-0 w-full cursor-pointer opacity-0"
                name="sort"
                value={values.sort}
                onChange={event => update({ sort: event.target.value })}
              >
                {options.sortBy.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <h1 className="my-4 font-display text-3xl font-semibold tracking-tight text-ink sm:mt-5 sm:text-4xl">
            {currentPlace ? t(`public.search.title.${product}.place`, { place: currentPlace.name }) : t(`public.search.title.${product}`)}
          </h1>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <PlacePicker
              value={selectedPlace ?? null}
              onChange={place => update({ place: place?.ref })}
              product={product}
              anywhere
              open={placeOpen}
              onOpenChange={setPlaceOpen}
            >
              <button type="button" className={`${chipClass} max-w-48`}>
                <MapPin size={17} className="shrink-0" aria-hidden />
                <span className="sr-only">{t('public.search.filters.location')}</span>
                <span className="truncate">{selectedPlace?.name ?? t('places.anywhere')}</span>
              </button>
            </PlacePicker>
            <div className="flex items-center">
              <DateRangePicker
                singleTrigger
                value={draftDates ?? [values.from, values.to]}
                onChange={onDatesChange}
                open={datesOpen}
                onOpenChange={open => {
                  setDatesOpen(open);
                  if (!open) setDraftDates(null);
                }}
                disablePast
                renderTrigger={() => (
                  <button
                    type="button"
                    className={`${chipClass} ${dated ? 'rounded-r-none border-r-0' : ''}`}
                    title={
                      values.from && values.to
                        ? `${formatDate(values.from, 'd MMM yyyy')} – ${formatDate(values.to, 'd MMM yyyy')}`
                        : undefined
                    }
                  >
                    <CalendarDays size={17} aria-hidden />
                    {dateLabel}
                  </button>
                )}
              />
              {dated && (
                <button
                  type="button"
                  className="flex h-11 w-9 cursor-pointer items-center justify-center rounded-r-control border border-line text-muted hover:bg-tint"
                  aria-label={t('public.search.clear.dates')}
                  onClick={() => onDatesChange([null, null])}
                >
                  <X size={16} aria-hidden />
                </button>
              )}
            </div>
            {groups.map(group => (
              <button
                key={group.name}
                type="button"
                aria-expanded={panel === group.name}
                className={`${chipClass} hidden lg:flex ${group.active ? 'bg-tint' : ''}`}
                onClick={() => onTogglePanel(group.name)}
              >
                {group.name === 'guests' && values.guests
                  ? t('yacht.capacity.guests', { smart_count: Number(values.guests) })
                  : group.label}
              </button>
            ))}
            <button type="button" onClick={() => onTogglePanel('all')} aria-expanded={panel === 'all'} className={`${chipClass} ml-auto`}>
              <SlidersHorizontal size={17} aria-hidden />
              <span className={dated ? 'sr-only min-[448px]:not-sr-only' : 'sr-only min-[380px]:not-sr-only'}>{t('public.search.filters.toggle')}</span>
              {groups.some(group => group.active) && <span className="size-2 rounded-full bg-primary" aria-hidden />}
            </button>
          </div>
          {panel && (
            <div className="mt-4 rounded-panel border border-line p-5">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {!skippers && (panel === 'all' || panel === 'guests') && (
                  <label>
                    <span className={labelClass}>{t('public.search.filters.guests')}</span>
                    <Field
                      type="number"
                      name="guests"
                      min={1}
                      step={1}
                      placeholder={t('public.search.filters.guests.any')}
                      className={controlClass}
                    />
                  </label>
                )}
                {!!boatTypes.length && (panel === 'all' || panel === 'types') && (
                  <Choices name={skippers ? 'licenceTypes' : 'categories'} title={typeLabel} options={boatTypes} />
                )}
                {skippers && !!options.languages.length && (panel === 'all' || panel === 'languages') && (
                  <Choices name="languages" title={t('public.search.filters.languages')} options={options.languages} />
                )}
                {(panel === 'all' || panel === 'price') && (
                  <fieldset>
                    <legend className={labelClass}>{t(`public.search.filters.price.${priceBasis}`)}</legend>
                    <div className="grid grid-cols-2 gap-3">
                      {['SearchLayout.priceFrom', 'SearchLayout.priceTo'].map((key, index) => (
                        <label key={key}>
                          <span className="mb-1 block text-sm text-muted">{t(key)}</span>
                          <Field
                            type="number"
                            name={`price.${index}`}
                            min={0}
                            step={5}
                            placeholder={t('public.search.filters.price.any')}
                            className={controlClass}
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-end gap-5 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => {
                    form.resetForm();
                    setPanel(null);
                    onSearch({ place: filters.place, from: searchedFrom, to: searchedTo });
                  }}
                  className="cursor-pointer font-bold text-ink underline"
                >
                  {t('public.search.filters.reset')}
                </button>
                <button
                  type="submit"
                  className="h-11 cursor-pointer rounded-control bg-primary px-6 font-bold text-white hover:bg-primary-hover"
                >
                  {t('search.filters.submit')}
                </button>
              </div>
            </div>
          )}
        </Form>
      </FormikProvider>
      {children}
    </LayoutDefault>
  );
};

export default SearchLayout;
