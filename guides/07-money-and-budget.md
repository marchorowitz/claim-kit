# Money: budgeting through a claim

A disaster claim turns your household finances into a second job. Money arrives in pieces, from different places, for different purposes, sometimes years apart. Some of it isn't yours to spend freely: it belongs to the rebuild, or it's held by your mortgage lender. The goal here is simple: always know what you have, what it's for, and what's still owed to you.

## Go digital in the first week

"Save every receipt" is how people end up with a shoebox. Set things up so most spending records itself. *Two to three hours, once.*

1. **Put everything on one or two credit cards.** No cash if you can help it. Card statements become your record.
2. **Ask for emailed receipts** every time one is offered, and send them all to one email label or folder. Use an email account your AI can connect to, if yours can read email. Then it can pull the receipts out of that label itself, match them to your card transactions and file them. If it can't connect, forward the label's emails into your claim folder once a week.
3. **Photograph paper and cash receipts the same day** and drop the photo in your claim folder. These are the only receipts you have to chase.
4. **Get your bank and card transactions into a spreadsheet.** There are three ways, from most to least automatic:
   - **A bank-feed service** fills a Google Sheet or Excel file with your transactions every day. I use Tiller, a paid service built for exactly this.
   - **A budgeting app** such as Monarch, YNAB or Copilot Money pulls in your transactions and sorts them for you. Before you pick one, check that it lets you export to a spreadsheet. A claim needs columns no budgeting app has.
   - **Free:** download a CSV from each bank and card once a month, or have your AI read your statements.

   Claim Kit doesn't recommend one over another. Use what you'll keep up with.
5. **Put them in the money map.** The [money map](../checklists/money-map.xlsx) is a free workbook that gives every transaction three tags: a bucket, what it was, and a claim status. That one sheet is now your budget and your claim record. [How it works](#the-money-map).
6. **Reconcile once a week.** *About 20 minutes once it's set up.* Your AI tags the new rows and matches each one to its receipt. You answer its questions.

If you can afford a few hours of help, a bookkeeper or an organized friend doing the weekly tagging is money well spent.

## Know your "normal" first

Pull **12 months of bank and credit card statements from before the disaster.** That's your baseline: normal rent or mortgage, groceries, utilities, commute. You need it to:

- show what's **extra** for ALE (for example, takeout above your normal grocery spending, or a longer commute)
- set a realistic household budget while you're displaced
- spot fire-related costs you forgot to claim

> Here are my bank and card statements for the 12 months before [date]. Make a monthly baseline by category: housing, groceries, eating out, utilities, transportation, everything else.

## Keep separate buckets

Different money has different jobs. Track each one separately, even if it lands in one bank account:

| Bucket | Where it comes from | What it's for |
| --- | --- | --- |
| **Household** | Your income | Normal living costs, the same as before |
| **ALE** | Insurer (Coverage D) | The *extra* living costs. Submit receipts and get paid back |
| **Contents** | Insurer (Coverage C) | Replacing belongings. Keep receipts: depreciation may be paid back when you replace things |
| **Rebuild** | Insurer (Coverage A, B, code upgrades), often released in stages by your mortgage lender | Repairs and rebuilding only. Not household spending |
| **Loans** | For example, SBA disaster loans | Borrowed money. It has to be paid back, so it isn't a recovery |
| **Grants and aid** | FEMA, nonprofits, community funds | Read the terms; some can't duplicate insurance benefits |

## The money map

Once the claim is moving, money gets confusing fast. Rent you paid and were paid back for. A check with your mortgage company's name on it. A hotel bill you submitted in March and still haven't heard about. Groceries. The [money map](../checklists/money-map.xlsx) keeps all of it in one workbook, and keeps claim money apart from normal life.

It opens in Google Sheets or Excel. The tabs:

- **Transactions.** Every bank and card transaction, one row each, with three tags. *Bucket* says whether it's normal life or part of the claim (extra living costs, contents, rebuild and repairs, other disaster costs). *What it was* is a few words. *Claim status* says where it stands: to submit, submitted and waiting, paid back, or denied.
- **Checks.** Every check or payment from your insurer, your mortgage company, FEMA or a relief fund: the date, every name it's made out to, what it pays for, and where it is now. Only "cleared" is money you have. This tab is what stops you from counting the same money twice.
- **By month.** Adds itself up. Income, normal spending, each kind of disaster cost and the recovery money that came in, month by month.
- **Owed to you.** Adds itself up. What's still to submit, what's submitted and waiting, and what's been paid back.
- **Rules.** How your AI tags things. "Trader Joe's is groceries." "A deposit is never guessed at." Every time you correct it, it adds a rule, so it asks you less each week.

**Set it up once.** *About an hour.* Download the workbook into your claim folder and open it. Get your transactions into the Transactions tab (step 4 above). Delete the example rows. Then paste this:

> This is my Claim Kit money map. Read the Start here and Rules tabs first. Go through the Transactions tab and fill in Bucket, What it was and Claim status on every row. Don't guess: when you aren't sure, ask me, a few rows at a time, and add a line to the Rules tab for each answer. Never guess what a deposit was. When you're done, tell me how many rows you tagged and how many you asked about.

**Each week.** *About 20 minutes.*

> Here's my money map with this week's new transactions. (1) Tag the new rows using the Rules tab, and ask me about anything that doesn't match a rule. (2) Match each claim cost to a receipt in my receipts folder and list the ones with none. (3) Log any deposit from my insurer, my mortgage company, FEMA or a relief fund on the Checks tab, with every name on the check and what it pays for. (4) Tell me what's ready to submit, what's been waiting more than 30 days, and how normal spending compares with my baseline.

### If you use Tiller

Tiller already fills a Google Sheet or Excel workbook with your transactions every day, so you don't need to copy them anywhere. Put the money map's tags right in your Tiller sheet and let your AI work there.

1. **Add three columns to your Tiller Transactions sheet:** *Claim Bucket*, *Claim Note* and *Claim Status*. Put them to the right of Tiller's own columns. Tiller leaves columns you add alone.
2. **Copy the Checks and Rules tabs** from the [money map](../checklists/money-map.xlsx) into your Tiller sheet. In Google Sheets, open the money map, right-click each tab and choose "Copy to" your Tiller spreadsheet.
3. **Connect your AI to Tiller.** Tiller has its own connector for Claude, and its help pages explain how to connect ChatGPT and other AI tools ([Tiller's setup guide](https://help.tiller.com/en/articles/14999828-connecting-ai-tools-to-tiller-via-mcp)). With it, your AI can read your transactions and fill in your new columns. If your AI can't connect, it can still work from your Tiller sheet through Google Sheets or Excel, or from a download of the Transactions tab.
4. **Paste this once:**

> I use Tiller. My Transactions sheet has three columns for my insurance claim: Claim Bucket, Claim Note and Claim Status. Use these buckets: Income, Normal life, Extra living costs (ALE), Contents, Rebuild and repairs, Other disaster costs, Recovery money in, Transfer (ignore). Use these statuses: Not a claim cost, To submit, Submitted - waiting, Paid back, Denied or not covered. Read the Rules tab first. Go through my transactions since [date of the disaster] and fill in all three columns. Don't change any of Tiller's own columns. Don't guess: when you aren't sure, ask me, a few rows at a time, and give me a line to add to the Rules tab for each answer. Never guess what a deposit was.

5. **Each week,** use the weekly prompt above, starting with "I use Tiller. Here are this week's new transactions." Ask for the totals too: "Add up Claim Bucket by month, and tell me what's still to submit, what's been waiting more than 30 days, and what's been paid back."

A connector gives your AI access to every account you've linked to Tiller, not only the claim. Connect it only if you're comfortable with that.

A few things that keep it honest:

- **Paying your own credit card isn't spending.** Neither is moving money between your accounts. Those rows go in the "Transfer" bucket so they aren't counted twice.
- **Recovery money is never income.** An insurer check that pays you back for rent isn't a raise. The map keeps it out of your normal budget.
- **A release from your mortgage company isn't new money.** It's insurance money that was already paid and held. See [Your mortgage](money-help-and-relief.md#your-mortgage).
- **Keep "denied" costs in the map.** A tax professional or an attorney may be able to use them later.

If you'd rather start smaller, the [money tracker](../checklists/money-tracker.csv) is a single sheet for claim costs and payments only. Every row gets a stage: estimated, invoiced, submitted, approved, issued, received, deposited, cleared. See [Keep money stages separate](../playbook/tactic-money-stages.md).

## A monthly money check (about an hour)

Once a month, ask your AI:

> Here's my money map. (1) List what I've submitted to the insurer and haven't been paid for, oldest first. (2) Show this month's normal spending against my baseline, by category. (3) Flag costs in "Normal life" that look like they were caused by the disaster and that I may have forgotten to claim. (4) Check the Checks tab against my deposits and tell me about anything that doesn't match.

## Watch out for

- **Spending rebuild money on living costs.** It's easy to do when cash is tight, and painful later. See [Keep separate buckets](#keep-separate-buckets).
- **Counting money twice.** A check from your mortgage lender is usually a release of insurance money already paid, not new money. See [Your mortgage](money-help-and-relief.md#your-mortgage) and [Keep money stages separate](../playbook/tactic-money-stages.md).
- **Taxes.** Some disaster payments, casualty losses and relief programs have tax effects. Talk to a tax professional, and keep the paperwork. See [Income taxes](money-help-and-relief.md#income-taxes).
- **Debt creep.** Check whether a disaster loan or a payment deferral has strings attached before you take it. Read [SBA disaster loans](money-help-and-relief.md#sba-disaster-loans) before you sign one.
- **Email access is a lot of access.** If you connect your AI to your email, it can see more than receipts. Some people set up a separate address just for the claim and have receipts and insurer emails go there.
- **Bank feeds are private data.** A bank-feed service or budgeting app sees your transactions. Read its privacy terms, and share the sheet only with people who need it.

## Pace yourself

A claim is closer to a job than a chore. Expect it to take real hours every week, often spread across several days, for a long time. Mine has run close to 40 hours a week. The point of this kit is to make that number smaller for you.

- **Set claim hours and keep to them.** Decide which days or which hours, and stop when they're over. The claim will take every hour you offer it.
- **Take days off from it completely.** Time with your family, a meal, a walk, something that has nothing to do with the house.
- **Worn-out people settle for less.** The process is long enough that many people give up before it's finished. Rest isn't a break from the fight. It's how you last long enough to finish it.
- **Get support for yourself.** A therapist or counselor who knows grief and trauma is worth it, and many offer free or low-cost help after a disaster. Ask your health plan, your employer or 211. This is a marathon, not a sprint.
- **Talk to people who've been through it.** [Extreme Weather Survivors](https://www.extremeweathersurvivors.org/) is a nonprofit that runs free peer support and an online community for survivors of fires, floods, hurricanes and other disasters, in English and Spanish.
- **If it's getting too heavy,** call or text the **Disaster Distress Helpline at 1-800-985-5990,** free, any time. If you're thinking about harming yourself, or feel hopeless, call or text **988** (US), or your local emergency number.
- **Hand off what you can.** Your AI, a bookkeeper, a friend who's good with paperwork. See [When to get help](11-when-to-get-help.md).
