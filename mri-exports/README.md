# MRI exports

How to export three things from MRI in the browser: the PM Building Report, the Cash Deposit Detail, and lease attachments.

MRI: https://pmx7.cloud.mrisoftware.com/default.asp?WM=Y

## Before you start

- If MRI shows **Log On** or asks for a Client ID, MRI is signed out. **Stop and ask Davis to sign in.** Never type a password.
- These steps only read and download. Do not change leases, rents or charges.
- In Orca, drive the browser with the `orca` command (`orca goto`, `orca snapshot`, `orca click`, `orca eval`, `orca keypress`). Element refs change after each page load, so run `orca snapshot` again before clicking.
- MRI quirks: fields inside MRI's frames need focus before typing. Checkboxes that ignore clicks: focus them and press Space. Dropdowns: focus and use the arrow keys. Report pop-ups may open as a new tab or be blocked.

## 1. PM Building Report (arrears, all 17 buildings)

This report also arrives by itself: MRI emails it on the 16th and on the last day of each month, and a script saves it to the Drive folder `Arrears Check\MRI Building Reports`. Run it by hand only when a fresh copy is needed.

1. Click the **Reports** icon on the left bar, then **My Favorite Reports**, then **PM Building Report**.
2. Check the options. "Last Run Options" may be someone else's one-building run. Pick the Style **"2026 Master Building List"** (exactly the 17 buildings).
3. Make sure **PDF** is selected and **Show Additional Occupants** is turned **on** (that style turns it off).
4. Type today's date in the Date field and press Tab.
5. Click **Run and Close**.
6. Open the **Communication Center**. When the newest run says Complete, click **Open PDF** and save it.
7. Name it `YYYY-MM-DD PM Building Report - All buildings.pdf` and save it in `Arrears Check\MRI Building Reports`. Confirm it shows the date you typed and all 17 buildings.

## 2. Cash Deposit Detail (who paid, and how)

Report: **Cash Deposit Detail (MRI_RMCSHDTL)**. It lists every receipt for a month.

1. Open the report from Reports.
2. Type the period as `MM/YY` (for example `11/26`).
3. Tick **Export a copy on Run Report** (if a click does nothing, focus it and press Space).
4. Choose **Excel** with the **table** layout.
5. Click **Run Report**.
6. When the completion message appears, click **Open Tabled Excel**. The file lands in Downloads (it may have a `.tmp` ending; rename it to `.xlsx`).

Reading it:
- A transaction ID ending in `PP` came through ClickPay. Everything else was typed in by hand.
- A check number with `MO` is a money order. Short numbers are personal checks. Long numbers are bank bill-pay checks.
- `#PA-`, `#CF-`, `#HRA-` and `NYCHA` are agency payments, not the tenant's own.
- Rows with a GL account and no unit are not tenants. Negative amounts are reversals.

## 3. Lease attachments (scanned leases)

1. Go to **Manage Residents**. It only searches the **Default Property**, so set the property at the top first (88 is `088`).
2. Open the resident, then the **Attachments** tab ("Manual Uploads").
3. Leases are usually titled `{bldg}-{unit} YYYY-MM-DD`, the same as the Drive file names. Some titles have typos.
4. Click **View** to open the PDF and save it. If the pop-up is blocked, open the file link in the same tab instead.
5. Save it to the Drive as `1. Buildings\{bldg}\Leases\{bldg}-{unit} YYYY-MM-DD.pdf`. MRI is the source of truth for the lease end date.

Uploading a lease into MRI is a separate job. Ask Davis before attaching anything.

## ASK DAVIS FIRST

- Posting an MRI batch (never post one yourself).
- Sending a text or email, including emailing a report.
- Filing anything on a city website.
