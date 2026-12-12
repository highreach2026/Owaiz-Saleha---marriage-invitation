# Turn on RSVP replies (about 10 minutes, on a computer)

Until you finish this, the form tells guests that online replies are not set up.

1. Go to sheets.google.com and create a blank sheet. Name it "Valima RSVP".
2. In that sheet, open **Extensions > Apps Script**.
3. Delete the code shown there, paste in everything from `rsvp-google-script.gs`, and press **Save**.
4. Press **Deploy > New deployment**. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Press **Deploy** and allow access. Google may warn that the app is unverified. It is your own script, so choose **Advanced** and continue.
6. Copy the **Web app URL** (it ends in `/exec`).
7. Open `config.js`, find `endpoint: ""` near the bottom, and paste the URL between the quotes. Save.
8. Upload the whole folder to your web host.
9. Send a test reply from your phone. A tab called **RSVP** should appear in your sheet with one row. Delete that row afterwards.

Replies are in the **RSVP** tab. A guest who taps "Update response" changes their own row.
"5+ Family" is written as "5+", so confirm those numbers with the family.

If you edit the script later, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.
