import { ReactNode } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Command } from 'cmdk';
import { Check } from 'lucide-react';
import type Option from 'utils/types/option';

type Props = {
  options: Option[];
  value: Option | null;
  onChange: (value: Option) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchPlaceholder: string;
  emptyText: string;
  onCloseAutoFocus?: (event: Event) => void;
  children: ReactNode;
};

const Combobox = ({ options, value, onChange, open, onOpenChange, searchPlaceholder, emptyText, onCloseAutoFocus, children }: Props) => (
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
        <Command>
          <Command.Input
            placeholder={searchPlaceholder}
            className="mb-1.5 w-full rounded-control border border-line px-3 py-2.5 font-sans text-[15px] text-body outline-none placeholder:text-muted focus:border-primary"
          />
          <Command.List className="max-h-72 overflow-y-auto">
            <Command.Empty className="px-3 py-2.5 text-[15px] text-muted">{emptyText}</Command.Empty>
            {options.map(option => (
              <Command.Item
                key={option.value}
                value={option.label}
                onSelect={() => {
                  onChange(option);
                  onOpenChange(false);
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-control px-3 py-2.5 text-[15px] text-body data-[selected=true]:bg-tint"
              >
                {option.label}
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
