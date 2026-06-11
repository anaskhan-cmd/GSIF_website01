## 2026-06-11 - Interactive Focus Mechanics for CSS-Driven Accordions
**Learning:** Pure CSS accordions relying on `:focus-within` fail for keyboard navigation when their headers are plain `div`s (even with `tabIndex=0`).
**Action:** Always use semantic interactive elements like `<button>` inside accordion headers to natively support keyboard focus states correctly, avoiding broken tab-navigation logic and satisfying `:focus-within` requirements seamlessly.
