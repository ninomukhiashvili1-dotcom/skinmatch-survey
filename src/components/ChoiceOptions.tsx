import { Check } from 'lucide-react';
import { OTHER_OPTION_VALUE } from '../data/surveyConfig';

interface RadioGroupProps {
  name: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  otherValue?: string;
  onOtherChange?: (val: string) => void;
  otherPlaceholder?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  otherValue = '',
  onOtherChange,
  otherPlaceholder = 'მიუთითეთ თქვენი პასუხი...',
}: RadioGroupProps) {
  return (
    <div role="radiogroup" className="space-y-2.5">
      {options.map((option) => {
        const isSelected = value === option;
        const isOther = option === OTHER_OPTION_VALUE;

        return (
          <div key={option} className="space-y-2">
            <label
              className={`flex min-h-[46px] cursor-pointer items-center gap-3.5 rounded-lg border px-4 py-3 text-sm transition-colors duration-150 sm:text-[15px] ${
                isSelected
                  ? 'border-[#2D4739] bg-[#2D4739]/[0.05] text-[#1C231F] font-medium'
                  : 'border-[#E5E2D9] bg-[#FAF9F6]/50 text-[#343F39] hover:border-[#2D4739]/40 hover:bg-[#FAF9F6]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={isSelected}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#2D4739] bg-[#2D4739]'
                    : 'border-[#B9B6AC] bg-white'
                }`}
              >
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-white" />
                )}
              </span>
              <span className="leading-snug">{option}</span>
            </label>

            {isOther && isSelected && onOtherChange && (
              <div className="pl-8">
                <input
                  type="text"
                  value={otherValue}
                  onChange={(e) => onOtherChange(e.target.value)}
                  placeholder={otherPlaceholder}
                  aria-label="სხვა პასუხის დაზუსტება"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2 text-sm text-[#1C231F] placeholder:text-[#86908A] focus:border-[#2D4739] focus:outline-none focus:ring-2 focus:ring-[#2D4739]/20"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface CheckboxGroupProps {
  name: string;
  options: string[];
  values: string[];
  onToggle: (val: string) => void;
  otherValue?: string;
  onOtherChange?: (val: string) => void;
  otherPlaceholder?: string;
}

export function CheckboxGroup({
  name,
  options,
  values,
  onToggle,
  otherValue = '',
  onOtherChange,
  otherPlaceholder = 'მიუთითეთ თქვენი პასუხი...',
}: CheckboxGroupProps) {
  return (
    <div role="group" className="space-y-2.5">
      {options.map((option) => {
        const isChecked = values.includes(option);
        const isOther = option === OTHER_OPTION_VALUE;

        return (
          <div key={option} className="space-y-2">
            <label
              className={`flex min-h-[46px] cursor-pointer items-center gap-3.5 rounded-lg border px-4 py-3 text-sm transition-colors duration-150 sm:text-[15px] ${
                isChecked
                  ? 'border-[#2D4739] bg-[#2D4739]/[0.05] text-[#1C231F] font-medium'
                  : 'border-[#E5E2D9] bg-[#FAF9F6]/50 text-[#343F39] hover:border-[#2D4739]/40 hover:bg-[#FAF9F6]'
              }`}
            >
              <input
                type="checkbox"
                name={name}
                value={option}
                checked={isChecked}
                onChange={() => onToggle(option)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
                  isChecked
                    ? 'border-[#2D4739] bg-[#2D4739] text-white'
                    : 'border-[#B9B6AC] bg-white text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span className="leading-snug">{option}</span>
            </label>

            {isOther && isChecked && onOtherChange && (
              <div className="pl-8">
                <input
                  type="text"
                  value={otherValue}
                  onChange={(e) => onOtherChange(e.target.value)}
                  placeholder={otherPlaceholder}
                  aria-label="სხვა პასუხის დაზუსტება"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2 text-sm text-[#1C231F] placeholder:text-[#86908A] focus:border-[#2D4739] focus:outline-none focus:ring-2 focus:ring-[#2D4739]/20"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
