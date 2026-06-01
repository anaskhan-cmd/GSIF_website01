## 2024-06-01 - Interactive Element State Management
**Learning:** Relying purely on CSS :hover and :focus-within for interactive elements like accordions creates accessibility barriers, as the expanded state is not semantically exposed to screen readers and is difficult for keyboard users to control reliably.
**Action:** Ensure accordions are implemented as interactive elements that toggle their state via React state and announce their expanded/collapsed state using aria-expanded and aria-controls attributes.
