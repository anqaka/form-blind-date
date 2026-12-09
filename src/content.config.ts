/**
 * Content of the date pages (src/content/dates/NN.md).
 *
 * Frontmatter holds everything that components render (scenes and demo links, readings,
 * verdicts, "Jak sprawdzić?", cheat sheet, callouts). The Markdown body holds continuous text:
 * "## Scena" (with Ally's line) and "## A w formularzu to znaczy…".
 *
 * Built to fit dates 7 and 12 too: staged scenes, several good versions, case studies,
 * callouts attached to a scene, a verdict or "Jak sprawdzić?", verdicts with or without a platform.
 * Any wrong value stops the build with the name of the field.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { wcag, type CriterionId } from './data/wcag';
import { flags, type FlagType } from './data/flags';
import { platformOrder } from './data/platforms';
import { dates } from './data/dates';
import { validateSceneLinks, demoAddressProblems, type DemoScene } from './data/scenes';
import { publicTextProblem } from './data/publicText';
import { resolveAllyAnswers } from './data/allyAnswers';

/** Text shown on the page: no internal numbers, no team notes, no standalone flag emoji. */
const text = z
  .string()
  .trim()
  .min(1)
  .superRefine((value, ctx) => {
    const problem = publicTextProblem(value);
    if (problem) ctx.addIssue({ code: 'custom', message: problem });
  });

const criterionId = z.enum(Object.keys(wcag) as [CriterionId, ...CriterionId[]]);
const flagType = z.enum(Object.keys(flags) as [FlagType, ...FlagType[]]);
const platformId = z.enum(platformOrder as [string, ...string[]]);

/** A tester step: text, or text with numbered sub-steps. */
const step = z.union([text, z.object({ text, substeps: z.array(text).min(1) })]);

/**
 * A „Jak sprawdzić?” step on the date page. `id` is fixed forever (D-107): the checklist on the
 * dates summary saves ticks by id, so changing the text or the order never ticks another point.
 * English, with the date number: "06-keyboard". The text starts with a **bold** label.
 */
const checkStep = z.object({
  id: z.string().regex(/^\d{2}-[a-z0-9-]+$/, 'step id like "06-keyboard"'),
  text: text.refine((t) => t.startsWith('**') && t.indexOf('**', 2) > 2, { message: 'a „Jak sprawdzić?” step starts with a **bold** label (checklist label, D-107)' }),
  substeps: z.array(text).min(1).optional(),
});

/**
 * A box or Ally's line next to a scene, a verdict or "Jak sprawdzić?".
 * - why-different: „Dlaczego różne werdykty?” (D-016)
 * - auditor: „Z życia audytora” (date 7)
 * - ally: „**Ally:** „…”” (text includes the quotation marks)
 * - note: a box with its own title (date 12, 12D), or without a title (date 9, 9F: the box at the verdict)
 * `link` attaches it to one demo link of the scene (date 7: next to stage 2 of 7A).
 */
const callout = z
  .object({
    kind: z.enum(['why-different', 'auditor', 'ally', 'note']),
    title: text.optional(),
    text,
    link: z.string().optional(),
  })
  .refine((c) => c.kind !== 'ally' || !c.title, { message: 'an "ally" callout has no title' });

const callouts = z.array(callout).default([]);

/**
 * One flag in a verdict. Optional: platform (6A; one id or a list, e.g. [macos, android], D-064), link (one flag per stage or version, 7A),
 * subject (free text for a case with no demo, 12D), text (7A and 7C give only the flag),
 * predicted (Ally's verdict is a prediction, 6A Android: product.md 5.2, 5.4),
 * answer (this is the flag "Porównaj z Ally" compares with, when a version has several flags),
 * allyComment (staged tests: Ally's comment on this stage, shown right after its flag, D-065;
 * written without the quotation marks, like the test's allyComment).
 */
const verdictItem = z
  .object({
    flag: flagType,
    text: text.optional(),
    platform: z.union([platformId, z.array(platformId).min(2)]).optional(),
    note: text.optional(),
    link: z.string().optional(),
    subject: text.optional(),
    predicted: z.boolean().optional(),
    answer: z.boolean().optional(),
    allyComment: text
      .refine((t) => !/^[„"]/.test(t), { message: 'allyComment is written without the opening quotation mark' })
      .optional(),
  })
  .refine((i) => !(i.platform && i.link), { message: 'use either platform or link, not both' })
  .refine((i) => !i.allyComment || i.link, { message: 'a per-item allyComment belongs to a stage: give it a link' });

const demoLink = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'link id: lowercase letters, digits and dashes'),
  kind: z.enum(['test', 'fixed']),
  stage: z.number().int().positive().optional(),
  label: text,
  href: z.string().startsWith('/demo/'),
});

const externalLink = z.object({
  intro: text.optional(),
  label: text,
  href: z.url(),
  hreflang: z.string().optional(),
});

/** Case study without a demo (D-014, date 12, 12C). */
const caseStudy = z.object({
  found: text,
  whyProblem: text,
  howToCheck: z.array(step).min(1),
  verdict: z.array(verdictItem).min(1),
  whatWouldHelp: text,
  links: z.array(externalLink).default([]),
});

const scene = z
  .object({
    id: z.string().regex(/^\d{1,2}[A-Z]$/, 'scene id like "6A"'),
    title: text,
    summary: text,
    type: z.enum(['demo', 'case-study']).default('demo'),
    links: z.array(demoLink).default([]),
    caseStudy: caseStudy.optional(),
    callouts,
  })
  .superRefine((s, ctx) => {
    if (s.type === 'demo') {
      if (s.caseStudy) ctx.addIssue({ code: 'custom', message: `${s.id}: only case-study scenes have caseStudy` });
      try {
        validateSceneLinks(s as DemoScene);
      } catch (error) {
        ctx.addIssue({ code: 'custom', message: (error as Error).message });
      }
    } else {
      if (!s.caseStudy) ctx.addIssue({ code: 'custom', message: `${s.id}: a case-study scene needs caseStudy` });
      if (s.links.length > 0) ctx.addIssue({ code: 'custom', message: `${s.id}: a case-study scene has no demo links` });
    }
    for (const c of s.callouts) {
      if (c.link && !s.links.some((l) => l.id === c.link)) {
        ctx.addIssue({ code: 'custom', message: `${s.id}: callout points to unknown link "${c.link}"` });
      }
    }
  });

/**
 * Readings (D-063, D-068). One row = one box for one situation. Inside, in this order: `readings`
 * (for every screen reader), `readers` (what differs: one line per screen reader or group, headed
 * with names only, „NVDA”, „VoiceOver i TalkBack”; the page sorts them NVDA, VoiceOver, TalkBack),
 * `after` (closing comments for every screen reader, one paragraph each, D-094; with labels: this version's, in order). A label („Zła wersja”) is optional (8A stages
 * have one column). `link`: the row belongs to one stage page only (staged tests, 8A: "8a-2").
 */
const reading = z.object({ label: text.optional(), text });
const sameLabels = (readings: { label?: string }[]) => readings.every((x) => x.label) || readings.every((x) => !x.label);
const readings = z.array(reading).refine(sameLabels, { message: 'either every reading has a label or none does' });
/** Reader headings name screen readers only, without the system (D-068). */
const readerName = text.refine((t) => !/\((Windows|macOS|Android)\)/.test(t), {
  message: 'a reader heading names the screen reader only, without the system (D-068)',
});

const transcriptReader = z.object({ situation: readerName, readings: readings.min(1) });

const transcriptRow = z
  .object({
    situation: text.optional(),
    link: z.string().optional(),
    readings: readings.default([]),
    readers: z.array(transcriptReader).optional(),
    after: readings.default([]),
  })
  .refine((r) => r.readings.length > 0 || (r.readers?.length ?? 0) > 0, { message: 'a reading row needs readings or readers' })
  .refine((r) => r.after.length === 0 || (r.readers?.length ?? 0) > 0, { message: '`after` closes a box with readers' })
  .refine((r) => !r.situation || !/\((Windows|macOS|Android)\)/.test(r.situation), {
    message: 'screen readers go in `readers`, not in the situation (D-068)',
  });

const dateSchema = z
  .object({
    number: z.number().int().min(1).max(12),
    /** An optional sentence right under the h1, before the candidate card (date 4: what „catfishing” is). */
    lead: text.optional(),
    criteria: z.array(criterionId).min(1),
    /**
     * Related criteria (D-067): an extra bullet „Powiązane: …” in the card's criteria list. They do not
     * count as the date's criteria (list of dates, „Kryterium” / „Kryteria”).
     */
    relatedCriteria: z.array(criterionId).default([]),
    /**
     * „Jak sprawdzić?”, line „Narzędzia:”: only the date's own tools (D-102). The part about screen readers
     * and the test sets are generated by TestSteps from platforms.ts, so they are not repeated here.
     */
    tools: text
      .refine((t) => !/czytnik/i.test(t), { message: 'tools: screen readers are added by TestSteps (D-102)' })
      .optional(),
    scenes: z.array(scene).min(1),
    howToCheck: z.object({ steps: z.array(checkStep).min(1), callouts }),
    /**
     * „Jak ocenić?”: the flag scale for this area (the former general verdict, D-031).
     * `summary`: an optional sentence after the flags (none on date 1 since D-062).
     */
    howToRate: z.object({ items: z.array(verdictItem).min(1), summary: text.optional(), callouts }),
    transcripts: z.object({
      /** For the team only (scenario status); the site does not show it (D-061). */
      verified: z.boolean().default(false),
      scenes: z.array(z.object({ scene: z.string(), rows: z.array(transcriptRow).min(1) })).default([]),
    }),
    /**
     * Ally's verdict per test. `allyComment`: one comment per test, shown after the verdict(s)
     * in „Werdykt swatki Ally” (D-037). Written without the quotation marks; the page adds „…”.
     */
    sceneVerdicts: z
      .array(
        z.object({
          scene: z.string(),
          items: z.array(verdictItem).min(1),
          allyComment: text
            // Only the outer „ or " is forbidden; an inner »…« may open the comment (1D: »To kiedy?« …).
            .refine((t) => !/^[„"]/.test(t), { message: 'allyComment is written without the opening quotation mark' })
            .optional(),
          callouts,
        }),
      )
      .default([]),
    cheatSheet: z.object({
      techniques: z.array(z.object({ code: z.string().optional(), text })).default([]),
      failures: z.array(z.object({ code: z.string(), text })).default([]),
      related: z.array(z.object({ criterion: criterionId, note: text.optional() })).default([]),
      links: z.array(externalLink).default([]),
    }),
  })
  .superRefine((d, ctx) => {
    const issue = (message: string) => ctx.addIssue({ code: 'custom', message });

    // The date exists in src/data/dates.ts and has the same criteria (as a set).
    const listed = dates.find((x) => x.number === d.number);
    if (!listed) return issue(`date ${d.number} is not in src/data/dates.ts`);
    const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
    if (!same(d.criteria, listed.criteria)) {
      issue(`criteria ${d.criteria.join(', ')} differ from src/data/dates.ts (${listed.criteria.join(', ')})`);
    }
    for (const id of d.relatedCriteria) {
      if (d.criteria.includes(id)) issue(`related criterion ${id} is already one of the date's criteria`);
    }

    // „Jak sprawdzić?” step ids: unique, with this date's number (D-107).
    const stepIds = new Set<string>();
    for (const s of d.howToCheck.steps) {
      if (!s.id.startsWith(`${String(d.number).padStart(2, '0')}-`)) issue(`step id ${s.id} must start with the date number`);
      if (stepIds.has(s.id)) issue(`step id ${s.id} is used twice`);
      stepIds.add(s.id);
    }

    // Scene ids are unique; scene ids start with the date number.
    const sceneIds = new Set<string>();
    const linkIds = new Set<string>();
    for (const s of d.scenes) {
      if (sceneIds.has(s.id)) issue(`duplicate scene id "${s.id}"`);
      sceneIds.add(s.id);
      if (!s.id.startsWith(String(d.number))) issue(`scene "${s.id}" does not belong to date ${d.number}`);
      for (const l of s.links) {
        if (linkIds.has(l.id)) issue(`duplicate link id "${l.id}"`);
        linkIds.add(l.id);
      }
      demoAddressProblems(d.number, s as DemoScene).forEach(issue);
    }

    // Readings and verdicts point to scenes (and links) that exist.
    const sceneById = new Map(d.scenes.map((s) => [s.id, s]));
    for (const t of d.transcripts.scenes) {
      const s = sceneById.get(t.scene);
      if (!s) {
        issue(`readings point to unknown scene "${t.scene}"`);
        continue;
      }
      for (const row of t.rows) {
        if (row.link && !s.links.some((l) => l.id === row.link)) issue(`readings of ${t.scene} point to unknown link "${row.link}"`);
      }
    }
    for (const v of d.sceneVerdicts) {
      const s = sceneById.get(v.scene);
      if (!s) {
        issue(`verdict points to unknown scene "${v.scene}"`);
        continue;
      }
      for (const item of v.items) {
        if (item.link && !s.links.some((l) => l.id === item.link)) {
          issue(`verdict for ${v.scene} points to unknown link "${item.link}"`);
        }
      }
    }
    for (const item of d.howToRate.items) {
      if (item.link || item.platform || item.predicted || item.answer || item.allyComment) {
        issue('„Jak ocenić?” items have no platform, link, predicted or answer');
      }
    }

    // „Porównaj z Ally”: every test version / test stage has exactly one Ally flag per platform.
    for (const s of d.scenes) {
      const testLinks = s.links.filter((l) => l.kind === 'test');
      if (testLinks.length === 0) continue;
      const items = d.sceneVerdicts.find((v) => v.scene === s.id)?.items ?? [];
      for (const link of testLinks) {
        const result = resolveAllyAnswers(link.id, testLinks.length, items);
        if (typeof result === 'string') issue(`scene ${s.id}: ${result}`);
      }
    }
  });

export const collections = {
  dates: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/dates' }),
    schema: dateSchema,
  }),
};
