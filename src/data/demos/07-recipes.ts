/**
 * Date 7, test 7A „Co ugotujemy?”: the recipe list and the messages, verbatim from
 * docs/scenarios/date-07.md, 4.1, 4.2, 5.1 and 5.3. No DOM, so the rules can be tested in Node too.
 */

/** 4.1: exactly 4 names contain „pomidor”; the other 26 do not. */
export const recipes = [
  'Zupa pomidorowa',
  'Makaron z pomidorami i bazylią',
  'Sałatka z pomidorów i mozzarelli',
  'Pomidory faszerowane kaszą',
  'Pierogi ruskie',
  'Placki ziemniaczane',
  'Bigos domowy',
  'Żurek na zakwasie',
  'Gołąbki w sosie grzybowym',
  'Kotlet schabowy z ziemniakami',
  'Naleśniki z serem',
  'Racuchy z jabłkami',
  'Leczo z cukinią',
  'Risotto z grzybami',
  'Curry z ciecierzycą',
  'Pad thai z tofu',
  'Tortilla z warzywami',
  'Zupa krem z dyni',
  'Rosół z makaronem',
  'Kluski śląskie',
  'Kopytka z masłem',
  'Szakszuka',
  'Spaghetti carbonara',
  'Pizza margherita',
  'Ciasto drożdżowe ze śliwkami',
  'Sernik na zimno',
  'Szarlotka babci',
  'Owsianka z malinami',
  'Chłodnik litewski',
  'Sushi domowe',
];

export const recipeTexts = {
  h1: 'Co ugotujemy?',
  label: 'Szukaj przepisu',
  /** Under the label, linked with aria-describedby, on every stage (PO, 2026-12-09). */
  hint: 'Lista dostępnych przepisów wyświetla się poniżej pola.',
};

/** 4.2: „1 przepis”, „2 przepisy” (2–4, 22–24…, not 12–14), „5 przepisów” (the rest, also 0). */
export const recipeCount = (n: number): string => {
  if (n === 1) return '1 przepis';
  const lastTwo = n % 100;
  const last = n % 10;
  if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return `${n} przepisy`;
  return `${n} przepisów`;
};

/** The query as typed, without spaces at the ends. */
export const normalizeQuery = (raw: string): string => raw.trim();

/** 5.1: names that contain the query, case ignored, Polish letters kept. An empty query matches all. */
export const matchingRecipes = (raw: string): string[] => {
  const query = normalizeQuery(raw).toLocaleLowerCase('pl');
  return recipes.filter((name) => name.toLocaleLowerCase('pl').includes(query));
};

/** 5.2, stage 2 „Megafon”: the count, „11 przepisów”, read together with the whole list (PO, 2026-12-09). */
export const megaphoneMessage = (raw: string): string => recipeCount(matchingRecipes(raw).length);

/** 5.3, stages 3 and 4. */
export const resultsMessage = (raw: string): string => {
  const query = normalizeQuery(raw);
  if (query === '') return `Pokazujemy wszystkie przepisy (${recipes.length})`;
  const found = matchingRecipes(raw).length;
  if (found === 0) return `Nie mamy przepisu na: ${query}`;
  return `Znaleźliśmy ${recipeCount(found)}`;
};

/** 5.2: how each stage tells about the results. */
export type RecipeMode = 'silent' | 'megaphone' | 'scattered' | 'fixed';
