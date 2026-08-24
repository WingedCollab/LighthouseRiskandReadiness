# Connecting the app to Google Sheets

This gives you a free backend with no server to manage — every assessment lands as a
row in a Google Sheet you own.

## 1. Create the Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank sheet.
2. Name it something like **Lighthouse Risk & Readiness Data**.
3. Leave it empty — the script creates its own tabs ("Orgs" and "Assessments") the
   first time it runs.

## 2. Add the script

1. In the Sheet, go to **Extensions > Apps Script**.
2. Delete any starter code in `Code.gs`, then paste in the full contents of
   `apps-script/Code.gs` from this project.
3. Click the disk icon (or Ctrl/Cmd+S) to save. Name the project anything you like,
   e.g. "Lighthouse Backend".

## 3. Deploy it as a Web App

1. In the Apps Script editor, click **Deploy > New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me (your account)
   - **Who has access:** Anyone
4. Click **Deploy**.
5. The first time, Google will ask you to authorize the script — click through the
   "unverified app" warning (it's unverified because it's yours, not published), and
   approve access to your Sheets.
6. Copy the **Web app URL** it gives you. It looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

## 4. Plug it into the app

1. Open `src/config.js` in this project.
2. Replace `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the URL you just copied.
3. Save.

That's it — `npm run dev` (or your deployed site) will now read and write to your
Sheet.

## Updating the script later

If you ever edit `Code.gs` again, you need to create a **new deployment version** for
the changes to go live:

**Deploy > Manage deployments > (pencil/edit icon) > New version > Deploy**

Editing the script and saving is *not* enough on its own — Apps Script Web Apps only
pick up changes when you push a new version this way.

## Giving out access codes

Organizations are registered by you, not by staff self-service. From the app's home
screen, click the small "Lighthouse admin" link at the bottom, enter your admin
password (see below), and fill in the org name, a staff access code, and a leadership
code — you choose both codes yourself. Staff use the access code to take the
assessment; whoever you give the leadership code to can view that org's combined
dashboard. If a staff member enters a code that isn't registered yet, the app tells
them to contact you rather than letting them set it up themselves.

You can also always open the "Orgs" tab in the Sheet directly to see every
organization and its codes.

### Setting your admin password

Open `Code.gs` in the Apps Script editor and find this line near the top:

```javascript
var ADMIN_PASSWORD = "changeme123";
```

Change `"changeme123"` to a real password of your choosing, save, then create a
**new deployment version** (Deploy > Manage deployments > pencil/edit icon > New
version > Deploy) — editing the script alone doesn't update the live Web App until
you do this.

## A note on privacy

"Who has access: Anyone" on the Web App deployment means anyone with the URL can hit
your script's API — but the *data* itself is still gated: reading a specific org's
assessments requires knowing that org's leadership code, which only your script ever
hands out. Treat the Web App URL itself as something you don't need to keep secret,
but do keep leadership codes to leadership.
