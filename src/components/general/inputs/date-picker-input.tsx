import { useId, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { DayPicker } from 'react-day-picker';
import { addYears, startOfToday, subYears } from 'date-fns';
import { CalendarDays } from 'lucide-react';
import { format } from 'utils/date';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import { dayPickerClassNames } from 'components/general/inputs/date-range-picker';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  value: Date | null;
  maxDate?: Date;
  error?: string;
  required?: boolean;
  onChange: (value: Date) => void;
  className?: string;
};

const classNames = {
  ...dayPickerClassNames,
  month_caption: 'flex h-9 items-center font-display text-base font-semibold text-ink',
  dropdowns: 'flex items-center gap-3',
  dropdown_root: 'relative inline-flex items-center',
  dropdown: 'absolute inset-0 w-full cursor-pointer opacity-0',
  caption_label: 'flex items-center gap-1 rounded-control px-2 py-1 hover:bg-tint [&>svg]:size-3.5 [&>svg]:fill-ink',
};

const DatePickerInput = ({ name, label, placeholder, value, maxDate, error, required, onChange, className }: Props) => {
  const errorId = useId();
  const [open, setOpen] = useState(false);
  const endMonth = maxDate ?? addYears(startOfToday(), 5);
  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <button
            type="button"
            name={name}
            aria-describedby={error ? errorId : undefined}
            className={`${controlClass(Boolean(error))} flex h-12 cursor-pointer items-center justify-between gap-3 text-left`}
          >
            <span className={value ? '' : 'text-muted'}>{value ? format(value, 'd MMM yyyy') : placeholder}</span>
            <CalendarDays className="size-4 shrink-0 text-muted" aria-hidden />
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={8}
            collisionPadding={16}
            className="z-[1300] rounded-panel bg-white p-4 shadow-raised"
          >
            <DayPicker
              mode="single"
              required
              captionLayout="dropdown"
              weekStartsOn={1}
              selected={value ?? undefined}
              defaultMonth={value ?? maxDate}
              startMonth={subYears(endMonth, 90)}
              endMonth={endMonth}
              disabled={maxDate ? { after: maxDate } : undefined}
              onSelect={day => {
                onChange(day);
                setOpen(false);
              }}
              classNames={classNames}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </FieldFrame>
  );
};

export default DatePickerInput;
