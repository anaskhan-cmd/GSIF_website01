## 2024-05-07 - Fixing CSS-only Accordions in React

**Learning:** CSS-only accordions relying on `:focus-within` and `:hover` for toggling visibility look nice visually but fail on keyboard interactions and are inaccessible to screen readers because they don't provide explicit `aria-expanded` and `aria-controls` properties and are missing semantic `<button>` wrappers for the click handlers.
**Action:** When building custom accordion components in React, always use a managed state variable to control toggles, wrap the trigger inside a semantic `<button>`, and supply both `aria-expanded` and `aria-controls` properties for a robust, keyboard-navigable UX.
