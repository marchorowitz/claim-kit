# Set up your AI

About **45 minutes**, once. After this, your AI knows the kit, can see your claim folder, and can do the sorting, tracking and drafting. You still make every decision.

## What it does, and what stays with you

| Your AI does | You do |
| --- | --- |
| Sorts photos, receipts and emails into your claim folder | Decide what's true and what matters |
| Explains the policy and every insurer letter in plain words | Talk to the adjuster |
| Keeps the deadline list, money tracker and warning-signs log | Sign anything |
| Does the first pass of the contents inventory from photos | Send every letter and email |
| Drafts letters for you to review | Make every legal and money decision |

## The four steps

1. **Make one claim folder** in Google Drive, Dropbox or iCloud. *10 minutes.* Everything goes there and only there. [How to set it up](guides/05-organize-your-claim-file.md).
2. **Connect your AI to that folder.** *5 minutes.* Most assistants have a setting for connecting Google Drive or uploading files. If yours can't connect, upload files as you go.
3. **Load Claim Kit.** *5 minutes.* Pick your assistant below.
4. **Run the first session.** *25 minutes.* Paste this:

> Use Claim Kit. Here's what happened: [what, where, when]. My claim folder is called [name]. Set up the folders and trackers, ask me your opening questions one at a time, and finish with one next step and how long it'll take.

## Load Claim Kit into your assistant

### Claude (recommended)

**As a skill:** download [claim-kit.zip](skill/claim-kit.zip) and add it to Claude as a skill. It carries the instructions, every guide, the letters and the trackers, and Claude pulls up the right one when you need it.

**Or as a project:** create a project called "My claim," paste [the instructions](SYSTEM_PROMPT.md) into the project instructions, and connect your claim folder.

### ChatGPT

Create a project (or a custom GPT) called "My claim." Paste [the instructions](SYSTEM_PROMPT.md) into its instructions box. Upload the guides you need from the [zip](skill/claim-kit.zip) as project files, and connect your cloud folder if your plan allows it.

### Gemini

Create a Gem called "My claim" and paste [the instructions](SYSTEM_PROMPT.md) into it. Gemini reads Google Drive directly, so keep your claim folder there.

### A model on your own computer

If you'd rather your documents never leave your machine, run an open model with a tool like Ollama or LM Studio and paste [the instructions](SYSTEM_PROMPT.md) as the system prompt. Expect it to be slower and less capable with long documents.

## If your AI can take actions

Some assistants can now read your email, create files and work through steps without being asked each time. That's what makes the long jobs bearable. Two rules:

- **It drafts, you send.** Nothing goes to the insurer, a contractor or anyone else without you reading it first.
- **Keep it inside the claim folder.** Give it access to that folder, not your whole drive, if your assistant lets you choose.

## Privacy

Your claim file is full of private information. Check your assistant's privacy settings and whether it trains on your data before you upload. Never put policy numbers, addresses or account details into the shared playbook.

[Do this next: the roadmap](roadmap.md){: .do-next }
