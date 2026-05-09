## 2024-05-10 - Global Footer Missing Icon Labels
**Learning:** Found an accessibility issue pattern specific to global layouts in this app where global footer action icons (share, language) lack `aria-label`s and `focus-visible` indicators. Given these are high-traffic global elements, they are a critical accessibility oversight that impacts navigation.
**Action:** Always check global layout components (like footers and headers) for icon-only action links and verify they contain descriptive labels and keyboard focus states.
