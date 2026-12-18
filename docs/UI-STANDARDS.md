# UI standards

The look and feel of App Init Pipeline Test, and the rules every screen follows. The tokens below live in
`src/renderer/styles/tokens.css`; components use those variables, never raw values. Change a
token there and here together, and say why in a [decision record](decisions/README.md) when it's
a real change of direction.

## Character

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

## Color

Every screen works in both palettes. Users pick **System default**, **Light** or **Dark** in
Settings > Appearance; a new install starts with **System default (follows the operating system)**.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--color-bg` | `#f7f7f8` | `#141417` | Window background |
| `--color-surface` | `#ffffff` | `#1d1d22` | Panels, cards, navigation |
| `--color-text` | `#1c1c1f` | `#ececf1` | Body text |
| `--color-muted` | `#61616b` | `#a0a0ab` | Secondary text, hints |
| `--color-border` | `#dcdce0` | `#2e2e36` | Dividers, input borders |
| `--color-accent` | `#0f766e` | `#2dd4bf` | Primary actions, selection, focus |
| `--color-accent-text` | `#ffffff` | `#0d0d10` | Text on the accent color |

Both columns are in use, and every new color token needs a value in each. Text must reach WCAG AA contrast (4.5:1, or 3:1
for large text) against the surface it sits on. Use `--color-danger` and `--color-success` only for
errors and confirmations, never decoration.

## Type

- Interface font: `Inter, system-ui, sans-serif`
- Code and data font: `"JetBrains Mono", ui-monospace, monospace`
- Base size: `14px`

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

## Space, shape and motion

- Spacing unit: `4px`. Use `--space-1` … `--space-6`; density is **comfortable**.
- Corner radius: `8px` (`--radius`).
- Motion: `150ms` transitions (`--motion`), and none when the system asks for reduced motion.

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

## Layout and navigation

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

## Components

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

## Voice and copy

Placeholder for the pipeline test: this app exists only to exercise CI, releases, Pages and updates.

- Labels name the thing or action plainly. Pages, sections and named controls take their labels
  from `src/shared/ui.ts`, so the UI and the user guide always match.
- Errors say what happened and what to do next.

## Every screen

- Handles its empty, loading and error states.
- Works with the keyboard alone, with a visible focus ring (`--focus-ring`).
- Has accessible names for icon-only buttons, and labels for every input.
- Holds up at the minimum window size (720 × 480) and when maximized.
- Gets screenshots (`npm run e2e`) checked against this page before its pull request.
