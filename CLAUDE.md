# Project: QAonCloud website

Marketing website for QAonCloud (QA / software testing services).
We build it page by page from Figma designs. Each page lives in its own folder.

## Tech stack
<!-- Fill these in -->
- Framework: [e.g. Next.js]
- Run locally: `[e.g. npm run dev]`

## Folder structure
<!-- Change the paths if yours are different -->
- `src/styles/typography.css` – global design variables (fonts, weights, sizes, spacing, widths). When this file says "styles.css", it means this file.
- `src/styles/tokens.css` – color variables (e.g. `--color-muted`, `--color-white`)
- `src/components/` – shared components used on many pages
- `src/app/<page-name>/` – one folder per page
- `public/assets/` – images, icons and logos exported from Figma
- `designs/` – Figma screenshots, named `<page-name>.png`

## Styling rules (very important)
- Before writing any styles, read `src/styles/typography.css` (and `src/styles/tokens.css` for colors) so you know which variables exist.
- Both files are already imported globally through `src/app/globals.css`, so every page gets the variables. Don't import them again in modules.
- ALWAYS use the variables below. NEVER hardcode font sizes, font weights, line heights, margins, paddings or max widths when a variable exists.
- If the design needs a value with no variable, STOP and ask me. Don't invent a value.
- Don't edit `src/styles/typography.css` or `src/styles/tokens.css` unless I ask you to.

## Font size names I use in prompts → variables
When I write a size name in brackets, e.g. "[X]+ (h3)", use exactly this variable:

| I write        | font-size                 |
|----------------|---------------------------|
| (h1)           | `var(--text-h1)`          |
| (h2)           | `var(--text-h2)`          |
| (h3)           | `var(--text-h3)`          |
| (h4)           | `var(--text-h4)`          |
| (h5)           | `var(--text-h5)`          |
| (desc) / (para)| `var(--text-body)`        |
| (body-lg)      | `var(--text-body-lg)`     |
| (caption)      | `var(--text-h5)`          |

- If I don't give a size for some text, ask me. Don't guess.
- The size name is only the CSS font size. Pick the HTML tag based on meaning. A stat number using (h3) can be a `<p>`. Each page has only ONE real `<h1>`.

## Default text styles
- FONT FAMILY: ALWAYS use `var(--font-Inter)` for ALL text — headings, paragraphs, captions, labels, everything. Never use `--font-primary` or `--font-secondary`.
- Headings (h1–h5 sizes): line-height `var(--line-tight)`, letter-spacing `var(--header-letter-spacing)`
- Paragraphs (desc / para / body-lg): line-height `var(--line-para)`
- Captions: line-height `var(--line-normal)`
- Weights: use only `var(--weight-light | regular | medium | semibold | bold)`. If the design's weight isn't clear, ask me.

## Spacing and layout — section root rule (MANDATORY, every section)
A "section" = any component that renders one horizontal block of a page
(usually a `<section>` element containing a `SectionHeader`). Whenever you
create a NEW section component — for any page, whether or not my prompt
mentions this rule — do ALL of the following:

1. Give the section its own CSS module (`<SectionName>.module.css`).
2. The OUTERMOST element the component returns (the `<section>` itself, not
   an inner wrapper) uses `className={styles.section}`.
3. The `.section` class in that module MUST start with exactly these lines:
   ```css
   .section {
     position: relative;
     margin-top: var(--section-header-margin);
     padding-bottom: var(--padding-bottom);
   }
   ```
4. Never change these values, never remove these lines, never override them
   from a page or a media query. You may ADD other properties to `.section`
   after these lines if the design needs them.

Example:
```tsx
<section className={styles.section} aria-label="...">
  <ContentWrapper>
    <SectionHeader title="..." highlight="..." description="..." />
    {/* section content */}
  </ContentWrapper>
</section>
```

Before finishing any task, check every new section component against
points 1–4.

## Cards
- Cards in a grid MUST fill the full width of their column (`width: 100%` on the
  card, and `minmax(0, 1fr)` columns). A card must never shrink to fit its text,
  so every card in the same column is the same width.
- Text inside a button must never overflow or be cut off. If the label is longer
  than the button's fixed width, use the `Button` size that fits its text
  (`size="content"`) instead of a fixed-width size.

## SectionHeader (top of every section)
- Every section starts with the `SectionHeader` component. It contains BOTH the section heading AND its description.
- Never write a section heading or section description by hand. Always use `SectionHeader`.
- `SectionHeader` controls its own font sizes, colors and spacing. Pages must not override them.
- Props:
  <!-- Change this to match your component -->
  - `title` – heading text
  - `highlight` – optional words in the primary blue
  - `description` – text under the heading

## Colors
- Primary blue (labels, highlights): #3093E8
- Blue buttons: always reuse the existing Navbar button, i.e. `<Button href="..." variant="heroPrimary" size="cta">` from `src/components/Common/Button/Button`. Never create a new blue button style.

## Other shared components (reuse, never duplicate)
<!-- Add yours as you build them -->
- `Navbar`, `Footer`
- `Button` – variants: `primary` (blue), `secondary` (dark)
- `Card`
- `LogoStrip`

## How to build a page
1. Look at the design screenshot and list its sections. For each section, say which shared components you'll reuse and which new ones you need. Wait for my OK before coding.
2. Build the page in its own folder and use the components and variables above.
3. Make it responsive (desktop, tablet, mobile), even if the design shows only desktop.
4. Use images from `public/assets/`. If one is missing, put in a labeled placeholder and tell me.
5. Keep placeholder text such as `[X]+` exactly as it appears. Don't invent numbers or client names.
6. When finished, list anything that differs from the design and any values you weren't sure about.
