# Tenant checks

How to enter tenant checks and money orders in MRI on the office computer.
Follow these steps in order. The money must be 100% right. If anything is unclear, hold the check and ask a CSR employee. Never guess.

## Before you start

- A CSR employee signs in to MRI, Google Drive and the bank on the office computer. You never type a password and you never sign in. If MRI shows "Log On" or "Client ID", it is signed out: stop and tell a CSR employee.
- MRI runs in Orca's browser. You drive it with the `orca` command (see "Driving MRI in Orca's browser" below).
- The helper scripts live in the **CheckEntry folder**: `C:\Users\citys\Documents\CheckEntry\`. The full routine rules are in `scheduled-task-prompt.md` in that folder. If this README and that file disagree, that file wins.

## ASK A CSR EMPLOYEE FIRST

Stop and ask a CSR employee before any of these. Do not do them on your own.

- **ASK A CSR EMPLOYEE FIRST:** posting an MRI batch. You only enter batches and leave them unposted. A CSR employee posts them.
- **ASK A CSR EMPLOYEE FIRST:** the bank deposit. A CSR employee scans the checks into the bank website by hand.
- **ASK A CSR EMPLOYEE FIRST:** sending any email, text or message.

## Step 1. Find the new scans

Sharon scans the checks into this Drive inbox:

`G:\Shared drives\City Skyline Drive\CSR Individual Employee\Sharon\DEPOSITS\0. Checks to enter`

If the folder is empty, there is nothing to do. Stop quietly.

## Step 2. Read each check

For every check or money order, read:

- building and apartment (third-party and agency checks often carry the apartment in the memo line)
- payer name
- amount in numbers **and** amount in words: they must match
- check or money order number: the number on the bottom line must match the printed number in the corner
- date

A tenant is matched only when the apartment is on the check **and** the name matches the "All units" roster. If not, hold the check (Step 6).

Money orders: add `-MO` to the end of the number.

## Step 3. Look for duplicates in MRI

Before entering, check MRI for a receipt that is already there for the same tenant, number and amount. If you find one, do not enter it again. Never reverse an MRI receipt. List anything odd for a CSR employee instead.

If MRI says a check number was already used for that resident, the office habit is to add a leading zero to the number. If you are not sure it is a real second check, hold it.

## Step 4. One unposted batch per building

In MRI: Residential Mgmt > Receivables > Payments (the "Cash Receipts" batch screen).

1. Make a **new batch for each building**. Never mix buildings in one batch.
2. Batch date = the deposit date.
3. Batch description = the CSR employee's initials, the date and the building, like `{initials} {M.D.YY} - {bldg}`. **Never put "Claude" or "AI" in a batch name or description.** Descriptions cannot be changed after the batch is made, so get it right the first time.
4. Cash control total = the total of the paper checks for that building.
5. For each check, fill property, building, unit and lease. Pressing Tab on the lease looks up the tenant and **clears** amount, type and check number, so fill those after the lookup. Changing the property clears the building, so re-enter it.
6. Payment type: C for a check, M for a money order.

## Step 5. Save each row, then re-read it

- Save after **every** row. Do not enter several rows and save once.
- MRI's pop-up warnings do not show in Orca's browser, and the row counter on screen can go up even when a save failed. Do not trust the counter.
- After each save, reload the Payments screen fresh and read the row back. Confirm the tenant, amount, type and number are what is on the paper.
- When the building is done, **the batch total in MRI must equal the paper total.** If it does not, stop and find the difference. Do not leave a batch that does not match.

## Step 6. Held checks: use Held-Checks.ps1 only

Hold any check you are not sure about: name does not match, no apartment, amount words and numbers differ, numbers do not match, possible duplicate, unknown payer.

- Held checks go in `Held checks.xlsx` on the Drive, in `Sharon\DEPOSITS\`, on the **Review** tab.
- Read and write that sheet **only** through `Held-Checks.ps1` in the CheckEntry folder:
  - `-Add` adds one row per held check
  - `-List` shows what a CSR employee decided
  - `-CanWrite` checks the sheet can be saved
  - `-MarkEntered` marks a row as entered in MRI
- Never edit the sheet by hand. Never fill the "Your pick" or "Done" cells.
- Enter a held check only after a CSR employee sets **Done = Yes**. A best guess alone never goes into MRI.

## Step 7. File the PDFs

When a building's batch is entered and checked:

1. Print the MRI Receipts List for the batch and save it as a PDF.
2. Put both files in that building's folder, `Sharon\DEPOSITS\{bldg}\`:
   - the scans: `{bldg} {M.D.YY} CHECKS.pdf`
   - the receipts list: `{bldg} {M.D.YY} MRI.pdf`
3. Move the scans out of `0. Checks to enter` so the inbox is empty. Move, never delete.

Then tell a CSR employee which batches are ready to post and what is held.

## Driving MRI in Orca's browser

- MRI address: `https://pmx7.cloud.mrisoftware.com/default.asp?WM=Y`
- Open or go to a page: `orca tab create --url "<url>"` or `orca goto --url "<url>"`
- See the page: `orca snapshot` (gives refs like `@e12`; run it again after every page load)
- Read the page text: `orca eval --expression "document.body.innerText"`
- Click: `orca click --element @e12`
- Type: `orca type --input "text"` (types where the cursor is)
- Keys: `orca keypress --key Enter` (also Tab, Space, ArrowDown, Escape)
- Run JavaScript: `orca eval --expression "<js>"`
- MRI fields sit inside frames: focus the field with JavaScript first, then type.
- Drop-downs: set the value and send a change event with `orca eval`.
- Buttons that ignore clicks: focus them with JavaScript, then press Enter.
- Reports such as the Receipts List may open in a new tab: check `orca tab list --json`.
- If `orca` is not found, use `C:\Users\citys\AppData\Local\Programs\orca\resources\bin\orca.exe`.
