export const SKINMATCH_PRODUCT_URL = 'https://skinmatch-ai-kappa.vercel.app';

export const OTHER_OPTION_VALUE = 'სხვა (გთხოვთ მიუთითოთ)';

export interface SurveyFormData {
  email: string;
  consent: string;
  ageGroup: string;
  purchaseFrequency: string;
  purchaseFrequencyOther: string;
  lastDifficulty: string;
  lastDifficultyOther: string;
  currentWorkarounds: string[];
  currentWorkaroundsOther: string;
  triedSolutions: string;
  desiredOutcome: string;
  desiredOutcomeOther: string;
}

export const INITIAL_FORM_DATA: SurveyFormData = {
  email: '',
  consent: '',
  ageGroup: '',
  purchaseFrequency: '',
  purchaseFrequencyOther: '',
  lastDifficulty: '',
  lastDifficultyOther: '',
  currentWorkarounds: [],
  currentWorkaroundsOther: '',
  triedSolutions: '',
  desiredOutcome: '',
  desiredOutcomeOther: '',
};

export interface RadioQuestionConfig {
  id:
    | 'consent'
    | 'ageGroup'
    | 'purchaseFrequency'
    | 'lastDifficulty'
    | 'triedSolutions'
    | 'desiredOutcome';
  number: string;
  title: string;
  subtitle?: string;
  options: string[];
  hasOther?: boolean;
  otherField?: 'purchaseFrequencyOther' | 'lastDifficultyOther' | 'desiredOutcomeOther';
}

export const CONSENT_OPTIONS = ['დიახ, ვეთანხმები'];

export const AGE_GROUP_OPTIONS = [
  '18 წლამდე',
  '18–24 წელი',
  '25–35 წელი',
  '36+ წელი',
];

export const PURCHASE_FREQUENCY_OPTIONS = [
  'კვირაში ერთხელ ან უფრო ხშირად',
  'თვეში 1-2-ჯერ',
  'რამდენიმე თვეში ერთხელ',
  'იშვიათად / არ ვყიდულობ',
  OTHER_OPTION_VALUE,
];

export const LAST_DIFFICULTY_OPTIONS = [
  'ბოლო 1 კვირის განმავლობაში (აფთიაქში ან ონლაინ ყიდვისას)',
  'ბოლო 1 თვის განმავლობაში',
  'რამდენიმე თვის წინ',
  'არასდროს შემქმნია მსგავსი სირთულე',
  OTHER_OPTION_VALUE,
];

export const CURRENT_WORKAROUNDS_OPTIONS = [
  'ვკითხულობ ეტიკეტს ხელით, მაგრამ შრიფტი ძალიან წვრილია',
  'ვგუგლავ თითოეულ ინგრედიენტს ცალ-ცალკე, რასაც დიდი დრო მიაქვს',
  'ქიმიური (INCI) დასახელებები გაუგებარია და მიჭირს ორი პროდუქტის შედარება',
  'ვენდობი კონსულტანტს ან რევიუებს ინგრედიენტების შემოწმების გარეშე',
  OTHER_OPTION_VALUE,
];

export const TRIED_SOLUTIONS_OPTIONS = [
  'Google-ში ძიება — ძალიან ნელი და დამღლელია',
  'ინგლისურენოვანი საიტები/აპები (INCI Decoder, Yuka) — რთული გასაგებია ან ქართულ ბაზარს არ ერგება',
  'კონსულტანტის/მეგობრის რჩევა — სუბიექტურია და ყოველთვის არ ამართლებს',
  'ChatGPT — მოუხერხებელია ორი ფოტოს სწრაფად დასადარებლად',
  'არცერთი არ მიცდია',
];

export const DESIRED_OUTCOME_OPTIONS = [
  'ორივე ეტიკეტის ფოტოს ატვირთვა და ინგრედიენტების ავტომატური შედარება ცხრილში',
  'კონკრეტული სასურველი ან ალერგიული ინგრედიენტის სწრაფი პოვნა ორივე პროდუქტში',
  'მარტივი ახსნა ქართულ ენაზე, რომელი პროდუქტი სჯობს ჩემი მიზნისთვის',
  OTHER_OPTION_VALUE,
];
