import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Loader2, Send } from 'lucide-react';
import { CheckboxGroup, RadioGroup } from './components/ChoiceOptions';
import { Header } from './components/Header';
import { HeroIntro } from './components/HeroIntro';
import { QuestionCard } from './components/QuestionCard';
import { ThankYouView } from './components/ThankYouView';
import {
  AGE_GROUP_OPTIONS,
  CONSENT_OPTIONS,
  CURRENT_WORKAROUNDS_OPTIONS,
  DESIRED_OUTCOME_OPTIONS,
  INITIAL_FORM_DATA,
  LAST_DIFFICULTY_OPTIONS,
  OTHER_OPTION_VALUE,
  PURCHASE_FREQUENCY_OPTIONS,
  SKINMATCH_PRODUCT_URL,
  TRIED_SOLUTIONS_OPTIONS,
  type SurveyFormData,
} from './data/surveyConfig';

const GOOGLE_SHEET_URL =
  import.meta.env.VITE_GOOGLE_SHEET_URL || 'PASTE_YOUR_WEB_APP_URL_HERE';

type ValidationErrors = Partial<Record<keyof SurveyFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [formData, setFormData] = useState<SurveyFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const completedCount = useMemo(() => {
    let count = 0;
    if (EMAIL_REGEX.test(formData.email.trim())) count += 1;
    if (formData.consent) count += 1;
    if (formData.ageGroup) count += 1;
    if (
      formData.purchaseFrequency &&
      (formData.purchaseFrequency !== OTHER_OPTION_VALUE ||
        formData.purchaseFrequencyOther.trim().length > 0)
    ) {
      count += 1;
    }
    if (
      formData.lastDifficulty &&
      (formData.lastDifficulty !== OTHER_OPTION_VALUE ||
        formData.lastDifficultyOther.trim().length > 0)
    ) {
      count += 1;
    }
    if (
      formData.currentWorkarounds.length > 0 &&
      (!formData.currentWorkarounds.includes(OTHER_OPTION_VALUE) ||
        formData.currentWorkaroundsOther.trim().length > 0)
    ) {
      count += 1;
    }
    if (formData.triedSolutions) count += 1;
    if (
      formData.desiredOutcome &&
      (formData.desiredOutcome !== OTHER_OPTION_VALUE ||
        formData.desiredOutcomeOther.trim().length > 0)
    ) {
      count += 1;
    }
    return count;
  }, [formData]);

  const progressPercentage = Math.round((completedCount / 8) * 100);

  const clearFieldError = (field: keyof SurveyFormData) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleToggleWorkaround = (option: string) => {
    clearFieldError('currentWorkarounds');
    setFormData((prev) => {
      const exists = prev.currentWorkarounds.includes(option);
      const updated = exists
        ? prev.currentWorkarounds.filter((item) => item !== option)
        : [...prev.currentWorkarounds, option];
      return {
        ...prev,
        currentWorkarounds: updated,
        currentWorkaroundsOther:
          option === OTHER_OPTION_VALUE && exists
            ? ''
            : prev.currentWorkaroundsOther,
      };
    });
  };

  const validateForm = (): ValidationErrors => {
    const nextErrors: ValidationErrors = {};

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'გთხოვთ მიუთითოთ თქვენი ელ-ფოსტის მისამართი.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email =
        'გთხოვთ შეიყვანოთ ელ-ფოსტის სწორი ფორმატი (მაგ: name@example.com).';
    }

    if (!formData.consent) {
      nextErrors.consent =
        'კვლევაში მონაწილეობისთვის აუცილებელია დაადასტუროთ თანხმობა.';
    }

    if (!formData.ageGroup) {
      nextErrors.ageGroup = 'გთხოვთ აირჩიოთ თქვენი ასაკობრივი ჯგუფი.';
    }

    if (!formData.purchaseFrequency) {
      nextErrors.purchaseFrequency =
        'გთხოვთ აირჩიოთ პროდუქტების ყიდვის სიხშირე.';
    } else if (
      formData.purchaseFrequency === OTHER_OPTION_VALUE &&
      !formData.purchaseFrequencyOther.trim()
    ) {
      nextErrors.purchaseFrequency =
        'გთხოვთ მიუთითოთ თქვენი ვარიანტი „სხვა“ ველში.';
    }

    if (!formData.lastDifficulty) {
      nextErrors.lastDifficulty =
        'გთხოვთ მონიშნოთ, როდის შეგექმნათ ბოლოს სირთულე ინგრედიენტების შედარებისას.';
    } else if (
      formData.lastDifficulty === OTHER_OPTION_VALUE &&
      !formData.lastDifficultyOther.trim()
    ) {
      nextErrors.lastDifficulty =
        'გთხოვთ მიუთითოთ თქვენი ვარიანტი „სხვა“ ველში.';
    }

    if (formData.currentWorkarounds.length === 0) {
      nextErrors.currentWorkarounds =
        'გთხოვთ აირჩიოთ მინიმუმ ერთი ვარიანტი.';
    } else if (
      formData.currentWorkarounds.includes(OTHER_OPTION_VALUE) &&
      !formData.currentWorkaroundsOther.trim()
    ) {
      nextErrors.currentWorkarounds =
        'გთხოვთ მიუთითოთ თქვენი ვარიანტი „სხვა“ ველში.';
    }

    if (!formData.triedSolutions) {
      nextErrors.triedSolutions =
        'გთხოვთ აირჩიოთ, რომელი არსებული გადაწყვეტა გიცდიათ.';
    }

    if (!formData.desiredOutcome) {
      nextErrors.desiredOutcome =
        'გთხოვთ აირჩიოთ თქვენთვის ყველაზე სასურველი შედეგი.';
    } else if (
      formData.desiredOutcome === OTHER_OPTION_VALUE &&
      !formData.desiredOutcomeOther.trim()
    ) {
      nextErrors.desiredOutcome =
        'გთხოვთ მიუთითოთ თქვენი ვარიანტი „სხვა“ ველში.';
    }

    return nextErrors;
  };

  const scrollToFirstError = (validationErrors: ValidationErrors) => {
    const orderedKeys: Array<keyof SurveyFormData> = [
      'email',
      'consent',
      'ageGroup',
      'purchaseFrequency',
      'lastDifficulty',
      'currentWorkarounds',
      'triedSolutions',
      'desiredOutcome',
    ];
    const firstKey = orderedKeys.find((key) => Boolean(validationErrors[key]));
    if (!firstKey) return;

    const element = document.querySelector(`[data-question-id="${firstKey}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      scrollToFirstError(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const resolveSingleChoice = (selected: string, otherText: string) => {
      if (selected === OTHER_OPTION_VALUE) {
        return `სხვა: ${otherText.trim()}`;
      }
      return selected;
    };

    const resolvedWorkarounds = formData.currentWorkarounds
      .map((item) =>
        item === OTHER_OPTION_VALUE
          ? `სხვა: ${formData.currentWorkaroundsOther.trim()}`
          : item
      )
      .join(', ');

    const payload = {
      email: formData.email.trim(),
      consent: formData.consent,
      ageGroup: formData.ageGroup,
      purchaseFrequency: resolveSingleChoice(
        formData.purchaseFrequency,
        formData.purchaseFrequencyOther
      ),
      lastDifficulty: resolveSingleChoice(
        formData.lastDifficulty,
        formData.lastDifficultyOther
      ),
      currentWorkarounds: resolvedWorkarounds,
      triedSolutions: formData.triedSolutions,
      desiredOutcome: resolveSingleChoice(
        formData.desiredOutcome,
        formData.desiredOutcomeOther
      ),
    };

    try {
      if (
        GOOGLE_SHEET_URL &&
        GOOGLE_SHEET_URL !== 'PASTE_YOUR_WEB_APP_URL_HERE'
      ) {
        await fetch(GOOGLE_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        'პასუხის გაგზავნისას დაფიქსირდა ტექნიკური შეცდომა. გთხოვთ შეამოწმოთ ინტერნეტ-კავშირი და სცადოთ თავიდან.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#1C231F] flex flex-col">
      <Header />

      <main className="flex-1">
        {isSubmitted ? (
          <ThankYouView onReset={handleReset} />
        ) : (
          <>
            <HeroIntro />

            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="h-px w-full bg-[#E5E2D9]" />
            </div>

            <section
              id="survey-form"
              aria-label="მომხმარებელთა კვლევის კითხვარი"
              className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12"
            >
              {/* Subtle Progress Overview */}
              <div className="mb-6 rounded-xl border border-[#E5E2D9] bg-white px-5 py-4">
                <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#525E57] sm:text-sm">
                  <span>კითხვარის პროგრესი</span>
                  <span className="tabular-nums text-[#2D4739]">
                    {completedCount} / 8 შევსებულია
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progressPercentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="კითხვარის შევსების პროგრესი"
                  className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEAE2]"
                >
                  <div
                    className="h-full rounded-full bg-[#2D4739] transition-all duration-200 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* 1. Email */}
                <QuestionCard
                  id="email"
                  number="01"
                  title="ელ-ფოსტა (Email)"
                  subtitle="თქვენი საკონტაქტო ელ-ფოსტა (გამოიყენება მხოლოდ კვლევის ვალიდაციისთვის)."
                  error={errors.email}
                >
                  <label htmlFor="survey-email" className="sr-only">
                    ელ-ფოსტა
                  </label>
                  <input
                    id="survey-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      clearFieldError('email');
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    placeholder="name@example.com"
                    className={`min-h-[48px] w-full rounded-lg border bg-[#FAF9F6]/60 px-4 py-3 text-base text-[#1C231F] placeholder:text-[#86908A] transition-colors duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-[#B43C2E] focus:border-[#B43C2E] focus:ring-[#B43C2E]/15'
                        : 'border-[#D4D0C5] focus:border-[#2D4739] focus:ring-[#2D4739]/20'
                    }`}
                  />
                </QuestionCard>

                {/* 2. Consent */}
                <QuestionCard
                  id="consent"
                  number="02"
                  title="ეთანხმებით, რომ თქვენი ანონიმური პასუხები გამოყენებული იქნას სტუდენტური პროექტის კვლევის შეჯამებაში?"
                  error={errors.consent}
                >
                  <RadioGroup
                    name="consent"
                    options={CONSENT_OPTIONS}
                    value={formData.consent}
                    onChange={(val) => {
                      clearFieldError('consent');
                      setFormData((prev) => ({ ...prev, consent: val }));
                    }}
                  />
                </QuestionCard>

                {/* 3. Age Group */}
                <QuestionCard
                  id="ageGroup"
                  number="03"
                  title="მიუთითეთ თქვენი ასაკობრივი ჯგუფი:"
                  error={errors.ageGroup}
                >
                  <RadioGroup
                    name="ageGroup"
                    options={AGE_GROUP_OPTIONS}
                    value={formData.ageGroup}
                    onChange={(val) => {
                      clearFieldError('ageGroup');
                      setFormData((prev) => ({ ...prev, ageGroup: val }));
                    }}
                  />
                </QuestionCard>

                {/* 4. Purchase Frequency */}
                <QuestionCard
                  id="purchaseFrequency"
                  number="04"
                  title="რამდენად ხშირად ყიდულობთ სახის მოვლის (Skincare) პროდუქტებს და გიწევთ მათი შემადგენლობის შედარება?"
                  error={errors.purchaseFrequency}
                >
                  <RadioGroup
                    name="purchaseFrequency"
                    options={PURCHASE_FREQUENCY_OPTIONS}
                    value={formData.purchaseFrequency}
                    onChange={(val) => {
                      clearFieldError('purchaseFrequency');
                      setFormData((prev) => ({
                        ...prev,
                        purchaseFrequency: val,
                        purchaseFrequencyOther:
                          val === OTHER_OPTION_VALUE
                            ? prev.purchaseFrequencyOther
                            : '',
                      }));
                    }}
                    otherValue={formData.purchaseFrequencyOther}
                    onOtherChange={(val) => {
                      clearFieldError('purchaseFrequency');
                      setFormData((prev) => ({
                        ...prev,
                        purchaseFrequencyOther: val,
                      }));
                    }}
                  />
                </QuestionCard>

                {/* 5. Last Difficulty */}
                <QuestionCard
                  id="lastDifficulty"
                  number="05"
                  title="როდის შეგექმნათ ბოლოს სირთულე ორი სქინქეარ პროდუქტის ინგრედიენტების შედარებისას ან შერჩევისას? (მაგ. გასულ კვირას აფთიაქში / ონლაინ ყიდვისას)"
                  error={errors.lastDifficulty}
                >
                  <RadioGroup
                    name="lastDifficulty"
                    options={LAST_DIFFICULTY_OPTIONS}
                    value={formData.lastDifficulty}
                    onChange={(val) => {
                      clearFieldError('lastDifficulty');
                      setFormData((prev) => ({
                        ...prev,
                        lastDifficulty: val,
                        lastDifficultyOther:
                          val === OTHER_OPTION_VALUE
                            ? prev.lastDifficultyOther
                            : '',
                      }));
                    }}
                    otherValue={formData.lastDifficultyOther}
                    onOtherChange={(val) => {
                      clearFieldError('lastDifficulty');
                      setFormData((prev) => ({
                        ...prev,
                        lastDifficultyOther: val,
                      }));
                    }}
                  />
                </QuestionCard>

                {/* 6. Current Workarounds (Multi-select) */}
                <QuestionCard
                  id="currentWorkarounds"
                  number="06"
                  title="ახლა როგორ აგვარებთ ამ პრობლემას და რა არის ყველაზე რთული? (შეგიძლიათ აირჩიოთ რამდენიმე)"
                  subtitle="მონიშნეთ ერთი ან რამდენიმე პასუხი."
                  error={errors.currentWorkarounds}
                >
                  <CheckboxGroup
                    name="currentWorkarounds"
                    options={CURRENT_WORKAROUNDS_OPTIONS}
                    values={formData.currentWorkarounds}
                    onToggle={handleToggleWorkaround}
                    otherValue={formData.currentWorkaroundsOther}
                    onOtherChange={(val) => {
                      clearFieldError('currentWorkarounds');
                      setFormData((prev) => ({
                        ...prev,
                        currentWorkaroundsOther: val,
                      }));
                    }}
                  />
                </QuestionCard>

                {/* 7. Tried Solutions */}
                <QuestionCard
                  id="triedSolutions"
                  number="07"
                  title="რომელი არსებული გადაწყვეტა გიცდიათ (მაგ. INCI Decoder, Yuka, Google, ChatGPT) და რა არ მოგეწონათ?"
                  error={errors.triedSolutions}
                >
                  <RadioGroup
                    name="triedSolutions"
                    options={TRIED_SOLUTIONS_OPTIONS}
                    value={formData.triedSolutions}
                    onChange={(val) => {
                      clearFieldError('triedSolutions');
                      setFormData((prev) => ({ ...prev, triedSolutions: val }));
                    }}
                  />
                </QuestionCard>

                {/* 8. Desired Outcome */}
                <QuestionCard
                  id="desiredOutcome"
                  number="08"
                  title="რა შედეგი დაგეხმარებოდათ ყველაზე მეტად ორი პროდუქტის შედარებისას?"
                  error={errors.desiredOutcome}
                >
                  <RadioGroup
                    name="desiredOutcome"
                    options={DESIRED_OUTCOME_OPTIONS}
                    value={formData.desiredOutcome}
                    onChange={(val) => {
                      clearFieldError('desiredOutcome');
                      setFormData((prev) => ({
                        ...prev,
                        desiredOutcome: val,
                        desiredOutcomeOther:
                          val === OTHER_OPTION_VALUE
                            ? prev.desiredOutcomeOther
                            : '',
                      }));
                    }}
                    otherValue={formData.desiredOutcomeOther}
                    onOtherChange={(val) => {
                      clearFieldError('desiredOutcome');
                      setFormData((prev) => ({
                        ...prev,
                        desiredOutcomeOther: val,
                      }));
                    }}
                  />
                </QuestionCard>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#B43C2E]/30 bg-[#FDF3F2] px-4 py-3.5 text-sm text-[#9B2C20]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{submitError}</span>
                  </div>
                )}

                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#B43C2E]/30 bg-[#FDF3F2] px-4 py-3.5 text-sm text-[#9B2C20]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      გთხოვთ შეავსოთ ყველა სავალდებულო ველი გაგზავნამდე.
                    </span>
                  </div>
                )}

                <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-[#5C6861]">
                    ყველა ველი სავალდებულოა (<span className="text-[#B43C2E]">*</span>).
                    თქვენი მონაცემები დაცულია.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2D4739] px-7 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#23382D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4739] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin shrink-0"
                          aria-hidden="true"
                        />
                        <span>იგზავნება...</span>
                      </>
                    ) : (
                      <>
                        <span>პასუხების გაგზავნა</span>
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-[#E5E2D9] bg-[#FAF9F6] py-7">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#5C6861] sm:flex-row sm:items-center sm:px-6 sm:text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#1C231F]">SkinMatch AI</span>
            <span aria-hidden="true">·</span>
            <span>მომხმარებელთა კვლევა</span>
          </div>

          <a
            href={SKINMATCH_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#2D4739] hover:underline hover:underline-offset-4"
          >
            <span>გაიცანით პროდუქტი: SkinMatch AI</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
