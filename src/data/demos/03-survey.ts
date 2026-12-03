/**
 * Date 3, Pan Ankieta's survey: what the shared form component (SurveyForm.astro) needs,
 * verbatim from docs/scenarios/date-03.md, section 3.
 */

export interface SurveyOption {
  value: string;
  label: string;
}

export interface SurveyField {
  /** id and `name` (unique on the page, 3E has two forms) */
  name: string;
  /** The visible label (3F test version: the icon's name, „ikona”). */
  label: string;
  type: 'text' | 'email' | 'textarea' | 'select';
  rows?: number;
  autocomplete?: string;
  /** select only (3C) */
  options?: SurveyOption[];
  /**
   * 3F: the envelope icon inside the label.
   * - "named": the icon is the whole label, an image named with `label` (test version),
   * - "decorative": aria-hidden icon next to the label text (corrected version).
   */
  icon?: 'named' | 'decorative';
}

export const surveyTexts = {
  button: 'Wyślij ankietę',
  /** 3.2: after sending (intercepted in JS), the same pattern in the whole date. */
  sent: 'Ankieta wysłana. Pan Ankieta dziękuje i już szykuje kolejną.',
  /** 3.2: every text field empty after trimming spaces (PO, 2026-12-03: as in date 1). */
  empty: 'Pusto? Napisz choć kilka słów.',
  /** 3.2: nothing chosen (3C „Wybierz…”, 3D; as in date 1). */
  noChoice: 'Najpierw wybierz opcję.',
};

/** 3.2, test 3A: the labels are the one difference. */
export const feedbackFields = (version: 'test' | 'fixed'): SurveyField[] => [
  { name: 'podobalo', label: version === 'test' ? 'Pole 1' : 'Co najbardziej Ci się podobało?', type: 'textarea', rows: 3 },
  { name: 'poprawic', label: version === 'test' ? 'Pole 2' : 'Co mogę poprawić następnym razem?', type: 'textarea', rows: 3 },
  // PO, 2026-12-03: no „(opcjonalnie)”, because no field is marked as required.
  { name: 'brakowalo', label: version === 'test' ? 'Wpisz tutaj' : 'Czego Ci brakowało?', type: 'text' },
];
