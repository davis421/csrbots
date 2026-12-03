# Building occupancy list (read-only)

How to list every unit in City Skyline's 17 current buildings, say whether it is occupied or vacant, and mark occupied units whose MRI lease has already expired.

This job only reads files. It changes nothing.

## ASK DAVIS FIRST

Stop and ask Davis before you do any of these:

- Editing the live Arrears & Lease Check Google Sheet (typing in any cell).
- Changing a lease, a rent or a charge, in MRI or anywhere else.
- Sending mail, texts or messages.

Also ask first before editing, renaming, moving or deleting anything in the `Arrears Check` folder or in `System - do not edit`, and before signing in anywhere. If a site asks for a password, stop.

You do not need MRI for this. Do not open it.

## What you need

Both files are in:

```
G:\Shared drives\City Skyline Drive\6. Portfolio Wide\Arrears Check\System - do not edit\
```

1. **`Live sheet edits.csv`**: the full unit list from the live Sheet, one row per unit (not just edited rows). Columns: Bldg, Unit, Tenant(s), then notes and steps, then **Imported build** and **Version** at the end.
2. **The newest `Arrears & Lease Check YYYY-MM-DD.xlsx`**: pick it by the date in the file name. Do not assume. You need its **All units** tab, columns Bldg, Unit, Tenant(s), Status, Building, MRI lease end, Lease on Drive ends. Status and the two lease dates are in collapsed (grouped) columns; expand them to see them.

The 17 current buildings: 88, 226, 233, 277, 468, 511, 512, 520, 524, 624, 630, 711, 864, 974SN, 1065, 1270, 3111. Leave out any other (former) building.

## Steps

### 1. Write down the date and versions

- Today's date is the **run date**. Use the real date you run this.
- Note the CSV's Version value (last column) and the workbook's file name. They go at the top of your list.

### 2. Read the CSV (occupied / vacant)

Read the CSV as plain text, or open it in Excel and close without saving. Skip the header row. For each row, look at Tenant(s) after trimming spaces:

- Exactly `VACANT` (any capitals), nothing else: **Vacant**.
- Blank: **Unclear**. Do not call it vacant.
- Anything else, including several names: **Occupied**.

### 3. Read All units (kind, building name, lease date)

Open the newest workbook **read-only** and do not save it.

- Match each CSV row to an All units row by **Bldg + Unit**. Treat `088` and `88` as the same; ignore extra spaces in the unit. Do not match by tenant name.
- **Kind**: Status RS, FM or RC = **Apartment**. Any other Status, including blank = **Other** (stores, basements, antennas, laundry and so on). Go by Status, not by how the unit code looks.
- **Building name**: use the Building column. Do not make up a street name.
- **MRI lease end**: read it as a real date. If it shows as a number (an Excel serial), convert it. Never guess a date.

If the workbook will not open, still make the occupied / vacant list from the CSV. Mark every Kind as unknown, say the workbook did not open, and say the expired-lease part could not be done.

### 4. Handle mismatches

- CSV tenant differs from All units tenant for the same unit: keep the CSV for occupied / vacant (it is the later export) and add a note on that line.
- CSV unit with no All units match: still list it, Kind = unknown. Count these.
- All units row with no CSV match: list it under **In the workbook only**. Do not guess occupied or vacant. Count these.

### 5. Mark expired MRI leases

Mark **MRI lease expired** only when all of these are true:

- the unit is Occupied, and
- MRI lease end is a date **before** the run date.

Not expired:

- A lease that ends **on** the run date.
- A blank MRI lease end (MRI has no end date, or a year 2100+ date that the report leaves blank).
- Any Vacant or Unclear unit, even if a date is on the row.

Write the MRI end date as M/D/YYYY. If **Lease on Drive ends** is the run date or later, add "signed lease on Drive through M/D/YYYY". That is only a note: the unit is still MRI lease expired. Do not use Lease on Drive ends, or a Lease step of "Lease ends on", to decide expiry.

### 6. Lay out the list

- First line: the CSV Version you read and the workbook file name.
- One section per building, in this order: 88, 226, 233, 277, 468, 511, 512, 520, 524, 624, 630, 711, 864, 974SN, 1065, 1270, 3111.
- In each building: **Apartments**, then **Other spaces**, then **Kind unknown** if any.
- Each line: unit, Occupied / Vacant / Unclear, the tenant, and "MRI lease expired M/D/YYYY" (plus the Drive note) when it applies.
- Sort units the way you walk the building: 1 before 2, 1A before 1B, 2 before 10.
- Under each building: apartments occupied, apartments vacant, other occupied, other vacant, and MRI-expired counts (apartments and other spaces separately).
- At the end: the same counts for all 17 buildings, plus the Unclear count and the "in the workbook only" count.

## Checks before you hand it over

- Units listed = CSV data rows + "in the workbook only" rows (labeled as such).
- Every CSV row whose tenant is exactly VACANT shows as Vacant, and no other row does.
- All 17 buildings appear, even one with no vacant units. No former building appears.
- Apartment vs Other follows Status only.
- Every occupied unit with an MRI lease end before the run date is marked expired with its date. No vacant, unclear or blank-date unit is marked. A lease ending on the run date is not marked.
- The expired total at the bottom equals the number of lines marked expired.
- Nothing in the Arrears Check folder changed.

## Where the result goes

Give the list to Davis directly. Do not save it in the Arrears Check folder, and **never commit it to this repo**: the repo is public and the list has tenant names. If you make a scratch copy while reading Excel, put it in your Temp folder and delete it when you finish.

## Good to know

- This list comes from the arrears roster, which is built from MRI's PM Building Report. It is not a fresh look through MRI.
- Other spaces stay in the list in their own group, so a basement or store is not dropped and is not counted as an apartment.
- An expired MRI lease does not mean the unit is empty. The person still counts as occupied. A newer signed lease on Drive is only a note; whether MRI gets fixed is Davis's call.
- Known roster quirks: a unit can appear twice in the CSV, some non-apartment rows (e.g. a "BLDG" unit) have a blank tenant, and some tenant names have a date stuck on the end. Report these; do not fix them.
