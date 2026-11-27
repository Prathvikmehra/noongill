# Public Content Files

This directory contains the verified public facts, escalation ladders, and search guides served by the backend.

## 1. contacts.json
Official helplines, dispute resolution portals, and ombudsman desks.
- `id`: Unique identifier for the contact (e.g. `nch-phone`, `cybercrime-1930`).
- `name`: Official title of the department or portal.
- `phone`: Dialable helpline digits only (e.g. `1915`), or `null` if portal-only.
- `website`: Official https URL (e.g. `https://consumerhelpline.gov.in`), or `null`.
- `hours`: Operational hours for telephone assistance, or `null`.
- `languages`: Languages supported by telephone operators, or `null`.
- `note`: Important context or auxiliary channels (WhatsApp/SMS).
- `verifiedOn`: ISO date `YYYY-MM-DD` when verified against the official source, or `null`.
- `verifiedAgainst`: The official primary source URL used for verification, or `null`.

## 2. ladders.json
Step-by-step escalation paths for consumer disputes across four issue types (`refund`, `fraud`, `bank`, `insurance`).
- `issue`: The category of dispute (`refund`, `fraud`, `bank`, or `insurance`).
- `title`: Plain English problem summary heading.
- `evidence`: Checklist of receipts, transaction IDs, or documents the user should gather.
- `steps`: Sequential escalation milestones:
  - `id`: Unique identifier for the step (e.g. `refund-step-0`).
  - `dayOffset`: Number of days from filing before advancing to this step (e.g. 0, 7, 30).
  - `who`: The authority or grievance officer to approach.
  - `how`: Guidance explaining how the user should file or communicate.
  - `request`: Exactly one first-person sentence used for the complaint letter.
  - `contactId`: Reference to an entry in `contacts.json`, or `null`.
  - `scriptId`: Phone script template (`cyber1930`, `nch1915`, `rbi14448`), or `null`.

## 3. places.json
Guides for finding and reclaiming forgotten financial assets.
- `safetyTip`: Top-level reminder warning users never to share OTPs for money searches.
- `items`: Guide cards for portals like UDGAM, Bima Bharosa, MF Central, IEPF, EPFO, and Post Office:
  - `id`: Portal identifier (e.g. `udgam`, `iepf`).
  - `name`: Display name of the portal or institution.
  - `covers`: Summary of what financial assets are held there.
  - `keepReady`: Required identity and account documents needed to search.
  - `howToSearch`: Numbered steps to perform the online query.
  - `howToClaim`: Steps to claim funds; always ends with standard official advice.
  - `contactId`: Matching contact identifier from `contacts.json`.
  - `contentStatus`: Classification (`checked-against-secondary-sources`, `general-guidance`).

## 4. keywords.json
Keyword dictionaries in English, Hindi (script & romanized), and Gujarati (script & romanized).
- `issue`: The associated dispute issue (`refund`, `fraud`, `bank`, `insurance`).
- `strength`: Routing priority (`strong` for high-confidence fraud terms, `weak` for general terms).
- `words`: List of trigger phrases and vocabulary.
