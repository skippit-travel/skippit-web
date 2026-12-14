import useI18n from 'i18n/use-i18n';
import { Field, Form, Formik } from 'formik';
import { parseDateOnly } from 'utils/date';
import Product from 'utils/vars/product';
import { useState, ReactNode } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import LayoutDefault from 'components/layout/layout-default';
import DateRangePicker from 'components/general/inputs/date-range-picker';
import PlacePicker from 'components/general/places/place-picker';
import { usePlace } from 'hooks/use-place-search';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import { useSearch, useSearchOptions, useSearchFilters } from 'hooks/search-hooks';
import { isDatedSearch } from 'utils/helpers/search-helpers';
import type { SearchFormValues } from 'utils/types/search';

type FormValues = Omit<SearchFormValues, 'place'> & { place: PlaceDef | null; priceDated: boolean };

type Props = {
  product: Product;
  children: ReactNode;
};

const labelClass = 'mb-1.5 block text-sm font-medium text-ink';
const controlClass = 'h-11 w-full rounded-control border border-line bg-white px-3 font-sans text-[15px] text-body outline-none focus:border-focus focus:ring-3 focus:ring-focus/20';
const legendClass = 'mb-2 p-0 text-sm font-medium text-ink';
const checkboxClass = 'm-0 size-[18px] shrink-0 cursor-pointer accent-primary';

const SearchLayout = ({ product, children }: Props) => {
  const { t } = useI18n();
  const onSearch = useSearch(product);
  const filters = useSearchFilters(product);
  const options = useSearchOptions(product);
  const currentPlace = usePlace(filters.place);
  const [datesOpen, setDatesOpen] = useState(false);
  const [placeOpen, setPlaceOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchesSkippers = product === Product.SKIPPER;

  const searchedFrom = filters.from ? parseDateOnly(filters.from) : null;
  const searchedTo = filters.to ? parseDateOnly(filters.to) : null;

  const priceBasis = (dated: boolean) => (dated ? 'TRIP' : searchesSkippers ? 'FROM_PER_DAY' : 'FROM_PER_WEEK');

  const onSubmit = ({ priceDated, ...values }: FormValues) => {
    if (!searchesSkippers && !!values.from !== !!values.to) return setDatesOpen(true);
    setFiltersOpen(false);
    onSearch({ ...values, place: values.place?.ref, price: isDatedSearch(values.from, values.to) === priceDated ? values.price : ['', ''] });
  };

  return (
    <LayoutDefault title={t(`meta.search.${product}.title`)} description={t(`meta.search.${product}.description`)}>
      <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <aside className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-control border border-line bg-white font-sans text-[15px] font-semibold text-ink hover:bg-tint lg:hidden"
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
            {t('public.search.filters.toggle')}
          </button>
          <Formik<FormValues>
            initialValues={{
              sort: filters.sort ?? 'insertedAt:ASC',
              from: searchedFrom,
              to: searchedTo,
              licenceTypes: filters.licenceTypes ?? [],
              place: currentPlace ?? null,
              languages: filters.languages ?? [],
              guests: filters.guests ?? '',
              categories: filters.categories ?? [],
              price: [filters.priceFrom ?? '', filters.priceTo ?? ''],
              priceDated: isDatedSearch(searchedFrom, searchedTo),
            }}
            onSubmit={onSubmit}
            enableReinitialize
          >
            {({ values, setFieldValue, setValues }) => (
              <Form className={`mt-4 flex-col gap-5 rounded-panel border border-line p-5 lg:mt-0 lg:flex ${filtersOpen ? 'flex' : 'hidden'}`}>
                <label>
                  <span className={labelClass}>{t('public.search.sort.title')}</span>
                  <Field as="select" name="sort" className={controlClass}>
                    {options.sortBy.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </Field>
                </label>
                <DateRangePicker
                  value={[values.from ?? null, values.to ?? null]}
                  onChange={([from, to]) => {
                    if (!from === !to && isDatedSearch(from, to) !== values.priceDated) {
                      setFieldValue('price', ['', '']);
                      setFieldValue('priceDated', isDatedSearch(from, to));
                    }
                    setFieldValue('from', from);
                    setFieldValue('to', to);
                  }}
                  open={datesOpen}
                  onOpenChange={setDatesOpen}
                  disablePast
                  className="grid grid-cols-2 gap-3"
                  renderTrigger={(position, text) => (
                    <button type="button" className="cursor-pointer border-0 bg-transparent p-0 text-left font-sans">
                      <span className={labelClass}>
                        {t(position === 'start' ? 'public.search.filters.check-in' : 'public.search.filters.check-out')}
                      </span>
                      <span className={`${controlClass} flex items-center ${text ? 'text-body' : 'text-muted'}`}>
                        {text ?? t('public.search.filters.add-date')}
                      </span>
                    </button>
                  )}
                />
                {!searchesSkippers && values.from && (
                  <button
                    type="button"
                    className="-mt-2 cursor-pointer self-start text-sm font-semibold text-primary underline"
                    onClick={() => setValues({ ...values, from: null, to: null, price: values.priceDated ? ['', ''] : values.price, priceDated: false })}
                  >
                    {t('public.search.clear.dates')}
                  </button>
                )}
                <div>
                  <span className={labelClass}>{t('public.search.filters.location')}</span>
                  <PlacePicker
                    value={values.place}
                    onChange={place => setFieldValue('place', place)}
                    product={product}
                    anywhere
                    open={placeOpen}
                    onOpenChange={setPlaceOpen}
                  >
                    <button type="button" className={`${controlClass} relative flex cursor-pointer items-center pr-10 text-left`}>
                      <span className="truncate">{values.place?.name ?? t('places.anywhere')}</span>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
                    </button>
                  </PlacePicker>
                </div>
                {!searchesSkippers && (
                  <label>
                    <span className={labelClass}>{t('public.search.filters.guests')}</span>
                    <Field type="number" name="guests" min={1} step={1} placeholder={t('public.search.filters.guests.any')} className={controlClass} />
                  </label>
                )}
                {!searchesSkippers && options.categories.length > 0 && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend className={legendClass}>{t('public.search.filters.boat-type')}</legend>
                    <div className="flex flex-col gap-2">
                      {options.categories.map(option => (
                        <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                          <Field type="checkbox" name="categories" value={option.value} className={checkboxClass} />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                {searchesSkippers && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend className={legendClass}>{t('public.search.filters.licence-type')}</legend>
                    <div className="flex flex-col gap-2">
                      {options.licenceTypes.map(option => (
                        <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                          <Field type="checkbox" name="licenceTypes" value={option.value} className={checkboxClass} />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                {searchesSkippers && options.languages.length > 0 && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend className={legendClass}>{t('public.search.filters.languages')}</legend>
                    <div className="flex max-h-48 flex-col gap-2 overflow-y-auto">
                      {options.languages.map(option => (
                        <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                          <Field type="checkbox" name="languages" value={option.value} className={checkboxClass} />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                <fieldset className="m-0 border-0 p-0">
                  <legend className={legendClass}>{t(`public.search.filters.price.${priceBasis(values.priceDated)}`)}</legend>
                  <div className="grid grid-cols-2 gap-3">
                    <label>
                      <span className="mb-1 block text-xs text-muted">{t('SearchLayout.priceFrom')}</span>
                      <Field type="number" name="price.0" min={0} step={5} placeholder={t('public.search.filters.price.any')} className={controlClass} />
                    </label>
                    <label>
                      <span className="mb-1 block text-xs text-muted">{t('SearchLayout.priceTo')}</span>
                      <Field type="number" name="price.1" min={0} step={5} placeholder={t('public.search.filters.price.any')} className={controlClass} />
                    </label>
                  </div>
                </fieldset>
                <button
                  type="submit"
                  className="h-11 cursor-pointer rounded-control border-0 bg-primary font-sans text-[15px] font-semibold text-white hover:bg-primary-hover"
                >
                  {t('search.filters.submit')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFiltersOpen(false);
                    onSearch({ place: filters.place, from: searchedFrom, to: searchedTo });
                  }}
                  className="cursor-pointer self-center border-0 bg-transparent p-0 font-sans text-[15px] font-semibold text-primary hover:underline"
                >
                  {t('public.search.filters.reset')}
                </button>
              </Form>
            )}
          </Formik>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </LayoutDefault>
  );
};

export default SearchLayout;
