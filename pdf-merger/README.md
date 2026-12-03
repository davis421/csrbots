# PDF Merger (Tenant PDF Merger and RS Renewal Forms)

A small web page the office uses for tenant paperwork. The tool itself lives in its own project (`pdfmerger`). This folder only explains how to use it.

## What it does

**Tenant PDF Merger** combines a tenant application into one PDF, grouped by tenant in a standard order:
ID photo, application report, screening report, bank statement, pay stub, other.

**RS Renewal Forms** (`renew.html`, linked at the top of the merger page) makes next term's DHCR renewal lease form (RTP-8), lease rider (RA-LR1) and preferential rent rider for a rent-stabilized apartment, from the current term's three files.

Everything runs inside the browser. Documents are never uploaded, saved or sent anywhere.

## Running it on the office PC

1. Open https://pdf.cityskyline.nyc in Chrome or Edge.
2. If the site is down, open the built page instead: `docs/index.html` from a copy of the `pdfmerger` project (double-click it). It is one self-contained file and works offline.
3. No install, sign-in or password is needed.

### Merging an application

1. Drag the files onto the page. It groups them by tenant and puts them in order.
2. Assign each ID photo to a tenant. Drag the handles to move files or whole tenants.
3. Click **Preview pages** to see every page in final order. Drag, rotate or remove pages.
4. Type the file name and click **Download PDF**.

### Making renewal forms

1. Open the RS Renewal Forms link at the top of the page.
2. Drop the current term's RTP-8, DHCR rider and PREF rider (PDF or Word).
3. Check every item the page lists. Fix anything wrong, then click **Approve**. Changing an item unapproves it.
4. When every item is approved, click **Download 3 files**.
5. If the page says the RGB rate is unknown or that the files disagree, stop and ask a CSR employee.

These forms are drafts for review. They do not change anything in MRI. Rents and leases in MRI are only changed by a CSR employee.

## Updating the tool

Changes are made in the `pdfmerger` project, not here: edit `src/app.html` or `src/renew.html`, run `build.ps1` to rebuild `docs/`, then commit. The new RGB order is added each June.
Test only with made-up PDFs, never real tenant documents.

## ASK A CSR EMPLOYEE FIRST

- Sending a merged PDF or renewal forms to anyone by email or text.
- Filing anything on a city website (DHCR or other).
- Posting an MRI batch.
