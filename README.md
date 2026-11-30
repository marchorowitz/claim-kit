# Claim Kit

**Your insurer has a claims team. Now you do too.**

Claim Kit is a free, open-source toolkit for people dealing with a home insurance claim after a fire, flood, storm or other disaster. It turns any AI assistant into a patient, organized claims helper. That helper can:

- sort your photos, receipts and emails into a claim file you can actually find things in
- explain your policy in plain English, including Coverage A, B, C and D, ALE, code upgrades and the fine print
- track every deadline and every dollar, from "estimate" to "money in the bank"
- draft clear, documented, polite letters to your adjuster
- tell you when it's time to bring in a public adjuster or an attorney

It also helps you **before** a disaster: check whether your current insurance actually fits your house, and shop for better coverage.

### If your house is still standing, this kit is for you too

Disaster help tends to focus on homes that burned down or flooded out. **Homes that survive with smoke, ash or toxic contamination are often harder claims.** The damage is invisible, insurers argue about how much is damaged, and families move back into homes that aren't safe. Claim Kit gives these homes their own guide: [Smoke, ash and toxins in a standing home](guides/07-smoke-damage.md).

**If you live in the wildland-urban interface (WUI) and a fire burned nearby, test your home, even if it looks fine.** After the 2025 Eaton Fire, researchers and residents found lead and other toxic metals in homes miles downwind, including homes that had already been professionally cleaned. See [the research](research/).

Claim Kit was built from inside a real claim. Its author has spent nearly two years on a smoke-damage claim after the January 2025 Eaton Fire in Altadena, California, and used AI to keep it organized. This kit is that workflow with the personal details taken out.

---

## Bring your own AI

Claim Kit isn't an app and doesn't lock you into one company. It's a set of plain-text instructions, guides, letter templates and checklists that work with whatever AI assistant you already use:

- **Claude** (recommended; this kit is built and tested on it)
- ChatGPT
- Gemini
- an open model running on your own computer (for example through Ollama or LM Studio), if you want your documents to stay on your machine

If any AI company disappears tomorrow, the kit still works.

## Start in 5 minutes

1. **Open your AI assistant.** If it supports projects or custom instructions (Claude Projects, ChatGPT custom GPTs or Projects, Gemini Gems), create one called "My claim."
2. **Paste in [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md)** as the project's instructions. If your assistant has no instructions box, paste it as your first message.
3. **Upload your policy.** Ask your insurer for a **certified copy of your full policy**, including the declarations page and every endorsement ([letter template](templates/letters/01-request-certified-policy.md)).
4. **Say what happened.** "Our house was damaged by smoke in the X fire on [date]. Here's my policy. Where do I start?"
5. **Follow the guides** below. Each one ends with prompts you can copy and paste.

## What's inside

| Folder | What it's for |
| --- | --- |
| [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md) | The core instructions that turn any AI into your claims helper |
| [`guides/`](guides/) | Plain-English guides, in the order you'll need them |
| [`templates/letters/`](templates/letters/) | Fill-in-the-blank letters for common situations |
| [`checklists/`](checklists/) | Shot lists, document lists and spreadsheet templates (CSV opens in Excel, Google Sheets or Numbers) |
| [`prompts/`](prompts/) | Ready-to-paste prompts for specific jobs |
| [`playbook/`](playbook/) | What actually worked, contributed by survivors and advocates |

### Guides

**After a disaster**

1. [The first 72 hours](guides/01-first-72-hours.md)
2. [Understand your policy: Coverage A, B, C, D, ALE and code upgrades](guides/02-understand-your-policy.md)
3. [Set up your claim file](guides/03-organize-your-claim-file.md)
4. [The contents inventory](guides/04-contents-inventory.md)
5. [ALE: getting your living costs paid](guides/05-ale.md)
6. [Working with your adjuster](guides/06-working-with-your-adjuster.md)
7. [Smoke, ash and toxins in a standing home](guides/07-smoke-damage.md)
8. [When to get help, and from whom](guides/08-when-to-get-help.md)

**Before a disaster**

9. [Insurance checkup: is your coverage good enough?](guides/09-insurance-checkup.md)
10. [Shopping for home insurance](guides/10-shopping-for-insurance.md)

**State notes**

- [California](guides/state-notes/california.md)

## What Claim Kit is not

Claim Kit is a self-help and education tool. It is **not** a lawyer, a licensed public adjuster, a contractor or an industrial hygienist, and neither is your AI. It helps you get organized, understand what you're reading, and know when to call a professional. Laws and policies vary by state and by policy. Always check against your own policy and get professional advice on legal decisions. See [DISCLAIMER.md](DISCLAIMER.md).

## Privacy

Your claim file is full of private information. Before uploading documents to any AI service, check its privacy settings and whether it uses your data for training. If that matters to you, use an AI that runs on your own computer. **Never** put your own policy numbers, addresses or account details into the shared playbook.

## Contribute

Got a letter that moved your adjuster? A checklist that saved you a week? Add it to the playbook so the next family has it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Text and templates: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Use them, change them and share them, just keep them open.
