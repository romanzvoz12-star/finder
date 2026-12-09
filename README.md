# FindBack

**FindBack is a web system for finding and returning lost and found items at school.**

## About the project

FindBack centralizes information about found items in a single catalog instead of distributing it across school chats and groups. Students can browse items, search by name or keywords, filter by category, and submit a return request.

## Project goal

Create a simple centralized system that helps students find lost belongings and return them to their owners.

## Target users

- **Students:** find lost items and submit return requests.
- **Teachers:** help students with lost and found items.
- **School administration:** oversee the process.
- **Findings coordinators:** add items and organize handover.

## Main features

- FindBack catalog
- Search by name or keywords
- Category filters
- Item photos and descriptions
- Finding location and date
- Availability and returned status
- Demo return requests
- Local demo review and archive

## Implementation options

### 1. FindBack Catalog

A centralized catalog with published findings. It includes a local demo for adding items, submitting requests, reviewing requests, and archiving successful returns.

**Advantages:** simple interface, one source of information, easy mobile use, low implementation cost.

**Disadvantages:** findings must be added regularly and a responsible coordinator is required.

### 2. FindBack AI Match

Uses artificial intelligence to compare lost-item descriptions or photos with the catalog.

**Advantages:** faster search and support for uncertain descriptions.

**Disadvantages:** higher development cost and possible recognition errors.

### 3. FindBack Community

A social-style feed with posts, comments, reactions, and direct communication.

**Advantages:** fast information sharing and student interaction.

**Disadvantages:** requires moderation, may attract spam, and can distract from the main goal.

**Selected option:** FindBack Catalog.

## MVP scope

- Browse all published findings
- Add findings with photos and descriptions
- Search and category filtering
- Finding location and date
- Submit a return request
- Review requests in demo mode
- Available and returned item statuses

## Future possibilities

- Authentication
- Personal accounts
- Status notifications
- Date and location filters
- Editing published findings
- Administrative dashboard
- Text or photo AI search
- QR codes
- Statistical reports

## Safety principles

- Collect only the data required to operate the platform.
- Do not publish phone numbers, addresses, or personal photos unnecessarily.
- Do not confirm ownership solely on the basis of a request.
- Require verification by a responsible person before handover.
- Moderate findings and reports of suspicious activity.

## Run locally

Open `index.html` in a browser. The project uses browser `localStorage`, so no server or database is required for the demo.
