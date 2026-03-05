# Donation Form — Multi-Step Refactor

## Refactor Plan

The existing form dumps all fields onto a single page. I'll refactor it into a 3-step card experience:

**Step 1: Personal Info** (firstName, lastName, email) → **Step 2: Donation Amount** (preset buttons + custom input) → **Step 3: Review & Submit** (optional message + summary of all entered data + submit button).

I'll use a single `FormStepper` component that holds one shared `formData` state object. Each step is a focused child component that receives the form state and an updater via props. Going back preserves all fields because the state lives in the parent — no data is lost on navigation. A `ProgressBar` component at the top shows which step the user is on. I chose not to use an external form library (like react-hook-form) because the scope is small enough that vanilla React state keeps things simple and readable.

The 3-step grouping was chosen because it maps to natural user intent: "who am I" → "how much" → "confirm and send." Fewer steps would cram too much together; more steps would feel tedious for 5 fields.

## Component Structure

```
app/
  page.tsx                          — renders FormStepper
  components/
    FormStepper.tsx                 — orchestrates steps, holds form state, navigation logic
    ProgressBar.tsx                 — visual step indicator (Step X of 3)
    steps/
      PersonalInfo.tsx              — firstName, lastName, email
      DonationAmount.tsx            — preset buttons + custom amount input
      ReviewSubmit.tsx              — optional message, data summary, submit
```

## Improvements (given more time)

- **Form validation library** — integrate `zod` + `react-hook-form` for schema-based validation with better error messages
- **Animations** — add slide transitions between steps using `framer-motion` for a smoother feel
- **Persistence** — save form state to `localStorage` so users don't lose progress on accidental page refresh
- **Accessibility** — add `aria-live` regions for step changes, focus management when navigating between steps
- **Unit tests** — test step navigation, validation gating, and form submission output

## Time

- **Estimate before starting:** 01:15
- **Actual time spent:** 01:10
