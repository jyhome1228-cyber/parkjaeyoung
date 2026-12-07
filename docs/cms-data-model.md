# CMS data model (proposed, not deployed)

Firebase project configuration and administrator UID are prerequisites. Existing JSON remains the public source until migration and validation are complete.

| Collection | Fields |
|---|---|
| projects | id, title, category, summary, body, image, gallery, url, status, order |
| sideProjects | id, title, summary, body, url, image, status, order |
| publications | id, title, year, type, summary, pdf, status |
| journal | id, title, category, date, summary, body, status |
| profile | name, roles, biography, education |

Use separate private draft and public published collections. Public reads are limited to published copies; writes require an authenticated administrator UID verified by server-side security rules. Never trust client-side role checks. Default deny all other access. Keep unpublished files private; public media must be explicitly approved. Storage paths: public/projects/{id}/, public/publications/{id}/, private/drafts/{id}/. Validate MIME type and size; do not upload confidential client assets without permission.

Migration: back up JSON, validate IDs and fields, import as drafts, review, publish approved copies, test unauthorized reads/writes, then switch public rendering. Retain JSON fallback until verification. No Firebase resources or rules have been deployed by this document.
