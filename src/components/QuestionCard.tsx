import { AlertCircle } from 'lucide-react';
import type { ReactNode } from 'react';

interface QuestionCardProps {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  error?: string;
  children: ReactNode;
}

export function QuestionCard({
  id,
  number,
  title,
  subtitle,
  error,
  children,
}: QuestionCardProps) {
  return (
    <section
      data-question-id={id}
      aria-labelledby={`question-title-${id}`}
      className={`rounded-xl border bg-white p-5 transition-colors duration-150 sm:p-7 ${
        error
          ? 'border-[#B43C2E]'
          : 'border-[#E5E2D9] focus-within:border-[#2D4739]/45'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2D4739] tabular-nums">
            <span>კითხვა {number}</span>
            <span aria-hidden="true" className="text-[#8E9891]">
              /
            </span>
            <span className="font-normal text-[#5C6861]">სავალდებულო</span>
          </div>

          <h2
            id={`question-title-${id}`}
            className="text-base font-semibold leading-snug text-[#1C231F] sm:text-[17px]"
          >
            {title}
            <span className="ml-1 text-[#B43C2E]" aria-hidden="true">
              *
            </span>
          </h2>

          {subtitle && (
            <p className="text-sm leading-relaxed text-[#5C6861]">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="mt-5">{children}</div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg bg-[#FDF3F2] px-3.5 py-2.5 text-sm text-[#9B2C20]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </section>
  );
}
