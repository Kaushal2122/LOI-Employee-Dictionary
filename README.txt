LOESCHE EMPLOYEE DIRECTORY — INSTALLABLE WEB APP

FILES
- index.html: complete app and embedded employee snapshot
- manifest.webmanifest: install metadata
- sw.js: offline cache
- icon.svg: app icon

FEATURES
- 193 employee records from the supplied HRMS HTML snapshot
- Search by name, department, phone, email, employee code, manager or HOD
- Filter by department and location
- Call, WhatsApp and email links where available
- Expand employee details
- Export directory as CSV
- Import a newer saved HRMS HTML file to refresh the directory
- PWA install and offline use after first visit

IMPORTANT
This is a static snapshot, not a live connection to HRMS. To update it, save the latest fully loaded HRMS Employee Directory page as HTML and use "Import updated HRMS HTML". Then export CSV if needed. Employee contact details are internal company information; keep the app private and share only with authorised colleagues.

GITHUB PAGES
1. Upload all files keeping them in the same folder.
2. In GitHub repository Settings > Pages, choose Deploy from a branch.
3. Select main branch and /(root), then Save.
4. Open the published URL using HTTPS.
5. On Android Chrome: menu (⋮) > Install app / Add to Home screen.

LOCAL TEST
Open index.html for basic browsing. For PWA install/offline support, serve through localhost or HTTPS (e.g. VS Code Live Server).
