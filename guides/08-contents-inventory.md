# The contents inventory

For a total or near-total loss, insurers usually want a list of everything you owned: what it was, how old, what condition it was in, and what it costs to replace. For a whole house, that can be thousands of lines. It's the part that breaks people. AI makes it far less painful.

**Start from the workbook: [contents-inventory.xlsx](../checklists/contents-inventory.xlsx).** It opens in Excel or Google Sheets and has a cover page, an inventory with a photo beside every item, totals by room, and the depreciation math built in. It's laid out the way professional adjusters' reports are, so it reads as serious from page one.

## How to build it

1. **Fill in the cover page:** claim details, your local sales tax rate, and your Coverage C (contents) limit.
2. **Go room by room.** List the rooms first, then fill each one.
3. **Use memory joggers:** photos from your phone, social media and old listings; online order history (Amazon, Target, Home Depot); credit card statements; receipts; videos of birthdays and holidays.
4. **Don't forget the small stuff:** kitchen drawers, cleaning supplies, linens, the garage, tools, spices, kids' toys, holiday decorations. It adds up to a large share of the total.
5. **For each item:** description, brand or model, quantity, today's price for a comparable new item (keep the link), age, condition and category.
6. **Put a photo beside each item** wherever you have one: a pre-loss photo, a screenshot from a video, or the damaged item. In Google Sheets: click the Photo cell, then Insert › Image › Insert image in cell. In Excel: Insert › Pictures › Place in Cell. Or have your AI build the workbook with the photos placed for you.
7. **Ask whether you can use your own format.** Many insurers accept your own spreadsheet. Some states require them to.
8. **Ask about an advance or a "no-itemization" payment** for contents, especially after a declared disaster. Some states require insurers to offer one. See [state notes](state-notes/california.md).

## RCV, depreciation and ACV

Three numbers for every item:

| Term | What it means | How the workbook works it out |
| --- | --- | --- |
| **RCV** (replacement cost value) | What a comparable new item costs today, with tax | Qty × Unit price × (1 + Tax rate) |
| **Depreciation** | Value taken off for age and wear | RCV × the smaller of (Age × Age factor × Per-year rate) and the category's Max |
| **ACV** (actual cash value) | What it was worth used, on the day of the loss | RCV − Depreciation |

**Example:** a stand mixer that costs $449 new today, with 9.75% sales tax, is $492.78 RCV. At 6 years old in above-average condition, with small appliances depreciating 12% a year, the workbook takes 54% off: $266.10. ACV is $226.68.

- **The depreciation rates are negotiable.** Insurers use their own tables, and the rates in the workbook are only examples. Ask your insurer for the table it uses, type its rates into the Depreciation tab, and push back where an item clearly held its value.
- **Some things shouldn't be depreciated at all:** art, antiques, collectibles, vintage pieces, and often jewelry. Mark them "No depreciation."
- **Condition matters.** An item in above-average condition depreciates as if it were younger.
- **On a replacement cost policy, depreciation usually comes back.** The insurer pays ACV first and the depreciation once you replace the item. Keep every replacement receipt.

## Prompts to paste

> Here's a photo of my kitchen from before the fire. List every item you can see that should go on my contents inventory: a comparable new item with price and link, a likely age, condition, and a category from my workbook's Depreciation tab. Mark anything you're guessing at.

> Here's my Amazon order history export. Pull out everything that was in the house at the time of the loss and add it to my inventory, with the room it was most likely in.

> Here are my inventory rows and a folder of photos. Build my contents-inventory workbook with each photo placed in the Photo column beside its item. Keep all the formulas.

> Here's a typical list of what's in a [kitchen / garage / child's bedroom]. Ask me yes/no questions room by room so I don't forget things.

## Watch out for

- **Sublimits** on jewelry, watches, art, collectibles, firearms, cash and business property
- **Depreciation tables:** ask for the insurer's in writing, and check each category it uses
- **Contents limit:** once you're paid to the limit, stop adding items, unless you're also claiming them elsewhere, for example in a lawsuit against whoever caused the fire. In that case, ask your attorney.
