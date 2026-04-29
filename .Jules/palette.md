## 2024-04-29 - CSS-Only Accordions Fail Accessibility

**Learning:** The GSIF app relies heavily on CSS `:hover` and `:focus-within` for accordion content visibility. While this works visually for mouse users, it fails completely for touch devices (no hover state) and creates confusing experiences for screen readers (content appears/disappears unexpectedly on focus).

**Action:** Replace CSS-only visibility with React state-driven toggles. Add `aria-expanded` to buttons and bind the content's `max-height` classes to the React state to ensure true cross-device and screen reader accessibility.
