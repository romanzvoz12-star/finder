# AI Usage Audit

## Current implementation

The current FindBack demo does not use AI. Search and filtering are implemented locally in JavaScript.

## Potential AI uses

- Match text descriptions to catalog entries
- Suggest categories from descriptions or photos
- Compare photos for visual similarity
- Generate notification drafts
- Identify uncertain or duplicate entries

## Data handled

Potential AI processing could involve item titles, descriptions, categories, photos, and finding locations.

## Requirements before AI adoption

- Obtain school approval
- Use only approved and privacy-conscious providers
- Remove unnecessary personal information
- Obtain consent where required
- Provide human review for all consequential decisions
- Test accuracy for the intended school data
- Document errors and false matches

## Rejected or deferred approaches

Automatic owner determination should not be used as the sole basis for handover. The system must not send private data to an external AI provider without authorization.
