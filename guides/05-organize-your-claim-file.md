# Set up your claim file

A claim can run for months or years. What wears people down isn't any single fight. It's losing track: which version is current, what got paid, where the photo from March went. A boring, consistent filing system is your best defense.

## Step 1: pick one home your AI can reach

Before anything else, choose **one** cloud storage service for your claim. Every photo, receipt, letter and spreadsheet goes there, and nowhere else. Not your camera roll, not your email, not three laptops.

Pick a service your AI can connect to, so it can read your files, sort them and keep your trackers up to date. Uploading things into a chat one at a time doesn't scale for a claim that runs months or years.

**Start with what you already use.** The best choice is the one you won't have to learn this month.

| Service | AI access | Notes |
| --- | --- | --- |
| **Dropbox** | ChatGPT and Claude can connect to it | Good if you already use it |
| **Google Drive** | ChatGPT, Claude and Gemini can connect to it | Free storage to start; Google Sheets works well for the trackers |
| **Microsoft OneDrive** | ChatGPT and Microsoft Copilot can connect to it | Good if you live in Word and Excel |
| **iCloud Drive** | Few AI assistants can read it directly | Fine for backing up phone photos, but you'll be uploading files to your AI by hand |
| **A private or open option** (Proton Drive, Nextcloud, or a folder on your own computer) | Most assistants can't connect; a model running on your own computer can read a local folder | The most private choice. Nothing goes to a big cloud company. Expect more hands-on work |

I used Google Drive, because every assistant I tried could read it. That's a report, not a rule. Claim Kit is plain files and works the same in any of these.

AI connections change often. Check your assistant's settings for "connectors," "apps" or "integrations."

Then:

1. **Connect the service to your AI** and give it access to your claim folder.
2. **Set your phone to back up photos** into the same service, or move them over weekly.
3. **Forward insurer emails** and save attachments into the folder.
4. **Turn on two-step sign-in.** This folder holds everything about your home and money.
5. **Share carefully.** Share only the folders a professional needs, such as Policy, Photos and Letters, not the whole thing.

## The rules

1. **One home for everything.** Each document lives in one place. If it belongs in two places, keep one copy and a shortcut or link in the other.
2. **One record of truth for each kind of information:** one money tracker, one deadline list, one contents inventory. Update them in place. Never start "v2" next to "v1."
3. **Documents beat summaries.** If your notes say $4,000 and the check says $3,600, the check is right.
4. **Never delete. Archive.** Old versions go into a "History" folder. The version you actually sent to the insurer is frozen. Don't edit it afterward. **The same goes for email:** keep every message from your insurer, mortgage company, contractors and vendors. Months later, your AI can search them to find what was paid and when, but only if they're still there.
5. **One inbox.** New files land in one "Inbox" folder. Once a week, file them. A paper in the Inbox still counts, filed or not.
6. **Label what you retire.** When a file is replaced, rename it "RETIRED [date], replaced by [file]" and move it to History.

Some AI connections can read your files but can't move or rename the ones you uploaded. When that happens, have your AI list where each file goes, and move them yourself.

Some can't edit files at all. Then your AI gives you the new START HERE text and the new tracker rows, and you paste them in. It's slower, and it still works.

## A folder structure that works

```
MY CLAIM/
  00 START HERE (the one status page, see below)
  Money tracker, deadline tracker, communications log, warning-signs log (kept here at the top)
  01 Policy (certified policy, endorsements, dec pages)
  02 Photos + video (house damage, by phase: before, damage, cleanup, repair, testing)
  03 Dwelling - Coverage A (estimates, scope, contractor bids, payments)
  04 Other structures - Coverage B
  05 Contents - Coverage C (inventory, inventory photos, receipts)
  06 ALE - Coverage D (lease, hotel, receipts, monthly submissions)
  07 Code upgrades + permits
  08 Testing + experts (lab reports, one folder per expert)
  09 Letters (everything sent and received, dated)
  10 Mortgage lender (if your lender holds the insurance checks)
  80 Inbox
  90 History
```

Keep **house damage photos** and **contents inventory photos** in separate folders. Mixing them is a classic mess.

Name files with the date first so they sort: `2025-03-14 Adjuster letter - scope.pdf`.

## START HERE: the one status page {#start-here}

One page at the top of the folder says where everything stands. Make it a Google Doc in Google Drive, or a Word or text file in Dropbox or OneDrive. You, your AI and anyone helping you read it first. It's the only place status gets written.

It holds:

- **Claim number and contacts.**
- **Open items.** Three lines each: where it stands, the next step, the date. Give each a name, not a number.
- **Where each coverage stands.** One line each: the house, other structures, contents, living costs.
- **Links to the trackers.**
- **A session log.** One line per work session: the date, what changed, and "Next time: ..." for anything left undone.

Two rules keep it useful:

- **No numbers copied from the trackers.** Link to the tracker. A number written in two places will be wrong in one of them.
- **Keep it to one page.** When the log gets long, move the old lines to History.

```
START HERE

Claim number, adjuster, phone, email

OPEN
Roof estimate: waiting on revised estimate. Follow up Friday. Mar 14.
Living costs: March sent. Check for payment. Mar 20.

COVERAGES
The house: estimate disputed, see money tracker
Contents: inventory at room 4 of 11
Living costs: paid through February

TRACKERS
Money tracker (link) · Deadlines (link) · Communications log (link) · Warning signs (link)

LOG
Mar 14: sent re-inspection letter. Next time: price kitchen rows.
```

## When to start a new chat {#new-chat}

Long chats go bad. After enough back-and-forth, an AI starts forgetting what you told it early on, mixing up details and slowing down. Starting fresh fixes it, and it costs you nothing, because START HERE carries the claim from one chat to the next. You don't need a separate handoff file.

Start a new chat:

- **For each new job.** The inventory, a letter to your adjuster and a policy question each get their own chat.
- **Each week,** for the weekly check-in.
- **When the AI slips:** it repeats itself, contradicts something it said earlier, forgets a detail you gave it, or gets slow.

Before you close a chat, say:

> Before we stop: update START HERE with where things stand and a "Next time" note. If you can't edit my files, give me the text to paste in.

Open the next one with:

> Use Claim Kit. Read the START HERE page in my claim folder, then [what you want to do today].

No claim folder yet? Ask the AI for the five-line status and the "Next time" note, save them in your phone's notes, and paste them in at the top of the next chat.

## The trackers

Spreadsheet templates are in [`checklists/`](../checklists/):

- **[Money map](../checklists/money-map.xlsx):** your bank and card transactions with claim money kept apart from normal life, plus a log of every check. [How it works](07-money-and-budget.md#the-money-map). The money tracker below is the simpler version
- **[Money tracker](../checklists/money-tracker.csv):** every cost and every payment, with its coverage and its stage (estimated, invoiced, submitted, approved, issued, received, deposited, cleared)
- **[Deadline tracker](../checklists/deadline-tracker.csv):** every deadline with its source
- **[Communications log](../checklists/communications-log.csv):** every call, email and letter: date, who, what, next step
- **[Warning-signs log](../checklists/warning-signs-log.csv):** each warning sign, with its date and the document that shows it

These cover the whole claim, so they sit at the top of the folder, next to START HERE. In Google Drive, open each one as a Google Sheet so you and your AI can edit it in place. In Dropbox or OneDrive, keep them as Excel files.

A tracker for one subject goes in that subject's folder: the [contents inventory](../checklists/contents-inventory.xlsx) in 05, the [ALE log](../checklists/ale-log.csv) in 06, [test results](../checklists/test-results-by-location.csv) and the [team interview log](../checklists/team-interview-log.csv) in 08. Copy each one in when you first need it.

## Let the AI do the sorting

> Here are 200 photos. Sort them into these folders: [list]. Name each file with the date it was taken, then the room, then a short description. Put anything you can't place in a "Check" list for me.

> Here are this month's receipts. Add each one to my money tracker with its coverage (A, B, C, D, or personal) and its stage. Flag anything you're unsure about.
