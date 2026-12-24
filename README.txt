LOESCHE EMPLOYEE DIRECTORY - EXCEL LINKED VERSION

Upload these files into the SAME folder in your GitHub Pages repository:
1. index.html
2. Employee_Data.xlsx
3. sw.js

Keep your existing manifest.webmanifest in that folder.

HOW TO UPDATE EMPLOYEE DATA:
- Download the latest employee workbook from HRMS.
- Keep the sheet name as Employees (or the first sheet will be read).
- Keep column headers matching these fields:
  name, department, designation, location, mobile, telephone, email,
  employeeCode, reportingManager, hod
- Replace Employee_Data.xlsx in GitHub with the latest workbook and commit.
- Open/reload the directory. The page fetches the workbook from GitHub.
- If a phone/browser still shows old data, close the installed app fully and reopen it, then use Reload Excel data.

IMPORTANT:
- The Excel workbook and index.html must be in the same repository folder.
- This version uses the official SheetJS browser library from its CDN. It caches the library for offline use after the first successful online load.
- Keep employee contact data private and only in an access-controlled, authorised repository. GitHub Pages repositories are publicly accessible unless your hosting/access setup explicitly supports private access.
