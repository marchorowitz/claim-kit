# Claim Kit

**Your insurer has a claims team. Now you do too.**

Claim Kit is a free, open-source toolkit for people dealing with a home insurance claim after a fire, flood, storm or other disaster. It turns any AI assistant into a patient, organized claims helper. That helper can:

- sort your photos, receipts and emails into a claim file you can actually find things in
- explain your policy in plain English, including Coverage A, B, C and D, ALE, code upgrades and the fine print
- keep track of deadlines and money, from "estimate" to "money in the bank"
- draft clear, documented, polite letters to your adjuster
- tell you when it's time to bring in a public adjuster or an attorney

It also helps you **before** a disaster: check whether your current insurance actually fits your house, and shop for better coverage.

### If your house is still standing, this kit is for you too

Disaster help tends to focus on homes that burned down or flooded out. **Homes that survive with smoke, ash, water, mold or toxic contamination are often harder claims.** The damage is invisible, insurers argue about how much is damaged, and families move back into homes that aren't safe. Claim Kit gives these homes their own guide: [Smoke, water, mold and toxins in a standing home](guides/10-smoke-water-and-mold.md).

**If you live in the wildland-urban interface (WUI) and a fire burned nearby, test your home, even if it looks fine.** After the 2025 Eaton Fire, researchers and residents found lead and other toxic metals in homes miles downwind, including homes that had already been professionally cleaned. See [the research](research/).

Claim Kit was built by an Eaton Fire survivor. Its author has spent nearly two years on his family's recovery after the January 2025 Eaton Fire in Altadena, California, and used AI to stay organized. This kit is that method with the personal details taken out.

---

## Bring your own AI

Claim Kit isn't an app and doesn't lock you into one company. It's a set of plain-text instructions, guides, letter templates and checklists that work with whatever AI assistant you already use:

- ChatGPT
- Claude
- Gemini
- an open model running on your own computer (for example through Ollama or LM Studio), if you want your documents to stay on your machine

If any AI company disappears tomorrow, the kit still works.

## Quick start

1. **Pick one home for your claim file,** a cloud folder your AI can read. [Set up your claim file](guides/05-organize-your-claim-file.md) has the table of services, the folders and the rules.
2. **Open your AI assistant.** If it supports projects or custom instructions (ChatGPT Projects or custom GPTs, Claude Projects, Gemini Gems), create one called "My claim."
3. **Paste in [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md)** as the project's instructions. If your assistant has no instructions box, paste it as your first message.
4. **Upload your policy.** Ask your insurer for a **certified copy of your full policy**, including the declarations page and every endorsement ([letter template](templates/letters/01-request-certified-policy.md)).
5. **Say what happened.** "Our house was damaged by smoke in the X fire on [date]. Here's my policy. Where do I start?"
6. **Follow the guides** below. Each one ends with prompts you can copy and paste.

## What's inside

| Folder | What it's for |
| --- | --- |
| [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md) | The core instructions that turn any AI into your claims helper |
| [`guides/`](guides/) | Plain-English guides, in the order you'll need them |
| [`templates/letters/`](templates/letters/) | Fill-in-the-blank letters for common situations |
| [`checklists/`](checklists/) | Shot lists, document lists and spreadsheet templates (CSV opens in Excel, Google Sheets or Numbers) |
| [`prompts/`](prompts/) | Ready-to-paste prompts for specific jobs |
| [`playbook/`](playbook/) | What actually worked, contributed by survivors and advocates |

### Where to start

- [It just happened](first-week.md): ten things for the first week
- [I'm in the middle of a claim](mid-claim.md): find your next step
- [The roadmap](roadmap.md): four phases, each step with a time estimate
- [Set up your AI](set-up-your-ai.md): Claude skill, ChatGPT, Gemini or a local model
- [Who do I need right now?](who-do-i-need.md): a two-minute questionnaire
- [All guides](guides/), including [Build your team](guides/build-your-team.md), [Money help and relief](guides/money-help-and-relief.md), [Warning signs](guides/warning-signs.md) and [your state's rules](guides/state-notes/)

## What Claim Kit is not

Claim Kit is a self-help and education tool. It is **not** a lawyer, a licensed public adjuster, a contractor or an industrial hygienist, and neither is your AI. It helps you get organized, understand what you're reading, and know when to call a professional. Laws and policies vary by state and by policy. Always check against your own policy and get professional advice on legal decisions. See [DISCLAIMER.md](DISCLAIMER.md).

## Your language, and easy to read

Your AI can work with you in Spanish, Chinese, Korean, Armenian, Tagalog, Vietnamese and many other languages, and the site can be translated in your browser: see [Read Claim Kit in your language](read-in-your-language.md). Every page on the site has larger text, a high-contrast mode and a Listen button that reads the page aloud.

## Privacy

To do this work, your AI will see private things: your policy, photos of your home, receipts, bank statements, letters from your insurer. That's the point. It can't organize what it can't see. So treat your AI account like your bank account:

- **Lock it down.** A strong password you don't use anywhere else, plus two-step sign-in or a passkey.
- **Turn off training.** In your AI's privacy or data settings, turn off the option that lets it use your chats to train its models.
- **Keep it in one place.** Put your claim in one project or folder, and only share it with people you'd hand the paper file to.
- **Leave out what it doesn't need.** Full Social Security, card and bank account numbers almost never help. Black them out, or keep the last four digits.
- **Want more control?** An AI that runs on your own computer keeps everything off the internet. It takes more setup.

One exception: the shared playbook is public. When you add what worked for you, leave out your name, address, policy numbers and account details.

## Contribute

Got a letter that moved your adjuster? A checklist that saved you a week? Add it to the playbook so the next family has it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Development & Acknowledgments

Claim Kit was conceived, designed and developed by Marc Horowitz, an artist and Eaton Fire survivor, with assistance from OpenAI's ChatGPT and Anthropic's Claude.

Both AI platforms contributed to various stages of the project, including research, information architecture, writing, software development, testing and refinement.

The project grew out of practical methods developed while navigating the aftermath of the January 2025 Eaton Fire in Altadena, California.

Claim Kit is independently developed and maintained. It is not affiliated with or endorsed by OpenAI or Anthropic. Its resources are designed to remain accessible across multiple AI platforms, including ChatGPT, Claude, Gemini and compatible open models.

## License

Text and templates: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Use them, change them and share them, just keep them open.
