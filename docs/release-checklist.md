# Release handover — 2026-12-07

## Source checks
- [x] assets/js/main.js: syntax parsed
- [x] assets/js/archive-admin.js: syntax parsed
- [x] assets/js/case-gallery.js: syntax parsed
- [x] assets/js/journal.js: syntax parsed
- [x] data/projects.json: syntax parsed
- [x] data/publications.json: syntax parsed
- [x] data/journal.json: syntax parsed

## Design baseline
Pretendard, tracking -0.03em, maximum content width 1440px, desktop page heading 28px, body 15px. Preserve compact typography and monochrome layout.

## Remaining release gates
- [ ] Verify actual deployment and desktop/tablet/mobile rendering.
- [ ] Test keyboard navigation, splash, menus, forms, gallery and admin backup/restore in browsers.
- [ ] Register approved project images and publication PDFs.
- [ ] Confirm CV dates and research figures against original records.
- [ ] Connect Firebase Authentication, Firestore and Storage; deploy and test security rules before enabling remote publishing.
- [ ] Measure Lighthouse performance and accessibility.

## Current publishing
Journal and publication JSON exports require manual GitHub upload. Local drafts are not authenticated server records. Do not store confidential material in the public repository. No automatic publishing or server authentication is currently implemented.

Source syntax checks are not runtime or deployment verification.
