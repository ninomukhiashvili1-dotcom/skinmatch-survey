import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SKINMATCH_PRODUCT_URL } from '../data/surveyConfig';

const HERO_IMAGE_SRC = '/src/assets/images/botanical_skincare_editorial_1795849555010.jpg';

export function HeroIntro() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about-research"
      className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-10"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525E57] sm:text-sm">
            <span>სტუდენტური კვლევა</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">~1 წუთი</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">8 სავალდებულო კითხვა</span>
          </div>

          <h1
            className="mt-4 font-serif font-semibold tracking-tight text-[#1C231F]"
            style={{
              fontSize: 'clamp(1.875rem, 3.2vw, 2.75rem)',
              lineHeight: 1.2,
              textWrap: 'balance',
            }}
          >
            SkinMatch AI — მომხმარებელთა კვლევა
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#434E48]">
            გამარჯობა! ეს მოკლე სტუდენტური კვლევა ეძღვნება სახის მოვლის (Skincare)
            პროდუქტების შემადგენლობის შედარებას. გვსურს გავიგოთ, რა სირთულეებს აწყდებით
            აფთიაქში ან ონლაინ შერჩევისას ორი პროდუქტის ინგრედიენტების შედარების პროცესში.
            თქვენი გულწრფელი პასუხები დაგვეხმარება უკეთესი ქართულენოვანი AI ხელსაწყოს შექმნაში.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#5C6861]">
            შევსებას სჭირდება დაახლოებით 1 წუთი. ყველა პასუხი დამუშავდება მხოლოდ
            კვლევითი მიზნებისთვის.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#survey-form"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2D4739] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#23382D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
            >
              <span>კითხვარის შევსება</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SKINMATCH_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-medium text-[#2D4739] underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] rounded-md"
            >
              <span>გაიცანით პროდუქტი: SkinMatch AI</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#E5E2D9] bg-[#F1EFE9] sm:h-72 lg:h-full lg:min-h-[300px]">
            {!imageError ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="სახის მოვლის ორი მინიმალისტური შუშის ფლაკონი ტრავერტინის ქვაზე ევკალიპტის ჩრდილით"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3F1EA] via-[#EAE6DA] to-[#DFE5DF] p-6 text-center">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  className="mb-3 h-12 w-12 text-[#2D4739]/70"
                  aria-hidden="true"
                >
                  <rect
                    x="14"
                    y="22"
                    width="14"
                    height="28"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <rect
                    x="36"
                    y="18"
                    width="14"
                    height="32"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M18 22v-5h6v5M40 18v-5h6v5" stroke="currentColor" strokeWidth="2" />
                </svg>
                <p className="font-serif text-sm font-medium text-[#2D4739]">
                  SkinMatch AI
                </p>
                <p className="mt-1 text-xs text-[#525E57]">
                  ინგრედიენტების შედარების კვლევა
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
