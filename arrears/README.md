# Arrears & Lease Check

How to find and read the Arrears & Lease Check workbook for City Skyline Realty's 17 buildings. This is a guide only. Nothing here changes the workbook, MRI or anyone's lease.

## ASK DAVIS FIRST

Stop and ask Davis before you do any of these:

- Editing the live Google Sheet (typing in any cell, changing a dropdown, adding or removing tabs).
- Changing a lease, a rent or a charge, in MRI or anywhere else.
- Sending mail, texts or messages to tenants, attorneys or staff.

Also: never type a password or sign in for someone. If Google or MRI is signed out, stop and tell Davis.

## Where the workbook lives

Everything is on the shared drive under:

```
G:\Shared drives\City Skyline Drive\6. Portfolio Wide\Arrears Check\
```

- The **Arrears Check** folder holds only the live Google Sheet, `Arrears & Lease Check (live)`. That Sheet is the one place people work.
- `Arrears Check\System - do not edit\` holds everything else: dated read-only snapshots named `Arrears & Lease Check YYYY-MM-DD.xlsx`, `Live sheet edits.csv`, the `MRI Building Reports` and `Attorney Case Reports` folders, and the system's own files. Do not edit, rename, move or delete anything in this folder.

The workbook is rebuilt by `Run-ArrearsCheck.ps1` on Davis's PC: hourly, and by hand with the desktop shortcut **Run Arrears Check now**.

## The tabs

Summary | Ana | Eric | Leases | Legal cases | All units

- **Ana** and **Eric**: tenants who are behind and not in court, split by building (see below).
- **Leases**: lease paperwork to fix (sign, scan, enter in MRI, fix MRI dates).
- **Legal cases**: cases from the attorney's report, plus anyone MRI shows as in court.
- **All units**: the roster (see below).

## All units is the roster

**All units** has one row per unit for all 17 buildings, vacant units included. Use it as the tenant roster for any portfolio-wide list (outreach, matching, occupancy) instead of a raw MRI export.

`Live sheet edits.csv` in `System - do not edit` is the same full unit list, exported from the live Sheet: one row per unit, not just the edited ones.

### What vacant means

A unit is **vacant** only when its Tenant(s) cell is exactly `VACANT` (ignore spaces and capitals). Any other name means occupied. A blank Tenant(s) cell is unclear: do not call it vacant. There is no separate occupancy column.

### What an expired MRI lease means

**MRI lease end** is the raw lease end date from MRI.

- **Expired** means that date is before today. A lease that ends today is not expired yet.
- A blank cell means MRI has no end date, or a far-future date (year 2100 or later). Blank is **not** expired.
- **Lease on Drive ends** (a signed lease file on the Drive) is a separate fact. It does not clear an expired MRI date. MRI still needs fixing, and that fix is Davis's call.
- Dates on All units may show as Excel serial numbers. Convert them to real dates. Never guess a date.

## Who manages which building

Buildings are split between Ana and Eric. Ethan co-manages the starred ones with them.

| Manager | Buildings |
|---|---|
| Ana | 233, 277, 468, 511, 512\*, 520\*, 624, 630, 974SN\*, 1270 |
| Eric | 88, 226, 524\*, 711, 864, 1065, 3111\* |

\* co-managed with Ethan.

1270 belongs to Ana (moved from Eric on 2026-11-18). The report script may still put 1270 rows on Eric's tab. If it does, treat them as Ana's and tell Davis.

## An open "Press Enter" window blocks the next run

`Run-ArrearsCheck.ps1` holds a lock so two runs never overlap. The lock is only let go when the PowerShell window closes. If a window from the desktop shortcut is left sitting at **Press Enter to close**, every later run (hourly or by hand) stops with "Another run is already making a report".

Fix: find that window, press Enter (or close it), then run again.

## Reading the live Sheet (read-only)

The `.gsheet` file on the G: drive is only a shortcut. Opening it as a file fails ("Invalid request code" / "Incorrect function"). Read it through a Google Drive export instead:

1. In Google Drive (a Drive connector or the Drive website, already signed in), search for a file named `Arrears & Lease Check (live)`.
2. Export or download it as **.xlsx**. This gives a read-only copy of every tab with formula values filled in. (A plain "read file" preview shows only about six rows per tab, which is not enough.)
3. Read the .xlsx copy. Do not upload it back.
4. Delete your downloaded copy when you are done.

Never type in the live Sheet to "check" something. That counts as editing: ASK DAVIS FIRST.

## Privacy

This repo is public. Do not commit tenant names, balances, phone numbers, emails or exported copies of the workbook or CSV.
