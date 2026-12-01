# Guide content files

`ladders.json`, `places.json`, and `contacts.json` are the source of truth for step ladders, unclaimed-money guides, and official contacts. Run `npm run sync-content` from `frontend/` after editing any file here.

## Multilingual schema

User-facing text in `ladders.json` and `places.json` uses a plain object with three language keys:

```json
{
  "en": "English text",
  "hi": "Hindi text",
  "gu": "Gujarati text"
}
```

List fields (`evidence`, `keepReady`, `howToSearch`, `howToClaim`) are arrays of those `{ "en", "hi", "gu" }` objects.

## Plain fields (not translated)

- IDs, numbers, dates, phone numbers, URLs, `contentStatus`, `translationStatus`, `contactId`, and `scriptId` stay plain strings or numbers.
- `steps[].request` stays English because complaint letters and `buildDraft` are sent in English.
- `contacts.json` text fields stay English because `hours`, `languages`, and `note` are not displayed in the app and `name` is used in English drafts.
