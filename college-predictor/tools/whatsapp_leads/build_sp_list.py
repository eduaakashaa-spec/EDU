"""Build the import workbook for the SharePoint list "New customers" (Facebook campaign leads with a Send on WhatsApp button).

Reads tracker.xlsx (kept by build_welcome.py) and writes, in the same shared OneDrive folder "facebook campaign/WhatsApp leads":
    new-customers-list.xlsx   one Excel table ("NewCustomers") with a row per lead. Columns use names without spaces so the
                              SharePoint internal names stay predictable for the button formatting in sharepoint/*.json:
        Title (name), LeadDate, Country, Phone, Form, Response, ResponseDate, Notes, Action (left empty: the button column),
        WelcomeLink, GroupLink (the pre-filled WhatsApp messages; hidden in the list view), LeadKey (tracker key).

First time: in SharePoint, New → List → From Excel → pick this file (see sharepoint/SETUP.md).
Later days: open the file, copy the new rows (find them by LeadKey) and paste them into the list in "Edit in grid view".

Nothing is sent from here. Run from college-predictor/:  python tools/whatsapp_leads/build_sp_list.py
"""
import os
import sys
from datetime import datetime

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_welcome import GROUP_MESSAGE, MESSAGE, SHARED, fill, load_tracker, wa_link  # noqa: E402

OUTFILE = os.path.join(SHARED, 'new-customers-list.xlsx')
COLS = ['Title', 'LeadDate', 'Country', 'Phone', 'Form', 'Response', 'ResponseDate', 'Notes', 'Action', 'WelcomeLink', 'GroupLink', 'LeadKey']
WIDTHS = [26, 18, 14, 16, 12, 26, 14, 40, 10, 30, 30, 28]


def as_date(s):
    s = (s or '').strip()
    for f in ('%Y-%m-%d', '%Y-%m-%d %H:%M:%S', '%m/%d/%Y %I:%M%p', '%m/%d/%Y'):
        try:
            return datetime.strptime(s, f)
        except ValueError:
            pass
    return s or None


def main():
    rows = load_tracker()
    if not rows:
        sys.exit('tracker.xlsx not found or empty in ' + SHARED)
    wb = Workbook()
    ws = wb.active
    ws.title = 'New customers'
    ws.append(COLS)
    for r in rows:
        num = (r.get('Phone') or '').lstrip('+')
        ok = (r.get('Phone') or '').startswith('+') and num.isdigit()
        ws.append([
            r.get('Name') or '(no name)', as_date(r.get('Lead date')), r.get('Country') or '', r.get('Phone') or '', r.get('Form') or '',
            r.get('Response') or 'Welcome prepared', as_date(r.get('Response date')), r.get('Notes') or '', '',
            wa_link(num, fill(MESSAGE, r.get('Name'))) if ok else '',
            wa_link(num, fill(GROUP_MESSAGE, r.get('Name'))) if ok else '',
            r.get('Key') or '',
        ])
    for i, w in enumerate(WIDTHS, 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF')
        c.fill = PatternFill('solid', fgColor='1F3A5F')
    for row in ws.iter_rows(min_row=2):
        for c in (row[1], row[6]):
            if isinstance(c.value, datetime):
                c.number_format = 'yyyy-mm-dd hh:mm'
    t = Table(displayName='NewCustomers', ref='A1:%s%d' % (get_column_letter(len(COLS)), ws.max_row))
    t.tableStyleInfo = TableStyleInfo(name='TableStyleMedium2', showRowStripes=True)
    ws.add_table(t)
    try:
        wb.save(OUTFILE)
    except PermissionError:
        sys.exit('new-customers-list.xlsx is open in Excel: close it and run again.')
    print('%d rows -> %s' % (len(rows), OUTFILE))


if __name__ == '__main__':
    main()
