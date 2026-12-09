# Requirements

## Functional requirements

| ID | Requirement |
|---|---|
| FR-001 | Display all published findings in the catalog |
| FR-002 | Add a finding with title, category, description, location, date, shift, period, and photo |
| FR-003 | Search findings by name or keywords |
| FR-004 | Filter findings by category |
| FR-005 | Display finding details and current status |
| FR-006 | Submit a return request with alias and ownership details |
| FR-007 | Prevent claims for unavailable findings |
| FR-008 | Review requests in clarify, reject, or approve states |
| FR-009 | Change an approved finding to returned |
| FR-010 | Show an archive of returned findings |

## Validation requirements

- Required fields must be filled
- Finding dates must be within the past month and not in the future
- Accepted photos must be JPEG, PNG, or WebP
- Photo size must not exceed 5 MB
- Custom time is required when Other time is selected
- Duplicate active demo requests are not allowed

## Non-functional requirements

- The interface must be understandable on mobile and desktop
- The demo must operate without a backend
- Local data changes must persist through browser localStorage
- Image load failures must use a placeholder
- Text inserted into HTML must be escaped
- Accessibility controls must include labels and live status regions
