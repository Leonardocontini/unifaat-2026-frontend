# React to-do app with filter, counter, and state management

This change delivers a local React + Vite + TypeScript to-do app with add, toggle, delete, and filter features. State lives entirely in `App`, which distributes data and callbacks to `TaskForm`, `TaskList`, and `TaskItem` via typed props. A previous review pass flagged `strict: true` missing from `tsconfig.app.json`; the second commit (`eae16a1`) fixed it, confirmed by the recorded `npx tsc --noEmit: exit 0` and `npm run build: success`. One rule violation remains.

**Watch for:** `App.tsx` has no `type Props` declaration (confirmed) — the rule requires one in every component file and does not carve out an exception for a root component with no props.

**Verdict**: NEEDS_CHANGES

---

## High-level view

All four required components (`App`, `TaskForm`, `TaskList`, `TaskItem`) are present as `.tsx` files. Each non-App component declares `type Props`. `App` omits it because it receives no external props; the rule does not explicitly exempt it, so this is a gap. The fix is one line.

`tsconfig.app.json` has `"strict": true` and `tsc --noEmit` exits 0. The `tf.md` has all three required fields.

---

<details>
<summary>Issues (1)</summary>

1. **`type Props` missing from `App.tsx`** — The rule requires `type Props` in every component file. `App` takes no external props, but the rule provides no exception. Add `type Props = Record<string, never>` (or an equivalent empty-props alias) before `function App()`.

</details>

---

<details>
<summary>Details</summary>

## `type Props` absent from `App.tsx`

Every component file is required to declare `type Props`. `TaskForm`, `TaskList`, and `TaskItem` all do. `App.tsx` does not. The rule as written — "type Props declared in each component file" — covers this case. The fix is mechanical: add `type Props = Record<string, never>` before the `function App()` declaration.

</details>

---

<details>
<summary>Files changed</summary>

| File | What changed |
|---|---|
| `6325054-tf-08/tf.md` | Delivery metadata: Nome, RA, GitHub |
| `6325054-tf-08/app/src/types.ts` | `Task` and `Filter` type definitions |
| `6325054-tf-08/app/src/App.tsx` | Root component: state, handlers, filter buttons, counter |
| `6325054-tf-08/app/src/components/TaskForm.tsx` | Controlled input with add handler and empty-name guard |
| `6325054-tf-08/app/src/components/TaskList.tsx` | Filtered list renderer with "Nenhuma task" empty state |
| `6325054-tf-08/app/src/components/TaskItem.tsx` | Task row with named toggle and delete handlers |
| `6325054-tf-08/app/src/main.tsx` | Vite entry point (boilerplate) |
| `6325054-tf-08/app/tsconfig.app.json` | TypeScript config — `strict: true` added in second commit |
| `6325054-tf-08/app/vite.config.ts` | Vite config (boilerplate) |

Full diff: `git diff main...6325054-tf-08`

</details>
