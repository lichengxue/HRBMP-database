# Live Supabase GUI

The main GUI reads the full `fjs-archive` catalog from Supabase. It does not
substitute example records when Supabase is empty or unavailable. New uploads
appear on page load or when **Refresh availability** is clicked, without a Git push.

## Enable The Live Catalog

Apply this migration in the linked project using the Supabase SQL Editor or CLI:

```text
supabase/migrations/20261009120000_create_live_archive_availability.sql
```

```powershell
supabase db push --dry-run
supabase db push
```

The migration publishes availability metadata for all records and files in the
FJS archive, including private records. The public response contains sample ID,
program, date, coordinates, region, species, original filename, data type,
upload status, and variable/life-stage coverage. It excludes storage paths,
download URLs, source measurements, abundance values, and applicant details.
Review that metadata scope before publishing it.

Source-table RLS and Storage access rules are unchanged. A private internal
view reads the inventory, and a narrowly defined public function returns only
the availability fields. A separate resolver returns source data only to the
backend `service_role`, after the delivery function verifies an admin.

The catalog includes:

- One abundance/count item per sample and taxon.
- One item per cataloged image/PDF, with **Awaiting upload** if its object is missing.
- Uploaded files without an `fjs_assets` row, with **Uploaded; metadata pending**.
- Environmental availability for samples with recorded measurements.

Files under `request-packages/` are excluded because they contain individual
request deliveries. A file keeps the same request identifier when its missing
metadata is imported later. Species/date/region filters become available as
the metadata are linked; unlinked files still appear in the full archive.

## Configure GitHub Pages

Deploy the browser configuration endpoint once:

```powershell
supabase functions deploy public-archive-config --no-verify-jwt --project-ref vnqulddrlhkftcqpekpl
```

It returns only a publishable/anon browser key from Supabase's managed
environment. It never reads or returns secret/service-role keys. The GUI can
then connect automatically without visitors entering settings or a key being
committed to Git.

Alternatively, in GitHub **Settings > Secrets and variables > Actions > Variables**,
set this optional repository variable to override automatic configuration:

```text
HRBMP_SUPABASE_PUBLISHABLE_KEY
```

Use the project **publishable** key from Supabase's API Keys settings. Never use
a secret/service-role key. Optionally set `HRBMP_SUPABASE_URL` when using a
different project; the default is the repository's existing FJS project.

The Pages workflow generates `gui/config.js` inside the deployment artifact.
When no key is configured there, the browser uses `public-archive-config`.

## Local Preview

Generate the local configuration, then:

```powershell
node scripts/build_gui_config.js
python -m http.server 8011 --bind 127.0.0.1 --directory gui
```

Open `http://127.0.0.1:8011/#biological-database`. The generated configuration is
ignored by Git. It uses the public configuration endpoint by default. For an
override, set `HRBMP_SUPABASE_PUBLISHABLE_KEY` in the terminal environment before
generating the file, or save a publishable key in **User Login** for that browser.

## Requests And Delivery

### Removing requests

After signing in as an authorized request-review admin, each request has a
**Delete** button. Confirming removes that request from the database and the
review list; it stays removed after refresh. Cancellation and failed deletion
keep the row. Requests currently being packaged or emailed cannot be deleted.
This removes only request history, not scientific data, archive files, or users.

The permission is defined by
`supabase/migrations/20261123210000_allow_admin_request_deletion.sql`.
Row-level security permits deletion only for accounts approved by
`is_hrbmp_request_admin()`; anonymous and ordinary signed-in users cannot delete.
The rolled-back integration checks are in
`supabase/tests/admin_request_deletion.sql`.


The **Biological Database** filters count records, images, supporting documents,
and other uploads by species, recorded life-stage coverage, program, location,
date, type, and availability. **Environmental Database** filters actual samples
by recorded variable, program, location, and date. Its table lists available
variables, not mean values or fabricated measurements. Both database pages keep
their interactive maps visible above the availability tables, with GIS layer
controls and **Streets** selected by default, using OpenStreetMap tiles with
linked attribution. **Light Gray Canvas** uses Esri's
`Canvas/World_Light_Gray_Base` tile service, through zoom 16. **Imagery** uses
Esri World Imagery; Topographic remains available. These are distinct sources,
with attribution on each map. Browser caching and viewport-only loading are preserved;
the public tile service is best-effort, not guaranteed hosting. Follow the
[OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/).
Map layers use the same real catalog
filters as the tables; no map interaction grants access to private measurements.
There are no USGS, EPA, or NOAA database options: those sources are not connected.
Startup does not fetch example summary/GeoJSON data or generate substitute values.

Both pages allow individual selection or selection of all matching available
items, including matches on other result pages. Changing a filter resets the
selection to the new matching available items. **Request Selected Data** opens
the corresponding request form with the selection preserved. The forms
submit these exact selections to `hrbmp_data_requests`. Requests
include policy consent and a complete list of catalog IDs, rather than a
truncated preview or user-supplied Storage paths. The redundant archive/demo
page is removed; old `#data-archive` and `#demo` links redirect to Biological Database.

**Specimen Image Catalog** has a visible map and the same availability
selection workflow. Species, life stage, image type, program, region, sample, year, and upload
status filters apply to both the map and table. Sample and clustered markers show
available image-file counts; regional totals also count files, not biological
observations. Missing uploads are shown separately and cannot be requested.
Images without linked coordinates remain in the table; **Samples with Coordinates**
counts sample locations shown on the map. No location is invented. Map popups can filter the table to a
sample. **Request Selected Images** carries the exact selected image IDs into the
existing biological request form. Image previews and downloads are not made public.

The biological and image availability lists have data-type tabs with real available
and awaiting-upload counts. Tabs stay synchronized with the existing type filter.
The **All Types** view groups records/files by type before pagination instead of
interleaving counts, images, and documents. Count entries are labeled as
sample-species records rather than suggesting that every row is a separate copy
of the source CSV. Documents without a species assignment are labeled sample-level
files when linked to a sample. The status line reports available and selected totals
separately: zero selected does not mean zero data available. Exact catalog IDs and
private approval requirements are unchanged.

FJS fish images use the dictionary's life-stage names for filtering on both the
Biological Database and Specimen Image Catalog pages. The browser maps the
stored photo code, or a recognized filename when that code is missing, as
documented in [the filename convention](fjs_photo_filename_conventions.md#life-stage-codes).
This also applies to previously cached catalog records; it requires no database
backfill. Count-record stage coverage remains as supplied by the database.
The Biological Database's **Available Fish Images** total counts available photo
files matching the current filters. Multiple views of one specimen count as
multiple images, not multiple fish or biological observations.

## Review refinements (December 1, 2026)

All three availability pages call the individual monitoring surveys **Survey**.
Region selectors retain their original filter values and display the region
number, full name, and abbreviation. River Distance Start/End selectors show
the recorded river mile and its kilometer equivalent (`1 mi = 1.609344 km`);
filtering retains the original mile values without rounding. Records without
river miles remain visible until a distance bound is selected. Date controls
use Start/End and Any Year/Month/Day. Environmental variable labels include units
where supplied by the variable dictionary; salinity is not offered without data.
Fish common names use initial capitals. `Young-of-year` is the display label
for FJS code `04` and equivalent older cached labels.

The river-region strip uses a sequential blue palette with explicit counts and
a numeric legend. Shading remains ordered in grayscale; numeric text contrast
is checked at 4.5:1 or greater. Regional map totals count sample–taxon records
for biology, samples for environmental coverage, and available image files for
the specimen catalog. They do not represent numbers of individual fish.

The former centerline overlay was a polyline through hand-authored points,
not an authoritative hydrographic dataset, and has been removed. Those points
remain only for approximate region-divider/label placement and regional-marker
fallbacks. Region lines are labeled as approximate references and use darker,
thicker dashes. Sample markers use catalog coordinates.

Esri documents the [Light Gray Canvas raster service and its December 2029
retirement](https://www.esri.com/arcgis-blog/products/arcgis-living-atlas/announcements/sunsetting-legacy-basemaps).
The current tile service is used directly; it must be replaced with the
supported vector basemap before retirement.

Request forms identify the required name, email, and policy-consent fields,
and use 16px input text. A fresh catalog cache can be restored without resolving
the public browser key. Submission now retrieves a missing publishable key from
`public-archive-config` before posting; failed or privileged-key responses stop
the request. Tests mock both this configuration lookup and the insert, so no
real request or email is generated by verification.

## Demonstration readiness checks

On December 1, 2026, browser checks submitted signed-out biological, environmental,
and image requests to the live intake API. A fourth request exercised the fresh
metadata-cache path with no browser key loaded. Each returned HTTP 201; a separate
verification confirmed the exact selected catalog IDs, consent, and `submitted`
status. Only clearly labeled test records were read and removed afterward.
An additional request with all 11,688 matching biological items (about 546 KB)
returned HTTP 201 and retained every selected ID, confirming the default large
request path is not truncated. Its test record was also removed.
No approval or email-delivery function was invoked. This verifies public intake;
it does not verify a delivered email or the recipient's download experience.

The local site audit covered all 52 page routes at desktop and mobile sizes,
local asset/link integrity, and image decoding. Readiness refinements add one
semantic page heading where missing, label homepage counts by what is actually
counted, replace empty teacher-resource placeholders with available resources,
and clarify that data requests do not require a login.
The final audit passed all 104 desktop/mobile route checks, decoded all 124 local
images, and found no missing local assets, broken internal links, unlabeled form
controls, horizontal overflow, or JavaScript errors. Portal search now prioritizes
a section name such as Fish Tales over one of its child profiles. Page navigation
returns to the heading instead of carrying a previous page's scroll position.

External checks found no 404/410 responses among 112 linked resources. Ninety-three
responded successfully to automated requests; NOAA also opened in a browser, and
all ten YouTube videos returned available public metadata. NYSDEC, Hudson River
Park, and several publisher pages blocked automated access; those external pages
could not be fully verified in this environment. Their official links are retained.

The Issue Report form prepares an email draft and a downloadable text copy.
It does not claim that a report has already been submitted. Visitors review and
send the draft in their own email app; it does not send messages automatically.
Subject and message are required; name and email are optional.

The public GitHub Pages build must be deployed separately to receive local fixes.
The demonstration checks above were performed against the local build connected
to the live Supabase catalog and intake API.

Deploy the updated delivery function:

```powershell
supabase functions deploy deliver-approved-request --no-verify-jwt --project-ref vnqulddrlhkftcqpekpl
```

This function performs its own Supabase Auth/admin check. After an admin clicks
**Approve & Email**, it resolves the exact requested IDs, prepares count and
environmental CSVs, and emails signed file links and a manifest. Missing or
removed items produce a review error instead of silently sending a partial
package. Large requests are resolved in batches without the old 5,000-row cap.

The existing admin allowlist, Auth users, and email provider secrets are still
required. See `hrbmp_request_delivery_automation.md` for their configuration.
The GUI does not issue downloads before approval.

## Admin Privacy

**Admin Request Review** is hidden by default. After sign-in, the GUI calls
`is_hrbmp_request_admin` before reading or showing the request queue. Membership
comes from enabled rows in `hrbmp_request_admins`, not a client-side email check.
Signing out, changing sessions, or failing an access check hides the panel and
clears its request records and report. An old in-flight response cannot reopen it.

Supabase request-table RLS also enforces admin membership, so unhiding HTML does
not grant access. The delivery function verifies the signed-in user and the same
allowlist, and rejects delivery if that check is unavailable instead of falling
back to environment email settings. Keep all three existing enabled admins unless
the project owner explicitly changes that membership. Project owners and holders
of privileged Supabase credentials still have backend access; this is not a
restriction on Supabase infrastructure administrators.

## Verify

```powershell
node --test tests/archive.test.js
```

Use Node 22.13+ or Node 24 for these tests. They exercise large catalogs,
invalid/error responses, privileged-key rejection, exact delivery selection,
the unauthenticated delivery boundary, environmental manifests, and fail-closed
admin visibility/session handling.

For a live check, refresh **Biological Database**, confirm the year/species/sample
filters contain the latest import, submit one request, and check that it
appears in **User Login > Admin Request Review**. Approve a controlled test
request and verify the emailed links before inviting external users.
