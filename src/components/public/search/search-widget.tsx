import { useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import type Option from 'utils/types/option';
import type { SearchOptions } from 'utils/types/search';
import { useSearch, useSearchFilters } from 'hooks/search-hooks';
import Combobox from 'components/general/inputs/combobox';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';

type Props = {
  options: SearchOptions;
};

const cellClass = 'flex min-w-0 cursor-pointer flex-col items-start gap-0.5 px-4 py-3 text-left font-sans hover:bg-tint/60';
const labelClass = 'text-xs font-semibold text-ink';
const valueClass = (filled: boolean) => `w-full truncate text-[15px] ${filled ? 'text-body' : 'text-muted'}`;

const SearchWidget = ({ options }: Props) => {
  const { t } = useI18n();
  const filters = useSearchFilters();
  const [product, setProduct] = useState(Product.SKIPPER);
  const [dates, setDates] = useState<DateRange>([
    filters.from ? new Date(filters.from as string) : null,
    filters.to ? new Date(filters.to as string) : null,
  ]);
  const [location, setLocation] = useState<Option | null>(null);
  const [licenceType, setLicenceType] = useState('');
  const [openPanel, setOpenPanel] = useState<'dates' | 'where' | null>(null);
  const licenceRef = useRef<HTMLSelectElement>(null);
  const focusLicenceOnClose = useRef(false);
  const onSearch = useSearch(product);

  const onDatesChange = (next: DateRange) => {
    setDates(next);
    if (next[0] && next[1] && !location) setOpenPanel('where');
  };

  const onLocationChange = (next: Option) => {
    setLocation(next);
    focusLicenceOnClose.current = !!dates[0] && !!dates[1] && !licenceType;
  };

  const onWhereClosed = (event: Event) => {
    if (!focusLicenceOnClose.current) return;
    focusLicenceOnClose.current = false;
    event.preventDefault();
    licenceRef.current?.focus();
  };

  const onDatesClosed = (event: Event) => {
    if (dates[0] && dates[1] && !location) event.preventDefault();
  };

  const submit = () => {
    const [from, to] = dates;
    if (!from || !to) return setOpenPanel('dates');
    if (!location) return setOpenPanel('where');
    onSearch({ from, to, locations: location.value, licenceTypes: licenceType || undefined });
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
        <p className="hidden text-sm text-muted md:block">{t('home.search.hint')}</p>
      </div>
      <div className="grid grid-cols-2 overflow-hidden rounded-control border border-line lg:grid-cols-[1.4fr_1fr_1fr_1.2fr_auto]">
        <Combobox
          options={options.locations}
          value={location}
          onChange={onLocationChange}
          open={openPanel === 'where'}
          onOpenChange={open => setOpenPanel(open ? 'where' : null)}
          searchPlaceholder={t('home.search.where.search')}
          emptyText={t('home.search.where.empty')}
          onCloseAutoFocus={onWhereClosed}
        >
          <button type="button" className={`${cellClass} col-span-2 border-b border-line lg:col-span-1 lg:border-r lg:border-b-0`}>
            <span className={labelClass}>{t('public.search.filters.location')}</span>
            <span className={valueClass(!!location)}>{location?.label ?? t('home.search.where.placeholder')}</span>
          </button>
        </Combobox>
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
              <span className={valueClass(!!text)}>{text ?? t('home.search.date.placeholder')}</span>
            </button>
          )}
        />
        <label className={`${cellClass} relative col-span-2 lg:col-span-1`}>
          <span className={labelClass}>{t('public.search.filters.licence-type')}</span>
          <select
            ref={licenceRef}
            value={licenceType}
            onChange={event => setLicenceType(event.target.value)}
            className={`${valueClass(!!licenceType)} cursor-pointer appearance-none border-0 bg-transparent p-0 pr-6 font-sans outline-none`}
          >
            <option value="">{t('home.search.type.any')}</option>
            {options.licenceTypes.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 bottom-3.5 size-4 text-muted" aria-hidden />
        </label>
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
