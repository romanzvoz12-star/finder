# FindBack Concept

## 1. General information

FindBack is a web platform for searching for and returning lost and found items within a single school. The first implementation concept is **FindBack Catalog**, a centralized catalog of published findings.

## 2. Purpose

FindBack helps students find lost belongings faster and return them to their owners. It gathers finding information in one place so users do not need to search across different chats or rely only on verbal questions.

## 3. FindBack Catalog concept

The catalog stores published findings in a shared collection. Each item can include a photo, description, location, name, category, date, and status.

Users browse or search the catalog and submit return requests. A responsible person verifies each request and organizes handover.

## 4. Platform flow

1. A found item is added to the catalog with available details and a photo.
2. A student browses or searches for the item.
3. If the student believes the item is theirs, they submit a request.
4. A responsible person verifies the request.
5. The item status changes to returned after successful handover.

The exact account permitted to create and publish findings is not yet defined.

## 5. Primary users and roles

| User | Role |
|---|---|
| Students | Browse findings and submit return requests |
| Findings coordinators | Review requests and organize handover |
| Teachers | May help students; their exact platform permissions are not defined |
| School administration | Oversees the process; exact platform permissions are not defined |

## 6. Use scenarios

### A student searches for a lost item

The student opens the catalog, views photos and descriptions, or searches by name, keyword, and category.

### A student submits a return request

The student submits a request for a matching item. A responsible person checks the claim and organizes handover.

### A finding is added

The catalog entry includes a photo, description, and finding location. Publishing permissions and pre-publication verification still need to be defined.

## 7. Product value

- Finding information is stored in one place instead of separate chats.
- Users can search photos, descriptions, and item details.
- A responsible person manages return requests.
- Item status shows whether an item is available.
- The catalog reduces the need to check school chats repeatedly.

## 8. Project boundaries

Included in the current concept:

- A web catalog for one school
- Search and category browsing
- Photos and item details
- Return requests
- Coordinator verification
- Available and returned statuses

Excluded from the current concept:

- AI matching
- Photo search
- Automatic matches
- QR codes
- Usage statistics

Owner identity verification, moderation, access control, personal data handling, and handover procedures must be defined separately.

## 9. Open questions

- Who creates and publishes findings?
- Who verifies entries before publication?
- What actions may teachers and administrators perform?
- What rules govern request verification and handover?
- Which future capabilities should be prioritized?
