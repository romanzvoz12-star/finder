# Test Cases

## Catalog

### TC-FR001-001

- Open the catalog
- Verify seeded items are displayed
- Verify available and returned counts are correct

### TC-FR003-001

- Enter “headphones” in search
- Verify only matching findings remain

### TC-FR004-001

- Select Electronics
- Verify only electronic findings remain
- Select All
- Verify all findings return

## Add a finding

### TC-FR002-001

- Open Add an Item
- Submit an empty form
- Verify required-field errors appear

### TC-FR002-002

- Enter a valid future or too-old date
- Verify date validation fails

### TC-FR002-003

- Upload a text file
- Verify the photo type error appears

### TC-FR002-004

- Upload a valid photo under 5 MB
- Verify the preview appears and submission succeeds

## Claims

### TC-FR006-001

- Open an available item
- Submit an empty claim
- Verify required-field errors appear

### TC-FR006-002

- Submit a valid claim
- Verify it appears in the review section

### TC-FR006-NEG-001

- Submit two claims for the same item
- Verify the duplicate is rejected

### TC-FR007-NEG-003

- Try to open a claim dialog for a returned or nonexistent item
- Verify submission is prevented

## Review

### TC-FR008-001

- Select Needs clarification
- Verify the status changes

### TC-FR008-002

- Select Reject
- Verify the status changes to Rejected

### TC-FR008-003

- Approve handover
- Verify the item status changes to Returned
- Verify the item appears in the archive
