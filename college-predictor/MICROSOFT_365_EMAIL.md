# Sending portal emails as info@ through Microsoft 365

The portal can send its one-to-one emails (sign-up logins, welcome emails,
invoices, document checks, notes to the team) through the company's own
Microsoft 365 mailbox, using the Microsoft Graph API over HTTPS. HTTPS works on
Render's free tier, while SMTP does not.

List sends (announcements, exam alerts, the CSV school outreach) stay on Resend
while `RESEND_API_KEY` is set, because Microsoft can block a mailbox that sends
bulk mail. One list send stops at 50 people, and when Resend's daily limit is
reached it stops and says so.

**Microsoft's limits** (Exchange Online limits page, read 12 Dec 2026): 10,000
recipients a day and 30 messages a minute per mailbox. The portal keeps itself
under 28 a minute.

Until the settings in part 3 are added, nothing changes: the portal keeps
sending everything through Resend.

## 1. Microsoft admin: register the app (Microsoft Entra admin center)

1. Open entra.microsoft.com and sign in as an admin.
2. Go to **Identity > Applications > App registrations > New registration**.
3. Name it `EduAakashaa portal mail`. Choose **Accounts in this organizational
   directory only**. Leave Redirect URI empty. Press **Register**.
4. On the app's **Overview** page, copy the **Application (client) ID** and the
   **Directory (tenant) ID**.
5. Go to **Certificates & secrets > Client secrets > New client secret**. Give it a
   name and the longest expiry offered, then press **Add**. Copy the **Value**
   straight away, because it is shown only once. Note the expiry date: the portal
   stops sending through Microsoft on that day unless a new secret is added.
6. Do **not** add a Microsoft Graph `Mail.Send` application permission with admin
   consent here. That would let the app send as **any** mailbox in the company.
   Part 2 gives it permission for the one mailbox only.
7. Go to **Identity > Applications > Enterprise applications**, open
   `EduAakashaa portal mail` and copy its **Object ID**. This is a different ID
   from the one on the App registrations page.

## 2. Microsoft admin: allow the app to send from one mailbox only (Exchange Online PowerShell)

info@eduaakashaa.com is an extra address (alias) on a staff mailbox, so the
permission is given on that mailbox. Below, `<mailbox>` is that mailbox's own
sign-in address.

```powershell
Connect-ExchangeOnline

New-ServicePrincipal -AppId <Application (client) ID> -ObjectId <Enterprise app Object ID> -DisplayName "EduAakashaa portal mail"

New-ManagementScope -Name "EduAakashaa portal mail - info mailbox" -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<mailbox>'"

New-ManagementRoleAssignment -App <Application (client) ID> -Role "Application Mail.Send" -CustomResourceScope "EduAakashaa portal mail - info mailbox"

# Check: should say InScope True for this mailbox
Test-ServicePrincipalAuthorization -Identity <Application (client) ID> -Resource <mailbox>
```

### So that emails show info@ as the sender

```powershell
Set-OrganizationConfig -SendFromAliasEnabled $true
```

This lets a mailbox send from its extra addresses. **Not yet confirmed:** Microsoft's
pages don't say whether an app sending through Graph keeps the alias in the From
line. The first test email in part 4 settles it. If it arrives from the staff mailbox
instead of info@, the fix is to make info@ its own shared mailbox (it needs no
licence). Then set `MS_MAILBOX=info@eduaakashaa.com` and change the scope's filter
in part 2 to that address. This changes where mail to info@ lands, so decide it as
a team.

## 3. Portal settings (Render > the web service > Environment)

| Setting | Value |
|---|---|
| `MS_TENANT_ID` | Directory (tenant) ID from part 1 |
| `MS_CLIENT_ID` | Application (client) ID from part 1 |
| `MS_CLIENT_SECRET` | the client secret Value from part 1 |
| `MS_MAILBOX` | `<mailbox>` (the mailbox info@ belongs to) |
| `MS_SAVE_SENT` | optional: `1` keeps a copy in that mailbox's Sent Items. Off by default, because welcome emails carry a login password |

Keep `RESEND_API_KEY` as it is, so list sends stay on Resend.

Switches, if ever needed (no code change):
* `MAIL_TRANSPORT=resend` sends everything through Resend again.
* `MAIL_BULK_TRANSPORT=graph` would send lists through Microsoft 365 too. This is
  not advised.

## 4. Check it works

1. Open **Admin > Email test**. "Transport in use" should read `graph` and
   "List sends use" should read `resend`.
2. Send a test email to your own address. Check that it arrives and shows
   info@eduaakashaa.com as the sender.
3. If the test shows `Microsoft Graph 403 ... ErrorAccessDenied`, part 2 is missing
   or the scope names another mailbox. `Microsoft sign-in failed (401)` means the
   tenant ID, client ID or secret is wrong, or the secret has expired.
