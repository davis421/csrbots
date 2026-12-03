# One-building rent roll

How to make a rent roll for one City Skyline building in the office format, from MRI's PM Building Report. This is a guide only. It does not change MRI.

## ASK A CSR EMPLOYEE FIRST

Stop and ask a CSR employee before you do any of these:

- Editing the live Arrears & Lease Check Google Sheet.
- Changing a lease, a rent or a charge, in MRI or anywhere else. If a number looks wrong, report it. Do not fix it.
- Sending mail with the rent roll or about it.

Also: never type a password or sign in for someone. If MRI is signed out, stop and tell a CSR employee.

## The layout

One sheet, five columns:

| Unit | Status | Tenant | Lease Expiration | Actual Rent |
|---|---|---|---|---|

- **Unit**: as MRI shows it.
- **Status**: RS, FM or RC as MRI shows it.
- **Tenant**: the primary tenant only. Skip co-tenant (additional occupant) lines.
- **Lease Expiration**: date as `mm-dd-yy`.
- **Actual Rent**: dollars.
- Vacant units: Tenant is `VACANT`, with no date and no rent.
- Under the last unit: a **Total** row (`=SUM` of Actual Rent), and under it the yearly figure (that total times 12).

File name: `{bldg} RR MM-YY.xlsx`, for example `512 W 151 RR 11-26.xlsx`.

The easiest start is to copy the last rent roll for that building and overwrite the values, so the formatting stays the same.

## Build it from a fresh PM Building Report

Always use a PM Building Report run today. Do not reuse an old PDF or an old rent roll's numbers.

1. In MRI (already signed in): Reports icon on the left > **My Favorite Reports** > **PM Building Report**.
2. Check the options. "Last Run Options" may have been changed by someone else's run. For all buildings pick the style **2026 Master Building List** (exactly the 17 buildings). Make sure the output is **PDF** and that **Show Additional Occupants** is on.
3. Put today's date in the report date and click **Run and Close**.
4. When the Communication Center says Complete, open or download the PDF.
5. Find the building's page. For each unit, copy Unit, Status, primary Tenant, Lease Expiration and Actual Rent into the five columns.

## The total must match MRI

Add up Actual Rent. It must equal the **Total for Property** in the Actual column on that building's page of the PDF, to the cent.

If it does not match, find the row that is off before you save. Do not change a number to force it to match, and do not round. If the report itself looks wrong, tell a CSR employee.

If someone later changes a cell so it no longer matches the PDF, do not undo it on your own. Note which cells differ and ask a CSR employee.

## Where the scheduled MRI emails land

MRI also sends the PM Building Report (all 17 buildings, PDF) by scheduled email to the CSR work inbox, subject **Monthly Arrears Update**:

- On the 16th of each month at 7:00 AM.
- On the last day of each month at 6:00 PM.

A Google Apps Script (`MriInbox.gs`, hourly) saves each attachment to:

```
G:\Shared drives\City Skyline Drive\6. Portfolio Wide\Arrears Check\System - do not edit\MRI Building Reports\
```

named `YYYY-MM-DD HHMM PM Building Report (emailed).pdf`, and labels the email "Arrears Check saved".

These emailed PDFs are useful to compare against, but a rent roll should still come from a report run fresh on the day you make it. Also check the date printed on an emailed report: it is not yet known whether MRI moves the report date forward each month.

## Privacy

This repo is public. Do not commit a rent roll, a PM Building Report PDF, tenant names, rents or balances.
