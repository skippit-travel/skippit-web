import { useId, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Command } from 'cmdk';
import { Check, ChevronDown } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import type { OptionValue, SelectOption } from 'components/general/inputs/select-input';

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: OptionValue[];
  error?: string;
  required?: boolean;
  allOption?: boolean;
  onChange: (value: OptionValue[]) => void;
  onBlur?: () => void;
  className?: string;
};

const MultiSelectInput = ({ name, label, placeholder, options, value = [], error, required, allOption, onChange, onBlur, className }: Props) => {
  const { t } = useI18n();
  const errorId = useId();
  const [open, setOpen] = useState(false);
  const selected = options.filter(option => value.includes(option.value));
  const isAllSelected = options.length > 0 && selected.length === options.length;

  const toggle = (optionValue: OptionValue) =>
    onChange(value.includes(optionValue) ? value.filter(item => item !== optionValue) : [...value, optionValue]);

  const itemClass = 'flex cursor-pointer items-center gap-3 rounded-control px-3 py-2.5 text-[15px] text-body data-[selected=true]:bg-tint';
  const checkClass = (checked: boolean) =>
    `flex size-[18px] shrink-0 items-center justify-center rounded border ${checked ? 'border-primary bg-primary text-white' : 'border-line bg-white'}`;

  return (
    <FieldFrame label={label} required={required} error={error} errorId={errorId} className={className}>
      <Popover.Root
        open={open}
        onOpenChange={next => {
          setOpen(next);
          if (!next) onBlur?.();
        }}
      >
        <Popover.Trigger asChild>
          <button
            type="button"
            name={name}
            aria-describedby={error ? errorId : undefined}
            className={`${controlClass(Boolean(error))} flex min-h-12 cursor-pointer items-center gap-2 py-2 pr-10 text-left relative`}
          >
            {selected.length === 0 && <span className="text-muted">{placeholder}</span>}
            {selected.length > 0 && (
              <span className="flex flex-wrap gap-1.5">
                {isAllSelected && allOption
                  ? <span className="rounded-full bg-tint px-2.5 py-0.5 text-sm font-medium text-ink">{t('options.all')}</span>
                  : selected.map(option => (
                    <span key={option.value} className="rounded-full bg-tint px-2.5 py-0.5 text-sm font-medium text-ink">{option.label}</span>
                  ))}
              </span>
            )}
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={8}
            collisionPadding={16}
            className="z-[1300] w-[max(var(--radix-popover-trigger-width),18rem)] rounded-panel bg-white p-1.5 font-sans shadow-raised"
          >
            <Command>
              <Command.Input
                placeholder={t('options.search')}
                className="mb-1.5 w-full rounded-control border border-line px-3 py-2.5 font-sans text-[15px] text-body outline-none placeholder:text-muted focus:border-primary"
              />
              <Command.List className="max-h-72 overflow-y-auto">
                <Command.Empty className="px-3 py-2.5 text-[15px] text-muted">{t('options.empty')}</Command.Empty>
                {allOption && (
                  <Command.Item
                    value={t('options.all')}
                    onSelect={() => onChange(isAllSelected ? [] : options.map(option => option.value))}
                    className={itemClass}
                  >
                    <span className={checkClass(isAllSelected)}>{isAllSelected && <Check className="size-3.5" aria-hidden />}</span>
                    {t('options.all')}
                  </Command.Item>
                )}
                {options.map(option => {
                  const checked = value.includes(option.value);
                  return (
                    <Command.Item key={option.value} value={option.label} onSelect={() => toggle(option.value)} className={itemClass}>
                      <span className={checkClass(checked)}>{checked && <Check className="size-3.5" aria-hidden />}</span>
                      {option.label}
                    </Command.Item>
                  );
                })}
              </Command.List>
            </Command>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </FieldFrame>
  );
};

export default MultiSelectInput;
