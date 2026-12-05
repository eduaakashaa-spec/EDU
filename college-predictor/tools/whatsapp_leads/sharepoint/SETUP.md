# SharePoint list "New customers": setup (about 10 minutes, once)

The Microsoft 365 connector used by the agents can read and upload files but cannot create SharePoint lists, so the list is
created once by hand from a prepared workbook. Nothing in the list sends a message by itself: the button opens WhatsApp with the
message ready, and a team member presses Send.

## 1. Create the list from the workbook
1. Run `python tools/whatsapp_leads/build_sp_list.py` from `college-predictor/` (it reads tracker.xlsx). It writes
   `new-customers-list.xlsx` in OneDrive → facebook campaign → WhatsApp leads.
2. Open https://eduaakashaa-my.sharepoint.com (or the team site where the list should live) → **New → List → From Excel** →
   choose `new-customers-list.xlsx` (table "NewCustomers").
3. Set the column types when asked:

| Column | Type |
|---|---|
| Title | Single line of text (the lead's name) |
| LeadDate | Date and time |
| Country, Phone, Form | Single line of text |
| Response | **Choice** |
| ResponseDate | Date and time |
| Notes | Multiple lines of text |
| Action | Single line of text (stays empty; it shows the buttons) |
| WelcomeLink, GroupLink | **Multiple lines of text** (the links are about 1,100 characters, too long for a Hyperlink column) |
| LeadKey | Single line of text |

4. Name the list **New customers** and create it. Keep the column names as they are: the button formatting refers to them.

## 2. Response choices
List settings → Response → set the choices (one per line) and the default **Welcome prepared**:

    Welcome prepared
    Welcome sent - no reply
    Replied - interested
    Replied - not interested
    Group link sent
    Wrong number
    Do not contact

## 3. Add the Send button
1. In the list, open the **Action** column header → Column settings → **Format this column** → Advanced mode.
2. Paste the contents of `action-column.json` → Save.
3. Do the same for **Response** with `response-column.json` (coloured status pills).

What the Action column shows on each row:
- **Send welcome** (green) while Response is "Welcome prepared": opens WhatsApp with the welcome message for that lead.
- **Send group link** (dark green) when Response is "Replied - not interested": opens the EduAakashaA group link message.
- **Mark sent**: after pressing Send in WhatsApp, click it; it sets Response to "Welcome sent - no reply" or "Group link sent" and
  ResponseDate to now. The send buttons then disappear, so nobody sends the same message twice.
- Nothing for "Wrong number" or "Do not contact"; "Number needs fixing" when the phone number could not be checked.

## 4. Tidy the view
All items view → Edit current view: hide WelcomeLink, GroupLink and LeadKey; order Title, Action, Response, ResponseDate, Notes,
Country, LeadDate, Phone, Form; sort by LeadDate descending. Optional extra views: "To send" (filter Response = Welcome prepared or
Replied - not interested) and "Interested" (Response = Replied - interested).

## 5. Tracking replies
When a family replies, set **Response** (drop-down), **ResponseDate** and a short **Notes** line, in the list form or in
"Edit in grid view". Never delete rows: the list is the record of who was contacted.

**For now the list and tracker.xlsx are kept side by side.** The daily WhatsApp Lead Welcome agent reads only tracker.xlsx
(Admin → AI Agents → Lead tracker), so record every send and reply there too. Otherwise the agent does not prepare the group link
for a family that replied "not interested", and the follow-up list and the summary e-mail counts are wrong.

## 6. Adding new customers on later days
Run `build_sp_list.py` again (after the daily agent has updated tracker.xlsx), open `new-customers-list.xlsx`, copy the rows whose
LeadKey is not yet in the list, and paste them into the list in **Edit in grid view**. Only add new rows: the team's Response and
Notes in the list are newer than the copy in the workbook.

Personal data: the list holds names and phone numbers, so keep it private to the EduAakashaA team (do not share it outside the company).
