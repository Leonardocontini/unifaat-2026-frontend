# React to-do app with filter and state management

This change delivers a local React + Vite + TypeScript to-do app with add, toggle, delete, and filter features. State lives entirely in `App`, which distributes data and callbacks to `TaskForm`, `TaskList`, and `TaskItem` via props. The implementation is clean and mostly rule-compliant. The single blocking issue is a missing `strict: true` in `tsconfig.app.json`, which means TypeScript strict mode is not active despite being an explicit requirement.

**Watch for:** `strict: true` absent from `tsconfig.app.json` (confirmed) — all strictness-dependent checks (strict null checks, no-implicit-any, strict function types) are off.

**Verdict**: NEEDS_CHANGES

---

## High-level view

`tsconfig.app.json` does not include `strict: true`. The file has individual linting flags (`noUnusedLocals`, `noUnusedParameters`, etc.) but omits the `strict` umbrella, which the requirement names explicitly. The tsc exit-0 recorded in the commit message was achieved without strict mode enabled, so its value as a compliance signal is limited.

The `tf.md` file is present with all three required fields (Nome, RA, GitHub) and the branch name matches the `RA-tf-08` format.

---

<details>
<summary>Issues (1)</summary>

1. **`strict: true` missing from tsconfig.app.json** — The requirement mandates TypeScript strict mode. `tsconfig.app.json` has individual lint flags but no `strict: true`, leaving `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, and related checks disabled. Add `"strict": true` to `compilerOptions` in `tsconfig.app.json` and confirm `npx tsc --noEmit` still exits 0.

</details>

---

<details>
<summary>Details</summary>

## `strict: true` absent from TypeScript configuration

`tsconfig.app.json` lists several lint-oriented flags but does not include `"strict": true`. Without it, `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, and `strictPropertyInitialization` are all off. The requirement is explicit: "TypeScript strict mode". The recorded tsc exit-0 in the commit message does not contradict this finding — tsc passes fine without strict, it just doesn't enforce the checks the course requires.

The fix is one line in `compilerOptions`:
```json
"strict": true,
```


</details>

---

<details>
<summary>Files changed</summary>

| File | What changed |
|---|---|
| `6325054-tf-08/tf.md` | Delivery metadata: Nome, RA, GitHub |
| `6325054-tf-08/app/src/types.ts` | `Task` and `Filter` type definitions |
| `6325054-tf-08/app/src/App.tsx` | Root component: state, handlers, filter buttons, counter |
| `6325054-tf-08/app/src/components/TaskForm.tsx` | Controlled input and add handler |
| `6325054-tf-08/app/src/components/TaskList.tsx` | Filtered list renderer with empty state |
| `6325054-tf-08/app/src/components/TaskItem.tsx` | Individual task row with toggle and delete |
| `6325054-tf-08/app/src/main.tsx` | Vite entry point (boilerplate) |
| `6325054-tf-08/app/tsconfig.app.json` | TypeScript config — missing `strict: true` |
| `6325054-tf-08/app/vite.config.ts` | Vite config (boilerplate) |

Full diff: `git diff main...6325054-tf-08`

</details>
