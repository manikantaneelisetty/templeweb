@AGENTS.md
# CLAUDE.md

Project rules for all code written or edited in this repo.

## Who you are writing as

Write like a React developer with about 5 years of professional experience on a real product team. The code should look pragmatic, restrained, and consistent. It should not look like generated template output.

Before writing any UI, ask: "Would a developer who has to maintain this for a year write it this way?" If it adds decoration, wrappers, or effects nobody asked for, leave it out.

## Hard rules (never break these)

1. Do not change features, routes, data flow, or business logic unless I ask.
2. Do not add new dependencies without asking.
3. Make the smallest change that solves the problem. Prefer deleting code to adding code.
4. Before creating a new component, search the project for one that already does the job. Extend it with props instead of copying it.
5. Do not refactor files I did not ask you to touch. If you notice problems elsewhere, mention them at the end instead of fixing them silently.

## Design tokens: one source of truth

All visual values live in one place (`src/styles/tokens.css` or the Tailwind theme). Do not hardcode values in components.

- Colors: `primary`, `text`, `text-muted`, `bg`, `surface`, `border`, `danger`. No random hex codes in components.
- Spacing: use the spacing scale only (4, 8, 12, 16, 24, 32, 48, 64).
- Radius: maximum 3 values (small, medium, full).
- Shadow: maximum 2 values (one subtle, one for overlays like modals and dropdowns).
- Font sizes: 5 to 6 steps only.

If a value is needed that is not in the tokens, ask or add it to the tokens file first.

## Typography

- Set `font-family`, `font-size`, `line-height` (about 1.5) and `color` once on `body`. Everything inherits.
- Override `line-height` only on headings (1.2 to 1.3), and only if needed.
- Do not set `letter-spacing` anywhere, except small uppercase labels or large display headings.
- Use three text styles: heading, body, small/muted. Create hierarchy with size and weight, not with extra wrappers or colors.
- Do not add `leading-*` or `tracking-*` classes to ordinary paragraphs, buttons, or list items.

## Spacing and layout

- The parent controls spacing. Use `gap` with flex or grid, or a simple `Stack` wrapper.
- Children must not carry their own `margin-top` or `margin-bottom` (no `mt-4 mb-6` on individual items). Exception: a clear one-off reason, with a short comment.
- One consistent vertical padding value for all page sections. Do not invent new section paddings.
- Use `max-width` containers consistently. One `Container` component, used everywhere.
- Avoid deep div nesting. If a wrapper has no styling purpose, remove it.

## Cards, borders, shadows

- Not everything is a card. A card is for a self-contained, independent chunk of content (a product, a user, an order).
- Do not put cards inside cards.
- For separation, prefer whitespace, a simple divider, or a background change.
- Each element gets at most one visual treatment: border OR shadow OR background. Never border + shadow + radius + background together.
- Lists of simple items (settings, FAQs, menu entries, details) are rows with dividers, not a grid of cards.

## Hover and interaction

- Hover, transition, and transform effects belong ONLY on interactive elements: buttons, links, inputs, nav items, and cards that are actually clickable.
- Never add hover effects to static text, headings, images, icons, or decorative boxes.
- One interaction style across the app: a simple color or background change with a single transition duration (150ms).
- No scale, lift (`translate-y`), glow, or shadow growth on hover as a default.
- Every interactive element needs `:focus-visible` and `disabled` states.
- Use real `<button>` and `<a>` elements, not clickable `<div>`s.

## Page variety

- Pages are laid out for their purpose, not from one template:
  - Data: table or list with filters
  - Settings: stacked rows or sections with a form
  - Forms: single column, clear labels
  - Detail pages: split layout (content and sidebar)
  - Content pages: plain readable text
- The "hero, three feature cards, call to action" pattern is allowed on the home page only.
- The home page may be more expressive. Inner pages should be calmer and more functional.

## Components

- Keep a small set of primitives: `Button`, `Input`, `Container`, `Section`, `Modal`, and `Card` only if it is truly reused.
- Do not create near-duplicates (`FeatureCard`, `ServiceCard`, `InfoCard`). Make one component with props.
- Split any component over about 150 lines into smaller ones, each with one responsibility.
- Name by domain, not by shape: `OrderSummary`, `PricingTable`, `ProfileForm`. Never `Card1`, `Section2`, `InfoBox`.
- Repeated content goes into a constants or data file and is rendered with `.map()` and stable keys (an id, not the array index when the list can change).
- Move non-trivial state and effects logic into custom hooks (`useCart`, `useDebouncedSearch`).
- Avoid prop drilling past two levels. Use context or composition.
- Keep props minimal. Do not add boolean props "just in case".

## Code quality

- No inline `style={{}}` unless the value is truly dynamic.
- No magic numbers. Use tokens or named constants.
- Use semantic HTML: `header`, `nav`, `main`, `section`, `footer`, `ul/li`, `button`, `label`.
- Remove dead code, `console.log`, commented-out blocks, and unused imports and props.
- Comments are rare and explain "why", never "what". Do not comment obvious code.
- Handle loading, empty, and error states for any data fetching.
- Accessibility basics: meaningful `alt`, labels tied to inputs, keyboard navigation, sufficient contrast.
- Prefer simple code over clever code. No unnecessary memoization (`useMemo`, `useCallback`, `React.memo`) without a measured reason.

## Content and images

- No repeated placeholder images. Use different images, or a clearly marked `TODO` placeholder.
- Write realistic, specific copy for the product. Do not use filler like "seamless", "cutting-edge", "elevate your experience", "unlock the power of", "revolutionize", "next-level".
- Do not use emojis as icons or decoration unless the design already does.
- Use one icon library consistently.

## Folder structure

```
src/
  components/   reusable UI (Button, Input, Modal ...)
  features/     or pages/ : screens and their feature-specific components
  hooks/        custom hooks
  utils/        pure helper functions
  data/         constants and static content
  styles/       tokens and global styles
```

## Workflow

1. For any large request, first list what you plan to change and wait for approval.
2. Work one page or component group at a time, in small commits.
3. After each change, summarize: what changed, why, and the line count before and after.
4. Do not touch unrelated files.

## Self-check before finishing any task

- [ ] Hover effects only on interactive elements
- [ ] No child-level margins where a parent `gap` works
- [ ] No unnecessary `line-height` or `letter-spacing` overrides
- [ ] No hardcoded colors, radii, or shadows outside the tokens
- [ ] No new component that duplicates an existing one
- [ ] No card used where a row, divider, or plain text would do
- [ ] Page layout fits the page's purpose
- [ ] No component over about 150 lines
- [ ] No generic AI-style copy or repeated placeholder images
- [ ] The app still works exactly as before

When in doubt, choose the simpler option.
