# Set up your AI

**Two to three hours, once.** Your AI does the sorting, tracking and drafting. You make every decision.

**Works in your language.** Write or talk to your AI in Spanish, Chinese, Korean, Armenian, Tagalog, Vietnamese or any language it speaks, and it answers in that language. Claim Kit's instructions tell it to. [More languages](read-in-your-language.md)

## Who does what

| Your AI does | You do |
| --- | --- |
| Sorts photos, receipts and emails into your claim folder | Decide what's true and what matters |
| Explains the policy and every insurer letter in plain words | Talk to the adjuster |
| Keeps the deadline list, money tracker and warning-signs log | Sign anything |
| Does the first pass of the contents inventory from photos | Send every letter and email |
| Drafts letters for you to review | Make every legal and money decision |

## In a hurry? One line

Paste this into any AI assistant that can open links. It works right now, with nothing set up. If your AI lets you pick a model, pick the most capable one ([why](#which-ai-model-to-use)):

> Read https://theclaimkit.com/claim-kit-start.txt and follow the instructions in it. You're my claims helper. Here's what happened: [what, where, when]. Ask me your opening questions one at a time.

If your AI can't open links, download [the whole kit as one file](claim-kit-all.txt) and upload it with that same message. It's long, about 60 pages, and starts with a contents list so the AI can go straight to the part it needs.

This gets you going today. The full setup below is still worth the two or three hours, because it gives your AI your claim folder and keeps the kit loaded between conversations.

## Which AI model to use

Most assistants let you choose between a faster model and a more capable one. It matters here.

- **Use the most capable model you have** for reading your policy, comparing estimates, drafting letters and pricing the inventory. Mistakes there cost money.
- **A faster or free model is fine** for sorting photos, renaming files and filling in trackers.
- **Free plans work, with limits.** They may cap how much you can upload or how long a conversation can run. Work on one guide and one job at a time.
- **A small model on your own computer** can't hold the whole kit at once. Give it the instructions and one guide at a time. Every page on this site is available as its own short file.
- **Whatever you use, it can be wrong.** Ask it to quote the page and line it's relying on, and check anything that involves a deadline or a dollar amount.
- **Ask how sure it is.** "How confident are you in that, as a percentage, and what would change your answer?" The number isn't a measurement, and an AI can sound sure and still be wrong. But a low number, or a long list of what it's unsure about, tells you where to check first.

## The four steps

1. **Make one claim folder** in a cloud service your AI can reach. *30 minutes.* [Guide 5 has the table of services, the folders and the rules](guides/05-organize-your-claim-file.md).
2. **Connect your AI to that folder.** *15 minutes.* Most assistants have a setting for connecting Google Drive or uploading files. If yours can't connect, upload files as you go.
3. **Load Claim Kit.** *10 minutes.* Pick your assistant below.
4. **Run the first session.** *1–2 hours.* Paste this:

> Use Claim Kit. Here's what happened: [what, where, when]. My claim folder is called [name]. Set up the folders and trackers, ask me your opening questions one at a time, and finish with one next step and how long it'll take.

## Pick your assistant

### Claude

Claim Kit was built and tested on Claude, so this path has had the most use.

**As a skill.** A skill is a bundle Claude keeps on hand and uses when the conversation calls for it. This one carries the instructions, every guide, the letters and the trackers.

1. Download [claim-kit.zip](skill/claim-kit.zip). Don't unzip it.
2. In Claude, open **Settings › Capabilities** and make sure creating and editing files (code execution) is turned on. Skills need it.
3. Go to **Customize › Skills**, press **+**, choose **Create skill**, then **Upload a skill**, and pick the zip file.
4. Find "claim-kit" in your skills list and switch it on.
5. Start a new chat and say: "Use the claim-kit skill. Here's what happened: …"

Menus move around. If yours look different, Anthropic's own steps are in [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

**Or as a project:** create a project called "My claim," paste [the instructions](SYSTEM_PROMPT.md) into the project instructions, and connect your claim folder.

### ChatGPT

Create a project (or a custom GPT) called "My claim." Paste [the instructions](SYSTEM_PROMPT.md) into its instructions box. Upload the guides you need from the [zip](skill/claim-kit.zip) as project files, and connect your cloud folder if your plan allows it.

### Gemini

Create a Gem called "My claim" and paste [the instructions](SYSTEM_PROMPT.md) into it. Gemini reads Google Drive directly, so keep your claim folder there.

### A model on your own computer

If you'd rather your documents never leave your machine, run an open model with a tool like Ollama or LM Studio and paste [the instructions](SYSTEM_PROMPT.md) as the system prompt. Smaller models can struggle with very long documents, so give it one document at a time.

## If your AI can take actions

Some assistants can now read your email, create files and work through steps without being asked each time. That's what makes the long jobs bearable. Two rules:

- **It drafts, you send.** Nothing goes to the insurer, a contractor or anyone else without you reading it first.
- **Keep it inside the claim folder.** Give it access to that folder, not your whole drive, if your assistant lets you choose.

## Privacy

To do this work, your AI will see private things: your policy, photos of your home, receipts, bank statements, letters from your insurer. That's the point. It can't organize what it can't see. So treat your AI account like your bank account:

- **Lock it down.** A strong password you don't use anywhere else, plus two-step sign-in or a passkey.
- **Turn off training.** In your AI's privacy or data settings, turn off the option that lets it use your chats to train its models.
- **Keep it in one place.** Put your claim in one project or folder, and only share it with people you'd hand the paper file to.
- **Leave out what it doesn't need.** Full Social Security, card and bank account numbers almost never help. Black them out, or keep the last four digits.
- **Want more control?** An AI that runs on your own computer keeps everything off the internet. It takes more setup.

One exception: the shared playbook is public. When you add what worked for you, leave out your name, address, policy numbers and account details.

[Do this next: the roadmap](roadmap.md){: .do-next }
