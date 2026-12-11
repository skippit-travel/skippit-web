import { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { DayPicker, DateRange as DayPickerRange, Matcher } from 'react-day-picker';
import { startOfToday } from 'date-fns';
import useI18n from 'i18n/use-i18n';

export type DateRange = [Date | null, Date | null];

type Props = {
  value: DateRange;
  onChange: (value: DateRange) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  renderTrigger: (position: 'start' | 'end', text: string | null) => ReactNode;
  disablePast?: boolean;
  isDayDisabled?: (day: Date) => boolean;
  singleTrigger?: boolean;
  className?: string;
  onCloseAutoFocus?: (event: Event) => void;
};

export const dayPickerClassNames = {
  root: 'relative font-sans text-body',
  months: 'flex gap-8',
  month: 'flex flex-col gap-3 [&:nth-child(3)]:hidden md:[&:nth-child(3)]:flex',
  month_caption: 'flex h-9 items-center justify-center font-display text-base font-semibold text-ink',
  nav: 'absolute inset-x-0 top-0 z-10 flex justify-between',
  button_previous: 'flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-tint disabled:cursor-default disabled:opacity-30',
  button_next: 'flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-tint disabled:cursor-default disabled:opacity-30',
  chevron: 'size-4 fill-ink',
  month_grid: 'border-collapse',
  weekday: 'size-10 text-xs font-medium text-muted',
  day: 'p-0 text-center',
  day_button:
    'size-10 cursor-pointer rounded-full font-sans text-sm text-body hover:bg-tint-strong focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-default disabled:hover:bg-transparent',
  today: '[&>button]:font-bold [&>button]:text-primary',
  selected: '[&>button]:bg-primary [&>button]:!text-white [&>button]:hover:bg-primary-hover',
  range_start: 'rounded-l-full bg-tint',
  range_end: 'rounded-r-full bg-tint',
  range_middle: 'bg-tint [&>button]:rounded-none [&>button]:!bg-transparent [&>button]:!text-body [&>button]:hover:!bg-tint-strong',
  disabled: '[&>button]:!font-normal [&>button]:!text-muted/40 [&>button]:line-through',
  outside: 'invisible',
};

const DateRangePicker = ({
  value: [start, end],
  onChange,
  open,
  onOpenChange,
  renderTrigger,
  disablePast = false,
  isDayDisabled,
  singleTrigger = false,
  className = '',
  onCloseAutoFocus,
}: Props) => {
  const { formatDate, dateLocale } = useI18n();
  const disabled: Matcher[] = [];
  if (disablePast) disabled.push({ before: startOfToday() });
  if (isDayDisabled) disabled.push(isDayDisabled);

  const onSelect = (range: DayPickerRange | undefined, clickedDay: Date) => {
    if (start && end) {
      onChange([clickedDay, null]);
      return;
    }
    const next: DateRange = [range?.from ?? null, range?.to ?? null];
    if (next[0] && next[1]) onOpenChange(false);
    onChange(next);
  };

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Anchor className={className}>
        <Popover.Trigger asChild>{renderTrigger('start', start && formatDate(start, 'd MMM yyyy'))}</Popover.Trigger>
        {!singleTrigger && <Popover.Trigger asChild>{renderTrigger('end', end && formatDate(end, 'd MMM yyyy'))}</Popover.Trigger>}
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className="z-[1300] rounded-panel bg-white p-4 shadow-raised"
          onOpenAutoFocus={event => event.preventDefault()}
          onCloseAutoFocus={onCloseAutoFocus}
        >
          <DayPicker
            mode="range"
            locale={dateLocale}
            min={1}
            numberOfMonths={2}
            weekStartsOn={1}
            selected={{ from: start ?? undefined, to: end ?? undefined }}
            onSelect={onSelect}
            defaultMonth={start ?? undefined}
            disabled={disabled}
            startMonth={disablePast ? startOfToday() : undefined}
            classNames={dayPickerClassNames}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default DateRangePicker;
