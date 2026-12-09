# FindBack Security

## Objectives

Security should prevent unnecessary disclosure of personal information, abuse of requests, and item handover without responsible-person verification.

## Data to avoid

- Home addresses
- Phone numbers where an internal request is sufficient
- Precise user locations
- Passport or identity numbers
- Full birth dates
- Personal photos
- Passwords for unrelated services
- Address book contacts

## Demo limitations

The prototype stores findings and requests in browser `localStorage`. This is not secure server-side storage and must not be treated as authentication or ownership verification.

## Roles

| Role | Responsibility |
|---|---|
| Student | Submit accurate information without private contact details |
| Responsible person | Verify requests and organize handover |
| Administrator | Moderate findings and investigate suspicious activity |

## Risks

| Risk | Mitigation |
|---|---|
| Incorrect description | Allow editing and review |
| False finding | Moderate entries before publication |
| Unauthorized claimant | Verify ownership by a responsible person |
| Inappropriate photo | Review before publication |
| Duplicate finding | Add duplicate reporting and merge workflow |
| Information leak | Restrict access and protect storage |
| Spam | Apply rate limits and moderation |

## Operating rules

- Do not hand over an item based only on a request.
- Do not expose the owner's full name to every user.
- Do not publish private contact details.
- Do not use shared accounts for responsible actions.
- Define incident response and data retention before production use.
