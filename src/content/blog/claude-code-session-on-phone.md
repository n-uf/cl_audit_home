---
title: "Move a Claude Code session to your phone with Remote Control"
description: "Continue a Claude Code session from your phone: Remote Control for a local session, cloud sessions, who can use them, and what stays on your Mac."
h1: "How to move a Claude Code session to your phone"
mainKeyword: "move claude code session to phone"
kind: how-to
published: 2026-12-23
updated: 2026-12-23
draft: true
author: n-uf
takeaways:
  - "You can't move a running Claude Code session to a phone, but you can open it there. Remote Control makes the Claude app on your phone a window into the session that keeps running on your Mac."
  - "Start it with /remote-control (or /rc) inside a session, with claude --remote-control, or with claude remote-control for a server. Scan the QR code, or find the session under Code in the Claude app."
  - "It works on Pro, Max, Ultra, Team and Enterprise with a claude.ai sign-in. API keys aren't supported, and on Team and Enterprise an Owner has to turn it on first."
  - "The Mac has to stay on and the claude process has to keep running. If the Mac sleeps or the network drops, Claude Code reconnects when it's back."
  - "A cloud session is the other route. It runs on Anthropic's infrastructure, so it doesn't depend on your Mac, but from the terminal you can't send an existing session there."
faq:
  - q: "Can I move a Claude Code session to my phone?"
    a: "Not as a move: the session keeps running on your Mac. With Remote Control, the Claude app on your phone shows that session and lets you send messages to it. Run /remote-control in the session, then scan the QR code or open the Code tab in the Claude app."
  - q: "Do I need a Claude subscription to use Remote Control?"
    a: "You need a claude.ai plan: Pro, Max, Ultra, Team or Enterprise. Anthropic's docs say API keys aren't supported, and neither are Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry or a custom ANTHROPIC_BASE_URL. On Team and Enterprise an Owner must switch the Remote Control toggle on in Claude Code admin settings."
  - q: "Does the session keep running if I close my laptop?"
    a: "Only briefly. Anthropic's docs say the web and mobile interfaces are a window into the local session, so your computer has to stay on and the claude process has to keep running. If the laptop sleeps or the network drops, Claude Code reconnects when the machine is back online. If you close the terminal, the session goes offline until you bring it back."
  - q: "What's the difference between Remote Control and a cloud session?"
    a: "Where it runs. Remote Control runs on your machine, so your local files, MCP servers and settings stay available. A cloud session runs on Anthropic-managed infrastructure and keeps going after you close the laptop, but it works on a clone of your repository, not on your local checkout."
  - q: "Can I send an existing terminal session to the cloud?"
    a: "Not from the CLI. Anthropic's docs say session handoff there is one-way: claude --teleport pulls a cloud session into your terminal, and claude --cloud starts a new cloud session. In the Desktop app's Code tab, Continue in cloud in the session menu sends a local session to the cloud."
sources:
  - title: "Continue local sessions from any device with Remote Control (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/remote-control"
    checked: 2026-11-30
  - title: "Use Claude Code in the cloud (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/claude-code-on-the-web"
    checked: 2026-11-30
  - title: "CLI reference (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-30
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-30
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/claude-code-session-handoff/
  - /blog/move-claude-code-to-new-computer/
  - /blog/claude-code-multiple-accounts/
---

You can't move a running Claude Code session to your phone, but you can open it there. Remote Control turns the Claude app on iOS or Android into a window onto the session that keeps running on your Mac: you read what Claude is doing and send messages from the phone, and your files, tools and settings stay where they are. To start it, run `/remote-control` inside the session, then scan the QR code it shows.

Everything about Claude Code below comes from Anthropic's docs and help pages, read on 30 November 2026 and listed at the end. We checked the commands and flags against Claude Code 2.1.326 on a Mac. We didn't test the phone side with Anthropic's apps, so that part is the docs' account. cl_audit is an independent tool, not affiliated with Anthropic.

## Can you move a Claude Code session to your phone?

There are two things people mean, and Anthropic's docs describe both.

| | Remote Control | A cloud session |
|---|---|---|
| Where Claude runs | On your Mac | On Anthropic-managed infrastructure |
| What the phone is | A window into the running local session | A client of a session that lives in the cloud |
| Your local files and MCP servers | Stay available | Not available: it works on a clone of your repository |
| If you close the laptop | The session goes offline until the Mac is back | It keeps running |
| Start it with | `/remote-control`, `claude --remote-control` or `claude remote-control` | `claude --cloud "task"`, or from claude.ai/code or the Claude app |

If you're partway through work on your Mac and want to keep an eye on it or answer a question from the couch, that's Remote Control. If you want to hand off a task and close the lid, that's a cloud session, and it begins as a new session, not a moved one.

## What Remote Control needs

Anthropic's page lists the requirements. In short:

- **A plan.** Pro, Max, Ultra, Team or Enterprise (what separates the first two is in [Claude Max vs Pro](/blog/claude-max-vs-pro/)), signed in through claude.ai. Run `claude` and use `/login` if you haven't. API keys aren't supported.
- **An owner's switch on Team and Enterprise.** An Owner has to turn on the Remote Control toggle in Claude Code admin settings. With custom roles, your role needs both the cloud sessions permission and the Claude Code remote control permission.
- **Anthropic's own endpoint.** It isn't available on Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry, behind an `ANTHROPIC_BASE_URL` that points somewhere other than `api.anthropic.com`, or through a Claude apps gateway.
- **The Claude mobile app.** If you don't have it, run `/mobile` in Claude Code to show a QR code that opens the right app store.
- **A trusted folder.** In a directory you haven't trusted yet, `claude remote-control` asks `Trust <directory>? [y/N]` first.

If your Pro, Max or Ultra account has "Require trusted devices" switched on, your phone also has to enrol as a device the first time. Anthropic's page describes that as a one-time step per device, with a Face ID or Touch ID prompt when your sign-in is more than 18 hours old.

## How to start Remote Control

Pick the form that matches where you are.

**From a session that's already running.** Type `/remote-control` (or `/rc`). Claude Code starts Remote Control and carries over the conversation so far. The first time, it asks you to confirm, with `Enable Remote Control`. Run `/remote-control` again to open the status panel, which shows the session URL and a QR code, and lets you disconnect while your local session keeps running.

**For a new interactive session.** Start Claude Code with `claude --remote-control`, or `claude --remote-control "My Project"` to name it. It's a normal session in your terminal that you can also drive from your phone.

**As a server.** `claude remote-control` (alias `claude rc`) keeps a process running in the terminal, waiting for connections, and prints a URL. Press the space bar to show a QR code. One server can hold several sessions at once, 32 by default. Its flags include `--name`, `--spawn worktree` for a separate git worktree per session, and `--permission-mode`.

**In the Desktop app or VS Code.** Type `/remote-control` in the prompt box of a local session. In the Desktop app the session then appears in the list at claude.ai/code. VS Code shows a Remote Control indicator in the prompt box footer.

To have every interactive session connect by default, run `/config` and set **Enable Remote Control for all sessions**, or set `remoteControlAtStartup` to `true` in your user `~/.claude/settings.json`.

## Open the session on your phone

Once it's connected, you have three ways in:

1. **Scan the QR code** shown next to the URL. It opens the session in the Claude app.
2. **Open the URL** in any browser to go to claude.ai/code.
3. **Open the Claude app**, tap **Code**, and find the session by name. A Remote Control session shows a computer icon with a green dot while it's online.

The session's name is the one you passed, or the one you set with `/rename`, or, failing both, the last meaningful message, or a generated name that starts with your Mac's host name. Rename it from the phone and Claude Code updates the local title too.

From the phone you can send messages, attach photos and files, and answer permission prompts. A few slash commands work from mobile and web: Anthropic lists `/compact`, `/clear`, `/context`, `/usage`, `/usage-credits`, `/model`, `/effort`, `/rename` and others. Commands that only exist in the terminal interface, such as `/resume` and `/plugin`, work only from the Mac.

## What stays on your Mac, and what doesn't

Claude runs locally the whole time. The docs say your code execution and filesystem access stay on your machine, and that your session makes outbound HTTPS requests only and opens no inbound ports.

What does leave the Mac is the conversation. While Remote Control is connected, Anthropic stores the session transcript, with your messages, Claude's responses and tool activity, so the devices stay in sync and the session can reconnect after a network drop. That's worth knowing before you connect a session that has secrets in it. Organizations with Zero Data Retention or the HIPAA configuration can't turn Remote Control on, and `disableRemoteControl` switches it off entirely.

## The Mac has to stay on

The phone is a window, so the session stops being reachable when the process behind it does. Anthropic's docs list what that means in practice:

- If the laptop sleeps or the network drops, Claude Code reconnects by itself when the machine comes back online.
- If you close the terminal, quit the Desktop app or VS Code that runs the session, or stop the `claude` process, the session goes offline until you bring it back.
- In an interactive session, a failure shows in the `/rc active` indicator and in a message in the conversation. Run `/remote-control` to reconnect.
- In server mode, an outage of about ten minutes ends the process. Run `claude remote-control` again in the same directory within about four hours to bring the sessions back, or `claude remote-control --continue` for only the session the server started with.
- To bring back a session you started with `claude --remote-control` or `/remote-control`, resume the conversation with `claude --continue` or `claude --resume`.

If you run Claude Code on a remote machine over SSH, the docs suggest starting it inside `tmux` or `screen` so the session survives your disconnecting.

## Cloud sessions: the route that doesn't need your Mac

A cloud session runs on cloud infrastructure and keeps going after you close the laptop. You start one from claude.ai/code, from the Code tab of the Claude app, from the Desktop app, or from the terminal with `claude --cloud "Fix the login bug"`. Cloud sessions are available on Pro, Max, Ultra and Team, and for some Enterprise seats.

Two limits matter for "moving" a session:

- The cloud VM clones your repository's GitHub remote at your current branch, so push first if you have local commits. It works from that clone, so uncommitted files on your Mac aren't in it, except in the cases Anthropic describes for sending a local repository without GitHub.
- From the CLI the handoff is one-way. `claude --teleport` pulls a cloud session into your terminal, but you can't push an existing terminal session up. In the Desktop app's Code tab, **Continue in cloud** in the session menu sends a local session to the cloud. A teleported session gets its own copy, and new work there doesn't appear in the cloud session.

Anthropic also says a cloud session counts toward your plan's usage limits like the rest of your Claude and Claude Code use, with no separate charge for the VM.

## Several Claude accounts

Remote Control signs in with the claude.ai account Claude Code uses, so a session appears in that account's list and no one else's. If you keep a work seat and a personal plan on one Mac, each Claude Code folder is signed in to one of them, and the Claude app on your phone has to be signed in to the matching account to see its sessions. [Claude Code with multiple accounts](/blog/claude-code-multiple-accounts/) covers how the folders work.

Usage is the same story as on the Mac. Anthropic's help page says claude.ai, Claude Code and Claude Desktop all count towards the same usage limit, so time spent steering a session from your phone comes out of the same 5-hour and weekly allowance. [How those Claude usage limits work](/blog/claude-usage-limits/) is a separate article. cl_audit, our free [Claude usage tracker](/) for macOS, shows those two limits for each profile in the Dock. It reads them from Anthropic with each profile's Claude Code sign-in, so they're the same whichever device the work came from. It needs Claude Code signed in for each profile.

## Not the same as moving to another Mac

Everything above leaves the session where it is. If you want its state in a new session, or in a different account, or on a different computer, those are other jobs: [a Claude Code session handoff](/blog/claude-code-session-handoff/) writes down where the work stands for a fresh session, and [moving Claude Code to a new computer](/blog/move-claude-code-to-new-computer/) covers what to copy.

{{live:/blog/claude-code-push-notifications/}}Once Remote Control is on, you can also have Claude push a notification to the phone when it finishes or needs a decision; [Claude Code push notifications](/blog/claude-code-push-notifications/) has the four steps.{{/live}} {{live:/blog/claude-code-notification-when-done/}}For a notification on the Mac itself, see [a Claude Code notification when it's done](/blog/claude-code-notification-when-done/).{{/live}}
