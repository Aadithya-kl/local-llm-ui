/**
 * ThinkingEffortSelector
 *
 * Pill in the chat input that sets how much the model thinks before it answers.
 * ChatContainer shows it only for models that accept a thinking effort
 * (see utils/thinkingEffort).
 */
import { Brain, ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

import {
  THINKING_EFFORT_OPTIONS,
  isThinkingEffort,
  thinkingEffortLabel,
} from '../../utils/thinkingEffort';
import type { ThinkingEffort } from '../../utils/thinkingEffort';
import { composerChip } from './composerStyles';

interface ThinkingEffortSelectorProps {
  value: ThinkingEffort;
  onChange: (value: ThinkingEffort) => void;
  disabled?: boolean;
  /** The efforts to list; defaults to all of them */
  options?: ReadonlyArray<{ value: ThinkingEffort; label: string }>;
}

export function ThinkingEffortSelector({
  value,
  onChange,
  disabled,
  options = THINKING_EFFORT_OPTIONS,
}: ThinkingEffortSelectorProps) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            composerChip,
            // Below 448 px only the level shows, in a 44 px wide pill at least (#147)
            '@max-md:min-w-11 @max-md:px-2 @max-md:has-[>svg]:px-2'
          )}
          disabled={disabled}
          aria-label={`Thinking: ${thinkingEffortLabel(value)}`}
        >
          <Brain className="size-3.5 @max-md:hidden" aria-hidden />
          {/* The word goes when the chat input is narrower than 768 px, so the toolbar keeps one row */}
          <span className="hidden sm:inline @max-3xl:hidden">Thinking</span>
          <span className="font-medium text-foreground">{thinkingEffortLabel(value)}</span>
          <ChevronDown className="size-3 opacity-60 @max-md:hidden" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="z-[1100] w-44">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          Thinking effort
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            if (isThinkingEffort(next)) onChange(next);
          }}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} className="text-xs">
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
