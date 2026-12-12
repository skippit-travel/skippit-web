import { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Command } from 'cmdk';
import { Check } from 'lucide-react';
import type Option from 'utils/types/option';

export type ComboboxOption = Option & { hint?: string };

type Props = {
  options: ComboboxOption[];
  value: Pick<Option, 'value'> | null;
  onChange: (value: ComboboxOption) => void;
  search?: { value: string; onChange: (value: string) => void };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchPlaceholder: string;
  emptyText: string;
  onCloseAutoFocus?: (event: Event) => void;
  children: ReactNode;
};

const Combobox = ({ options, value, onChange, search, open, onOpenChange, searchPlaceholder, emptyText, onCloseAutoFocus, children }: Props) => (
  <Popover.Root open={open} onOpenChange={onOpenChange}>
    <Popover.Trigger asChild>{children}</Popover.Trigger>
    <Popover.Portal>
      <Popover.Content
        align="start"
        sideOffset={8}
        collisionPadding={16}
        onCloseAutoFocus={onCloseAutoFocus}
        className="z-[1300] w-[max(var(--radix-popover-trigger-width),18rem)] rounded-panel bg-white p-1.5 font-sans shadow-raised"
      >
        <Command shouldFilter={!search}>
          <Command.Input
            value={search?.value}
            onValueChange={search?.onChange}
            placeholder={searchPlaceholder}
            className="mb-1.5 w-full rounded-control border border-line px-3 py-2.5 font-sans text-[15px] text-body outline-none placeholder:text-muted focus:border-focus"
          />
          <Command.List className="max-h-72 overflow-y-auto">
            <Command.Empty className="px-3 py-2.5 text-[15px] text-muted">{emptyText}</Command.Empty>
            {options.map(option => (
              <Command.Item
                key={option.value}
                value={search ? option.value : option.label}
                onSelect={() => {
                  onChange(option);
                  onOpenChange(false);
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-control px-3 py-2.5 text-[15px] text-body data-[selected=true]:bg-tint"
              >
                <span className="min-w-0">
                  <span className="block truncate">{option.label}</span>
                  {option.hint && <span className="block truncate text-sm text-muted">{option.hint}</span>}
                </span>
                {value?.value === option.value && <Check className="size-4 text-primary" aria-hidden />}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
);

export default Combobox;
