# Mail

How scanned mail is filed for City Skyline Realty's 17 buildings.

## Where scanned mail goes

- Scans land on the City Skyline shared Drive in `0. Mail Inbox`.
- The **Mail Sorter** (a Google Apps Script on the work account) checks the inbox every 15 minutes and files each scan into that building's folder: `1. Buildings\{bldg}\{subfolder}`.
- Anything it cannot place goes to `0. Needs Review` for a person to file.
- The office is in building 507. The office address on a letter never means building 507.
- IRS mail (levies, CP notices) goes to the general IRS taxes folder, named `{bldg} {notice type} {date}`.

## Signed leases

- A signed lease goes straight into `1. Buildings\{bldg}\Leases`.
- Name it `{bldg}-{apt} {end date}.pdf`, with the lease **end** date written as `YYYY-MM-DD`.
- Per-unit "RS LEASES" rent-audit folders hold unsigned drafts. Never file a signed lease there.

## Renewal forms: 1-year or 2-year

- A renewal form lists both a 1-year and a 2-year end date.
- The **checked box** decides which one is used (Part B, bottom of page 1: first box = 1 year, second box = 2 year).
- If the box cannot be read, or no answer comes back, the renewal **waits** in the inbox and is tried again on later runs. It is never guessed. If it still has no answer after a few tries, a person decides.

## The personal Gmail draft

- An older first draft of the sorter ("autoSort (personal draft)") exists. It is **off**: it has no triggers and does not run.
- Do not turn it on. A second sorter on the same inbox would fight the Mail Sorter.

## Stop lines

- **ASK DAVIS FIRST** before changing a lease or rent in MRI.
- **ASK DAVIS FIRST** before sending any mail, email or message.
- **ASK DAVIS FIRST** before deleting a file. Rename or move it instead.

Never type a password or sign in for anyone. If Google is signed out, stop and tell Davis.
