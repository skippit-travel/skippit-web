import { useRef, useState } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Anchor, Check, ChevronDown, Sailboat, Search, Ship } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import LicenceType from 'utils/vars/commons/licence-type';
import type Option from 'utils/types/option';
import type { SearchOptions } from 'utils/types/search';
import { parseDateOnly } from 'utils/date';
import { useSearch, useSearchFilters } from 'hooks/search-hooks';
import Combobox from 'components/general/inputs/combobox';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';

type Props = {
  options: SearchOptions;
};

const cellClass = 'flex min-w-0 cursor-pointer flex-col items-start gap-0.5 px-4 py-3 text-left font-sans hover:bg-tint/60';
const labelClass = 'text-xs font-semibold text-ink';
const valueClass = (filled: boolean) => `w-full truncate text-[15px] ${filled ? 'text-body' : 'text-muted'}`;
const licenceIcons: Record<string, typeof Anchor> = { [LicenceType.SAILBOAT]: Sailboat, [LicenceType.POWERBOAT]: Ship };

const SearchWidget = ({ options }: Props) => {
  const { t } = useI18n();
  const filters = useSearchFilters();
  const [product, setProduct] = useState<Product>(Product.SKIPPER);
  const [dates, setDates] = useState<DateRange>([
    filters.from ? parseDateOnly(filters.from as string) : null,
    filters.to ? parseDateOnly(filters.to as string) : null,
  ]);
  const [location, setLocation] = useState<Option | null>(null);
  const [licenceType, setLicenceType] = useState('');
  const [openPanel, setOpenPanel] = useState<'dates' | 'where' | null>(null);
  const licenceRef = useRef<HTMLButtonElement>(null);
  const focusLicenceOnClose = useRef(false);
  const onSearch = useSearch(product);
  const searchesSkippers = product === Product.SKIPPER;

  const onDatesChange = (next: DateRange) => {
    setDates(next);
    if (next[0] && next[1] && !location) setOpenPanel('where');
  };

  const onLocationChange = (next: Option) => {
    setLocation(next);
    focusLicenceOnClose.current = searchesSkippers && !!dates[0] && !!dates[1] && !licenceType;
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
    onSearch({ from, to, locations: location.value, licenceTypes: (searchesSkippers && licenceType) || undefined });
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
      <div
        className={`grid grid-cols-2 overflow-hidden rounded-control border border-line ${searchesSkippers ? 'lg:grid-cols-[1.4fr_1fr_1fr_1.2fr_auto]' : 'lg:grid-cols-[1.4fr_1fr_1fr_auto]'}`}
      >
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
        {searchesSkippers && (
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
              <button ref={licenceRef} type="button" className={`${cellClass} group relative col-span-2 pr-10 data-[state=open]:bg-tint/60 lg:col-span-1`}>
                <span className={labelClass}>{t('public.search.filters.licence-type')}</span>
                <span className={valueClass(!!licenceType)}>
                  {options.licenceTypes.find(option => option.value === licenceType)?.label ?? t('home.search.type.any')}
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
                <DropdownMenu.RadioGroup value={licenceType} onValueChange={setLicenceType}>
                  {[{ value: '', label: t('home.search.type.any') }, ...options.licenceTypes].map(option => {
                    const Icon = licenceIcons[option.value] ?? Anchor;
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
