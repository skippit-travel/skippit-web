import { RefObject, useRef, useState } from 'react';
import type Option from 'utils/types/option';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Anchor, Check, ChevronDown, Sailboat, Search, Ship } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import LicenceType from 'utils/vars/commons/licence-type';
import type { SearchOptions } from 'utils/types/search';
import { parseDateOnly } from 'utils/date';
import { useSearch, useSearchFilters } from 'hooks/search-hooks';
import PlacePicker from 'components/general/places/place-picker';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';

type Props = {
  options: SearchOptions;
};

const cellClass = 'flex min-w-0 cursor-pointer flex-col items-start gap-0.5 px-4 py-3 text-left font-sans hover:bg-tint/60';
const labelClass = 'text-xs font-semibold text-ink';
const valueClass = (filled: boolean) => `w-full truncate text-[15px] ${filled ? 'text-body' : 'text-muted'}`;
const licenceIcons: Record<string, typeof Anchor> = { [LicenceType.SAILBOAT]: Sailboat, [LicenceType.POWERBOAT]: Ship };

type ChoiceCellProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  anyLabel: string;
  icon: (value: string) => typeof Anchor;
  triggerRef?: RefObject<HTMLButtonElement | null>;
};

const ChoiceCell = ({ label, value, onChange, options, anyLabel, icon, triggerRef }: ChoiceCellProps) => (
  <DropdownMenu.Root modal={false}>
    <DropdownMenu.Trigger asChild>
      <button ref={triggerRef} type="button" className={`${cellClass} group relative col-span-2 pr-10 data-[state=open]:bg-tint/60 lg:col-span-1`}>
        <span className={labelClass}>{label}</span>
        <span className={valueClass(!!value)}>
          {options.find(option => option.value === value)?.label ?? anyLabel}
        </span>
        <ChevronDown
          className="pointer-events-none absolute right-4 bottom-3.5 size-4 text-muted transition-transform group-data-[state=open]:rotate-180"
          aria-hidden
        />
      </button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        align="start"
        sideOffset={8}
        collisionPadding={16}
        className="z-[1300] w-[max(var(--radix-dropdown-menu-trigger-width),16rem)] rounded-panel bg-white p-1.5 font-sans shadow-raised"
      >
        <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>
          {[{ value: '', label: anyLabel }, ...options].map(option => {
            const Icon = icon(option.value);
            return (
              <DropdownMenu.RadioItem
                key={option.value}
                value={option.value}
                className="group flex cursor-pointer items-center gap-3 rounded-control px-2.5 py-2 text-[15px] text-body outline-none data-[highlighted]:bg-tint data-[state=checked]:font-semibold data-[state=checked]:text-ink"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-tint text-muted group-data-[highlighted]:bg-white group-data-[state=checked]:bg-primary group-data-[state=checked]:text-white">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="flex-1">{option.label}</span>
                <DropdownMenu.ItemIndicator>
                  <Check className="size-4 text-primary" aria-hidden />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            );
          })}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>
);

const SearchWidget = ({ options }: Props) => {
  const { t } = useI18n();
  const filters = useSearchFilters(Product.SKIPPER);
  const [product, setProduct] = useState<Product>(Product.SKIPPER);
  const [dates, setDates] = useState<DateRange>([
    filters.from ? parseDateOnly(filters.from) : null,
    filters.to ? parseDateOnly(filters.to) : null,
  ]);
  const [place, setPlace] = useState<PlaceDef | null>();
  const [licenceType, setLicenceType] = useState('');
  const [category, setCategory] = useState('');
  const [guests, setGuests] = useState('');
  const [openPanel, setOpenPanel] = useState<'dates' | 'where' | null>(null);
  const licenceRef = useRef<HTMLButtonElement>(null);
  const focusLicenceOnClose = useRef(false);
  const onSearch = useSearch(product);
  const searchesSkippers = product === Product.SKIPPER;

  const onDatesChange = (next: DateRange) => {
    setDates(next);
    if (next[0] && next[1] && place === undefined) setOpenPanel('where');
  };

  const onPlaceChange = (next: PlaceDef | null) => {
    setPlace(next);
    focusLicenceOnClose.current = searchesSkippers && !!dates[0] && !!dates[1] && !licenceType;
  };

  const onWhereClosed = (event: Event) => {
    if (!focusLicenceOnClose.current) return;
    focusLicenceOnClose.current = false;
    event.preventDefault();
    licenceRef.current?.focus();
  };

  const onDatesClosed = (event: Event) => {
    if (dates[0] && dates[1] && place === undefined) event.preventDefault();
  };

  const submit = () => {
    const [from, to] = dates;
    if (searchesSkippers ? !from || !to : !!from !== !!to) return setOpenPanel('dates');
    onSearch({
      from,
      to,
      place: place?.ref,
      licenceTypes: licenceType ? [licenceType] : undefined,
      categories: category ? [category] : undefined,
      guests: guests || undefined,
    });
  };

  const products = [
    { value: Product.SKIPPER, label: t('home.search.skippers') },
    { value: Product.YACHT, label: t('home.search.yachts') },
  ];

  return (
    <div className="rounded-panel bg-white p-3 shadow-raised sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-full bg-tint p-1" role="group" aria-label={t('home.search.product')}>
          {products.map(item => (
            <button
              key={item.value}
              type="button"
              aria-pressed={product === item.value}
              onClick={() => setProduct(item.value)}
              className="cursor-pointer rounded-full px-5 py-2 font-sans text-[15px] font-semibold text-muted transition-colors aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-sm"
            >
              {item.label}
            </button>
          ))}
        </div>
        {!searchesSkippers && dates[0] ? (
          <button type="button" className="cursor-pointer text-sm font-semibold text-primary underline" onClick={() => setDates([null, null])}>
            {t('public.search.clear.dates')}
          </button>
        ) : (
          <p className="hidden text-sm text-muted md:block">{t(searchesSkippers ? 'home.search.hint' : 'home.search.yacht.hint')}</p>
        )}
      </div>
      <div
        className={`grid grid-cols-2 overflow-hidden rounded-control border border-line ${searchesSkippers ? 'lg:grid-cols-[1.4fr_1fr_1fr_1.2fr_auto]' : 'lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_1.2fr_auto]'}`}
      >
        <PlacePicker
          value={place}
          onChange={onPlaceChange}
          product={product}
          anywhere
          open={openPanel === 'where'}
          onOpenChange={open => setOpenPanel(open ? 'where' : null)}
          onCloseAutoFocus={onWhereClosed}
        >
          <button type="button" className={`${cellClass} col-span-2 border-b border-line lg:col-span-1 lg:border-r lg:border-b-0`}>
            <span className={labelClass}>{t('public.search.filters.location')}</span>
            <span className={valueClass(place !== undefined)}>
              {place === undefined ? t('home.search.where.placeholder') : (place?.name ?? t('places.anywhere'))}
            </span>
          </button>
        </PlacePicker>
        <DateRangePicker
          value={dates}
          onChange={onDatesChange}
          open={openPanel === 'dates'}
          onOpenChange={open => setOpenPanel(open ? 'dates' : null)}
          disablePast
          onCloseAutoFocus={onDatesClosed}
          className="col-span-2 grid grid-cols-2 border-b border-line lg:col-span-2 lg:border-r lg:border-b-0"
          renderTrigger={(position, text) => (
            <button type="button" className={`${cellClass} ${position === 'start' ? 'border-r border-line' : ''}`}>
              <span className={labelClass}>
                {t(position === 'start' ? 'public.search.filters.check-in' : 'public.search.filters.check-out')}
              </span>
              <span className={valueClass(!!text)}>{text ?? t(searchesSkippers || dates[0] ? 'home.search.date.placeholder' : 'public.search.any.date')}</span>
            </button>
          )}
        />
        {!searchesSkippers && (
          <label className={`${cellClass} col-span-2 border-b border-line lg:col-span-1 lg:border-r lg:border-b-0`}>
            <span className={labelClass}>{t('public.search.filters.guests')}</span>
            <input
              type="number"
              min={1}
              value={guests}
              onChange={event => setGuests(event.target.value)}
              placeholder={t('public.search.filters.guests.any')}
              className="m-0 w-full border-0 bg-transparent p-0 font-sans text-[15px] text-body outline-none placeholder:text-muted"
            />
          </label>
        )}
        {searchesSkippers ? (
          <ChoiceCell
            triggerRef={licenceRef}
            label={t('public.search.filters.licence-type')}
            value={licenceType}
            onChange={setLicenceType}
            options={options.licenceTypes}
            anyLabel={t('home.search.type.any')}
            icon={value => licenceIcons[value] ?? Anchor}
          />
        ) : (
          <ChoiceCell
            label={t('public.search.filters.boat-type')}
            value={category}
            onChange={setCategory}
            options={options.categories}
            anyLabel={t('home.search.boat-type.any')}
            icon={() => Sailboat}
          />
        )}
        <div className="col-span-2 p-1.5 lg:col-span-1">
          <button
            type="button"
            onClick={submit}
            className="flex h-full min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-control bg-primary px-6 font-sans text-[15px] font-semibold text-white hover:bg-primary-hover"
          >
            <Search className="size-[18px]" aria-hidden />
            {t('mini.search.widget.submit')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchWidget;
