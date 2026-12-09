# Bug Reports

## BUG-001

- **Related requirement:** FR-007
- **Test cases:** TC-FR007-NEG-003
- **Title:** Incorrect claim-impossible message
- **Environment:** Local demo client
- **Severity:** Low
- **Priority:** Low
- **Status:** Resolved

The client now uses a clear English message when a request is unavailable:
“A request cannot be submitted for this item.”

## BUG-002

- **Related requirement:** FR-002
- **Test cases:** TC-FR002-001
- **Title:** Older localStorage findings did not receive photos
- **Environment:** Records created before the photo field was added
- **Severity:** Medium
- **Priority:** High
- **Status:** Resolved

The storage migration fills missing photos for known seed findings. The application also falls back to `assets/images/placeholder.svg` when an image cannot load.
