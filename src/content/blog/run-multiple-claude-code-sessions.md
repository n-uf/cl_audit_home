---
title: "Run multiple Claude Code sessions and see which one waits"
description: "How to run multiple Claude Code sessions at once: terminals, worktrees, background sessions and agent view, and how to see which one needs you."
h1: "Run multiple Claude Code sessions, and know which one is waiting"
mainKeyword: "run multiple claude code sessions"
kind: how-to
published: 2026-12-20
updated: 2026-12-20
draft: true
author: n-uf
takeaways:
  - "You can run multiple Claude Code sessions at once: one per terminal, or as background sessions you watch from agent view with claude agents."
  - "Give parallel sessions their own worktree with claude --worktree, so they don't edit the same files, and a name with claude -n so you can find them again."
  - "Don't resume the same session in two terminals at once: Anthropic says both write to one transcript and messages can go missing. Add --fork-session for a copy."
  - "Every session draws on the same account's 5-hour and weekly limits, so several busy sessions use them up much faster than one."
  - "To see which session needs you: agent view's Needs input group, a Notification hook, or cl_audit's Waiting on you list per profile."
faq:
  - q: "Can you run multiple Claude Code sessions at once?"
    a: "Yes. Start claude in several terminals, or start background sessions and watch them from agent view (claude agents). Anthropic's docs suggest a separate git worktree for each parallel session, with claude --worktree, so they don't change the same files."
  - q: "How do I see which Claude Code session needs my input?"
    a: "Agent view, opened with claude agents, groups background sessions into Needs input, Working and Completed, and Anthropic says it sends a notification when one needs input, finishes or fails while agent view is open. For sessions in separate terminals, a Notification hook can alert you, and cl_audit's Waiting on you lists them per profile."
  - q: "Do multiple Claude Code sessions share the usage limit?"
    a: "Yes. Sessions on the same account draw on the same 5-hour and weekly limits, which claude.ai and Claude Desktop share too. Anthropic's agent view page says each session uses your subscription quota independently, so the more you run at once, the sooner a limit fills."
  - q: "Can two terminals use the same Claude Code session?"
    a: "Not safely. Anthropic's sessions page says that if you resume the same session in two terminals at the same time, both write to one transcript, and messages from one of them can be missing later. Add --fork-session to work on a copy instead."
  - q: "Is there a Claude Code session manager?"
    a: "Claude Code's own is agent view: one screen for your background sessions, opened with claude agents. It's in research preview, so its interface may change. In the desktop app, the sidebar lists your sessions and runs several in parallel."
sources:
  - title: "Agent view (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/agent-view"
    checked: 2026-12-03
    supports: "claude agents opens one screen for background sessions; research preview; groups Needs input, Working, Completed and Ready for review; ← on an empty prompt and /bg background a session; claude --bg starts one; notifications while agent view is open when a session needs input, finishes or fails; background sessions keep working with no terminal open; each session uses the subscription quota independently."
    quote: "Agent view is in research preview."
  - title: "Common workflows, run parallel sessions with worktrees (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/common-workflows"
    checked: 2026-12-03
    supports: "claude --worktree feature-auth; the same command with another name in a second terminal starts an isolated parallel session; the repository needs at least one commit."
    quote: "the repository needs at least one commit first"
  - title: "Manage sessions (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/sessions"
    checked: 2026-12-03
    supports: "Name sessions with claude -n or /rename, most useful when working on several tasks in parallel; resuming the same session in two terminals writes to one transcript and messages can go missing; --fork-session keeps both; /branch copies a conversation."
  - title: "Desktop application (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "The sidebar lists your sessions and lets you run several in parallel; each session tracks its own context; Cmd N for a new session, Ctrl Tab to switch."
    quote: "The sidebar lists your sessions and lets you run several in parallel."
  - title: "Hooks reference, Notification (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-12-03
    supports: "Notification matchers permission_prompt, idle_prompt, agent_needs_input and agent_completed; the hook input carries session_id and cwd."
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
    supports: "claude.ai, Claude Code and Claude Desktop count toward the same limit; the 5-hour and weekly limits."
  - title: "cl_audit CHANGELOG, 26.12.0"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-03
    supports: "Waiting on you: a profile's Claude Code sessions that need an OK or an answer, or finished a turn, listed under its usage; off until turned on in Settings ▸ the profile; a count on the card and the menu bar; notifications per profile for sessions that need you, optionally also finished turns; needs Claude Code 2.1.326 or later; only sessions on this Mac that have waited 6 s or more; Cloud and SSH sessions aren't listed; a small helper added to the profile's Claude Code settings, removed when it's turned off; only the folder's last name is shown, never what a session says."
    quote: "Off until you turn it on in Settings ▸ the profile."
related:
  - /blog/claude-code-multiple-accounts/
  - /blog/claude-usage-limits/
  - /use-cases/claude-usage-menu-bar-mac/
  - /use-cases/multiple-claude-accounts/
---

You can run multiple Claude Code sessions at once in a few ways: start `claude` in several terminals, start background sessions and watch them from one screen with `claude agents`, or open several in the desktop app. The catch is knowing which session is waiting on you, and keeping them from editing the same files or eating the same limit. This page covers the setup first, then the ways to see which one needs you. The Claude Code facts come from Anthropic's docs, read on 3 December 2026.

## Ways to run multiple Claude Code sessions

**Several terminals.** Each `claude` you start is its own session with its own context. Name them so you can tell them apart later: Anthropic's sessions page says to start one with `claude -n auth-refactor`, or use `/rename` inside it, and that naming matters most when you work on several tasks in parallel.

**A worktree each.** Two sessions in the same folder can change the same files. Anthropic's common-workflows page runs parallel sessions in separate git worktrees: `claude --worktree feature-auth` in one terminal, the same command with a different name in a second terminal, and each gets its own working copy. The repository needs at least one commit first.

**Background sessions.** Agent view, opened with `claude agents`, is Claude Code's own screen for background sessions: what's running, what needs your input, and what's done. To start one from the shell, run `claude --bg "<prompt>"`. In a regular session, press `←` on an empty prompt, or type `/bg`, to send it to the background. Anthropic says background sessions don't need any terminal open to keep working. Agent view is in research preview, so the interface and shortcuts may change.

**The desktop app.** Anthropic's desktop page says the Code tab's sidebar lists your sessions and lets you run several in parallel, each with its own context. `Cmd N` opens a new one and `Ctrl Tab` switches between them.

## What to avoid

**Resuming one session in two places.** Anthropic's sessions page is direct: if you resume the same session in two terminals at the same time, both write to one transcript, and when you resume it later, messages from one of them can be missing. To keep both conversations, add `--fork-session`, which gives the copy its own session ID.

**Forgetting the limits are shared.** Every session on an account draws on the same 5-hour and weekly limits, and so do claude.ai and Claude Desktop. Anthropic's agent view page says each session uses your subscription quota independently. As a rough estimate of ours, not Anthropic's, four sessions all working hard fill a limit in roughly a quarter of the time of one. [Claude usage limits explained](/blog/claude-usage-limits/) covers both limits.

## Which session needs you?

With one session you watch the terminal. When you run multiple Claude Code sessions, a permission prompt in one of them can sit unanswered for an hour. You can find out which one is waiting in any of the following ways.

### Agent view

For background sessions, agent view does it. It groups them into Needs input, Working, Completed and Ready for review, and Needs input means Claude is waiting on something only you can provide, such as an answer or a permission decision. In a regular session, the footer shows a hint like `← 2 agents` for background sessions, and the terminal tab title reads `2 awaiting input · claude agents`. Anthropic says that while agent view is open, Claude Code also sends a notification when a background session needs input, finishes or fails. Those notifications don't fire with agent view closed.

### A Notification hook

For sessions in separate terminals, a `Notification` hook can run a command, such as a macOS banner, when one needs you. The matcher `permission_prompt` covers a waiting permission prompt, `idle_prompt` a session that finished a while ago, and `agent_needs_input` a background session that needs input while agent view is open. The hook input carries the `session_id` and the working folder, so a script can say which session is calling. {{live:/blog/claude-code-notification-when-done/}}The full setup is in [Claude Code notification when done or waiting](/blog/claude-code-notification-when-done/).{{/live}}

### cl_audit's Waiting on you

cl_audit, our free Mac app, has a list for this since release 26.12.0: Waiting on you. Per profile, it lists the Claude Code sessions that need your OK or an answer, or have finished a turn, under that profile's usage.

- **On the card,** one line under the limit bars counts the sessions that need you, and opens to show up to three rows: the folder, the reason and how long it has waited.
- **In the menu bar,** a small amber count sits after the profile's icon while something needs you, and the rows are in its menu.
- **Notifications,** per profile, for sessions that need you, and if you choose, for finished turns too.

It's off until you turn it on in Settings ▸ the profile, needs Claude Code 2.1.326 or later, and adds a small helper to that profile's Claude Code settings, which turning it off removes. It lists only sessions on this Mac that have waited 6 seconds or more; Cloud and SSH sessions aren't in it. What it keeps is a small log of each wait's session id, folder path, reason and time, never what a session says, and the list and notifications show only the folder's last name.

### Which to use

Agent view is built in and covers background sessions, but its notifications need it open, and it's still a research preview. A hook needs some setup and fires per event. Waiting on you covers Claude Code sessions on this Mac, whichever terminal or app they run in, once you turn it on with Claude Code 2.1.326 or later, and shows them next to each profile's limits, which helps most when you run [several Claude accounts as profiles](/use-cases/multiple-claude-accounts/). Using more than one is fine.

## Several accounts, several folders

If your parallel sessions belong to different accounts, a work seat and a personal plan say, each account needs its own Claude Code folder. [Claude Code multiple accounts](/blog/claude-code-multiple-accounts/) shows how, with `CLAUDE_CONFIG_DIR`. Each folder has its own `settings.json`, so put a notification hook in each.

cl_audit keeps those setups apart as profiles and shows each one's 5-hour and weekly limits in the Dock, with an optional [menu bar icon per profile](/use-cases/claude-usage-menu-bar-mac/) that carries the waiting count. It's an independent tool, not affiliated with Anthropic, and it doesn't change any limit.
