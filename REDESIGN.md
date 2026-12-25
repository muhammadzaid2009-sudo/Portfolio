# Portfolio redesign

## Direction
- Editorial visual identity with restrained blue accents, warm neutral surfaces, strong typography and technical details.
- Preserve the existing static-site architecture unless measured requirements justify a framework.
- Keep the existing production branch untouched while changes are reviewed on `redesign/editorial-foundation`.

## Implementation stages
1. **Foundation:** design tokens, typography, spacing, responsive refinements and a maintainable override layer.
2. **Information architecture:** simplify navigation and group projects, case studies, writing and credentials clearly.
3. **Project experience:** reusable project cards and individual project detail pages with evidence, methods, validation and limitations.
4. **Interactive features:** accessible terminal, project filters and expandable home-lab details. All core content remains available without interaction.
5. **Quality:** responsive device checks, keyboard and screen-reader checks, metadata, performance and production-header verification.

## Safety and credibility
- Do not publish employer logs, internal IPs, customer data, credentials or confidential incident details.
- Use synthetic or sanitized examples for security case studies.
- Label work as completed, in progress or planned accurately.
- Do not claim test results until they have been run.

## Current status
- [x] Created an isolated redesign branch.
- [x] Added an editorial design layer without replacing existing layout or JavaScript.
- [ ] Review visual result and validate mobile/desktop behavior.
- [ ] Continue with content architecture and project detail pages.
