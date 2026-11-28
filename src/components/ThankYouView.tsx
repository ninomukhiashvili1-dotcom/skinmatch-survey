import { ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { SKINMATCH_PRODUCT_URL } from '../data/surveyConfig';

interface ThankYouViewProps {
  onReset: () => void;
}

export function ThankYouView({ onReset }: ThankYouViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="rounded-xl border border-[#E5E2D9] bg-white p-7 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2D4739]/10 text-[#2D4739]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>

        <h1
          className="mt-6 font-serif text-2xl font-semibold text-[#1C231F] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          მადლობა მონაწილეობისთვის! თქვენი პასუხი წარმატებით ჩაიწერა.
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#4C5851]">
          თქვენი უკუკავშირი ძალიან მნიშვნელოვანია ჩვენი სტუდენტური კვლევისთვის და
          დაგვეხმარება, SkinMatch AI კიდევ უფრო მოსახერხებელი გავხადოთ ქართველი
          მომხმარებლებისთვის.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={SKINMATCH_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2D4739] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#23382D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>სცადეთ SkinMatch AI</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D8D4C9] bg-white px-5 py-2.5 text-sm font-medium text-[#3C4740] transition-colors duration-150 hover:border-[#2D4739]/40 hover:bg-[#FAF9F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 sm:w-auto"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ახალი პასუხის გაგზავნა</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
