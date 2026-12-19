---
title: "Claude Code notification when done or waiting, on Mac"
description: "A Claude Code notification when done or waiting on a Mac: the Notification hook, osascript, terminal alerts, and why no banner shows up."
h1: "Claude Code notification when done or waiting, on Mac"
mainKeyword: "claude code notification when done"
kind: how-to
published: 2026-12-06
updated: 2026-12-19
draft: false
author: n-uf
takeaways:
  - "Add a Notification hook with an osascript command to ~/.claude/settings.json and macOS shows a banner when Claude Code is waiting for you. Anthropic's hooks guide has the exact JSON."
  - "A Claude Code notification when done is not instant: the idle_prompt type fires about 60 seconds after Claude finished, and only if you haven't typed since. A Stop hook fires after every finished reply."
  - "If the banner never appears, check Script Editor first: osascript sends its notifications through it, and without notification permission the command fails silently. Run the one-line test, then switch it on in System Settings ▸ Notifications."
  - "Ghostty, Kitty and iTerm2 get a desktop notification without any hook. In Apple Terminal, set preferredNotifChannel to terminal_bell and turn on Audible bell."
  - "Since cl_audit 26.12.0, Waiting on you (off by default, per profile) sends a Mac notification when a Claude Code session needs your OK, and with Finished too when a turn ends. Its limit alerts are separate."
faq:
  - q: "How do I get a notification when Claude Code is done?"
    a: "Add the Notification hook from Anthropic's hooks guide to ~/.claude/settings.json: it runs an osascript display notification command. For a banner after every finished reply, move the same command to a Stop hook; that variant is ours, not in the guide. Type /hooks to check it loaded."
  - q: "Why doesn't my Claude Code notification show up on a Mac?"
    a: "Check Script Editor's notification permission first. osascript sends notifications through it, and without that permission the command fails silently. Run osascript -e 'display notification \"test\"' once, turn on Allow Notifications for Script Editor in System Settings ▸ Notifications, then run it again."
  - q: "What is the difference between idle_prompt and permission_prompt?"
    a: "permission_prompt fires when Claude needs you to approve a tool use and the prompt has waited about six seconds. idle_prompt fires when Claude finished responding about 60 seconds ago and you haven't typed since. An empty matcher fires on every notification type."
  - q: "Does Claude Code notify me without a hook?"
    a: "In Ghostty, Kitty and iTerm2, yes: by default it sends a desktop notification, and iTerm2 shows it only after you turn on its alert settings. In Apple Terminal it rings the bell character only when Audible bell is off, and in other terminals it does nothing unless you set preferredNotifChannel."
  - q: "Does cl_audit notify me when Claude Code finishes?"
    a: "Since 26.12.0 it can. Turn on Waiting on you for the profile in Settings (it's off by default) and set its Notify when to Finished too. The default, Needs you, notifies only when a session needs your OK or an answer. Its other alerts are for limits."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-19
    supports: "claude.ai, Claude Code and Claude Desktop count toward the same usage limit, so every session on an account draws on the same 5-hour and weekly limits."
    quote: "counts towards the same usage limit"
  - title: "Agent view (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/agent-view"
    checked: 2026-12-03
  - title: "Common workflows, run parallel sessions with worktrees (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/common-workflows"
    checked: 2026-12-03
  - title: "Manage sessions (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/sessions"
    checked: 2026-12-03
  - title: "Automate actions with hooks, Get notified when Claude needs input (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    checked: 2026-11-30
  - title: "Hooks reference, Notification and Stop (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-12-03
  - title: "Terminal configuration, Get a terminal bell or notification (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-11-30
  - title: "Settings reference, preferredNotifChannel (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-11-30
  - title: "Use Claude Code on the desktop, Get notified when a session finishes (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-11-30
  - title: "The .claude directory (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/claude-directory"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Alerts"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Waiting on you"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-01
related:
  - /use-cases/claude-usage-limit-alerts/
  - /blog/claude-code-status-line/
  - /blog/claude-usage-limits/
  - /use-cases/multiple-claude-accounts/
---

To get a Claude Code notification when done or waiting, add a `Notification` hook to `~/.claude/settings.json` that runs `osascript` with a `display notification` command. macOS then shows a banner when Claude Code needs your attention, and you can leave the terminal. One catch: "done" and "waiting" are not the same event, so the hook you pick decides when the banner arrives.

Everything below about Claude Code comes from Anthropic's docs, read on 30 November 2026 and listed at the end. The `Notification` hook is Anthropic's own example. The `Stop` hook further down is our adaptation of it, and we say so where it appears. We ran both commands once on a Mac before printing them. cl_audit is our tool. It's independent and not affiliated with Anthropic.

## How do you get a Claude Code notification when done?

Anthropic's hooks guide has a section called "Get notified when Claude needs input". For macOS it gives this block to add to `~/.claude/settings.json`:

```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Claude Code needs your attention\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

If the file already has a `hooks` key, don't replace it. Add `Notification` next to the events that are there, because every event name is a key inside the one `hooks` object. If the file doesn't exist, create it.

To check the hook is loaded, type `/hooks` at the Claude Code prompt. It shows a list, and the new hook should appear under `Notification`. Then try it the way the guide suggests: press Shift+Tab until the status bar shows manual mode, ask Claude to do something that needs permission, and switch to another window. A banner should appear.

The empty `matcher` means every notification type fires the hook. That's fine to start with.

## Which event is "done" and which is "waiting"?

Claude Code has no event called "done". It has several that come close, and they differ in timing. Anthropic's hooks reference lists them:

| You want to know when | Use | When it fires |
|---|---|---|
| Claude needs you to approve something | `Notification` with matcher `permission_prompt` | A tool use or a sandboxed command's network request is waiting, and the prompt has waited about six seconds |
| Claude finished and you haven't come back | `Notification` with matcher `idle_prompt` | Claude finished responding about 60 seconds ago and you haven't typed since |
| Claude finished a reply, every time | `Stop` | The main agent has finished responding; not on an interrupt |

The timing is what tells them apart.

`idle_prompt` is the "done and waiting" signal, and it's slow. It fires only when you appear to be away, about a minute after Claude stopped, and stays quiet while a background agent, such as a background subagent, is still running. It won't ping you the moment a reply ends.

`permission_prompt` has the same away-from-keyboard rule in a terminal: it fires once you haven't typed for about six seconds, and each keystroke pushes it back. To run something the instant Claude asks for permission, Anthropic points to the `PermissionRequest` event instead.

`Stop` is the one that gives you a Claude Code notification when done, at once. It fires every time Claude finishes responding, not only at the end of a task, so a long back-and-forth gives you a banner after each reply.

Anthropic's docs have no ready-made `Stop` notification. The block below is our adaptation of their `Notification` example: the same `osascript` command, moved to the `Stop` event, with the text changed to "Claude Code finished" and the `matcher` line dropped, because the hooks reference says `Stop` has no matcher support.

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Claude Code finished\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}
```

If you want both "needs permission" and "finished", put the two events side by side under `hooks`.

To get only the waiting-for-you pings, set the matcher instead of leaving it empty. Anthropic's reference shows a configuration with one matcher for `permission_prompt` and a different one for `idle_prompt`, each running its own command.

## Which matcher for input needed or a finished background session?

Waiting for permission and idle are `permission_prompt` and `idle_prompt`, in the table above. Anthropic's hooks reference, read on 3 December 2026, has a few more `Notification` types for the other cases people search for:

- **Input needed.** Anthropic's reference lists no Notification type for a plain question in the chat. The closest are `elicitation_dialog` and `elicitation_url_dialog`, when an MCP server opens a form or asks you to open a link and you haven't typed for about six seconds, and `agent_needs_input`, when a background session starts waiting on your input while agent view is open in a terminal.
- **A background session finished.** `agent_completed` fires when a background session finishes or fails, again only while agent view is open in a terminal.

Each type goes in the `matcher` of a `Notification` hook, with the same `osascript` command as above and its own text.

## Why no notification appears

Start on the macOS side. Anthropic's guide covers it in a note under the macOS block: `osascript` routes notifications through the built-in Script Editor app. If Script Editor has no notification permission, the command fails silently, and macOS doesn't ask you to grant it.

The guide's fix:

1. Run `osascript -e 'display notification "test"'` once in Terminal. Nothing appears yet.
2. Open System Settings ▸ Notifications and find **Script Editor** in the list.
3. Turn on **Allow Notifications**.
4. Run the command again. The test banner should appear.

If that works and Claude Code's banner still doesn't, check these in turn:

- **The hook failed without telling you.** The hooks guide says a command hook on an event such as `Notification` shows no error notice when it fails. Run the exact command from your settings file in Terminal and read what it prints.
- **It's the wrong moment.** With `idle_prompt` or `permission_prompt`, the timers above apply. In a terminal, typing holds both back.
- **The JSON has a typo.** One missing comma stops the whole file loading. `/hooks` is the quickest check: if the hook isn't listed, Claude Code didn't read it.
- **Hooks are switched off.** The settings reference has a `disableAllHooks` key that turns off hooks, a custom status line and a custom `@` file suggestion command at once.

## Terminal alerts without a hook

You may not need a hook at all. Anthropic's terminal setup page says that when Claude finishes a task or pauses for a permission prompt and you appear to be away, Claude Code fires a notification event, and what happens next depends on your terminal:

- **Ghostty, Kitty and iTerm2**, when Claude Code detects them, get a desktop notification. iTerm2 shows it only after you turn on its alert settings: Settings ▸ Profiles ▸ Terminal, check "Notification Center Alerts", click "Filter Alerts" and enable "Send escape sequence-generated alerts".
- **Apple Terminal** gets no sound. Claude Code sends a silent bell character when it finds "Audible bell" off in the front window's profile, and otherwise does nothing. That bell shows as a window flash, or a Dock bounce while Terminal is in the background, if the profile's "Visual bell" or Dock bounce option is on.
- **Other terminals** get nothing.

To send the bell character whatever the terminal, set `preferredNotifChannel` in `~/.claude/settings.json`:

```json
{
  "preferredNotifChannel": "terminal_bell"
}
```

In Apple Terminal, also turn on **Audible bell** under Settings ▸ Profiles ▸ Advanced to hear it. The settings reference lists the other values: `"auto"` (the default), `"iterm2"`, `"iterm2_with_bell"`, `"kitty"`, `"ghostty"` and `"notifications_disabled"`. The setting appears in `/config` as **Local notifications**.

Hooks and this setting don't compete. Anthropic's page says hooks run alongside the built-in notification, and the hook still runs even with `notifications_disabled`, since that setting changes how you're alerted, not whether your hook runs. Terminals that get no desktop notification, such as Warp or the VS Code integrated terminal, can use a hook or `terminal_bell`.

## Does it work in Claude Desktop and VS Code?

Partly, and the timing is different. The Desktop app has its own notification: Anthropic's desktop page says it sends an OS notification when a Code session finishes a task and you aren't currently viewing that session.

For hooks, the Notification section of the reference says Claude Code times `permission_prompt` differently in Claude Desktop, the VS Code extension and other hosts that send permission requests through the Agent SDK. There it fires about six seconds after Claude asks, and typing doesn't defer it. If you or a `PermissionRequest` hook answer sooner, it doesn't run. Setting `CLAUDE_CODE_DISABLE_PERMISSION_PROMPT_NOTIFY_HOOKS` to `1` turns it off in those sessions. Anthropic adds that before v2.1.233 it didn't fire in them at all.

Check your own version before you rely on it: `claude --version` shows what's installed.

## Several sessions, several profiles: which one is calling?

Three terminals running Claude Code will all show the same banner, "Claude Code needs your attention", because the command's text is fixed. The hook input does carry more. Anthropic's reference shows a Notification hook receiving the `session_id`, the `cwd` (the working directory), the `message`, a `notification_type` and, for a `Stop` hook, the last reply. A script could put the folder name in the banner, but the one-line commands above don't read it.

The other trap is where the hook lives. Anthropic's `.claude` directory page says that if you set `CLAUDE_CONFIG_DIR`, every `~/.claude` path lives under that directory instead. A second Claude Code setup, say a work folder next to your personal one, has its own `settings.json`. A hook in `~/.claude/settings.json` fires for the first and not the second. Put the same block in each folder's file if you want both to ping. How that setup works is in [our guide to running Claude Code with multiple accounts](/blog/claude-code-multiple-accounts/).

cl_audit calls each of those setups a profile: a Claude Code folder, its sign-in, and optionally a Dock icon and a Claude window, which is how it keeps [several Claude accounts on one Mac](/use-cases/multiple-claude-accounts/) apart. With several profiles running, a banner that doesn't name its folder doesn't tell you whose turn it is.

## Run multiple Claude Code sessions: which one needs you?

You can run multiple Claude Code sessions at once: `claude` in several terminals (name them with `claude -n auth-refactor` or `/rename`), a worktree each with `claude --worktree feature-auth` so two sessions don't change the same files, background sessions watched from one screen with `claude agents`, or several in the desktop app. Anthropic's sessions page warns against resuming one session in two terminals at once, since both write to one transcript and messages can go missing; add `--fork-session` to keep both. Every session on an account draws on the same 5-hour and weekly limits, and Anthropic's agent view page says each session uses your subscription quota independently (Anthropic's pages, read on 3 December 2026). The catch is that a permission prompt in one of them can sit unanswered for an hour. Three ways to find the one that's waiting:

- **Agent view.** For background sessions it groups them into Needs input, Working, Completed and Ready for review; Needs input means Claude is waiting on something only you can provide, such as an answer or a permission decision. A regular session's footer shows a hint like `← 2 agents`, and the terminal tab title reads `2 awaiting input · claude agents`. Anthropic says that while agent view is open, Claude Code also sends a notification when a background session needs input, finishes or fails; none fires with agent view closed.
- **A `Notification` hook,** as above, for sessions in separate terminals: `permission_prompt` for a waiting permission prompt, `idle_prompt` for a session that finished a while ago, and `agent_needs_input` for a background session that needs input while agent view is open. The hook input carries the `session_id` and the working folder, so a script can say which session is calling.
- **cl_audit's Waiting on you,** a list of a profile's Claude Code sessions on this Mac that need your OK or an answer, shown under that profile's usage. It's off until you turn it on in Settings ▸ the profile, and needs Claude Code 2.1.326 or later; [Claude Code waiting on you](/use-cases/claude-usage-limit-alerts/#claude-code-waiting-on-you) describes what it shows.

Agent view is built in and covers background sessions, but its notifications need it open, and it's still a research preview. A hook needs some setup and fires per event, and you write it yourself. Waiting on you helps most when you run [several Claude accounts as profiles](/use-cases/multiple-claude-accounts/). Using more than one is fine.

## A Claude Code notification sound instead of a banner

For a sound, run this in Terminal first: `afplay /System/Library/Sounds/Glass.aiff`. If you hear nothing, the problem is the Mac's volume or output device, and no Claude Code setting will fix it. Then use Anthropic's own example from its terminal configuration page, a `Notification` hook that runs `afplay` in place of `osascript`:

```json
{
  "hooks": {
    "Notification": [
      {
        "hooks": [{ "type": "command", "command": "afplay /System/Library/Sounds/Glass.aiff" }]
      }
    ]
  }
}
```

Add it as a sibling of the events already under `hooks`, as above, and type `/hooks` to check it is listed. Anthropic's page adds that hooks run alongside the built-in notification, they don't replace it, so in iTerm2, Ghostty or Kitty you can get the desktop banner and the sound together. The same matchers decide when it plays: `permission_prompt`, `idle_prompt` or a `Stop` hook for every reply.

`afplay` plays any audio file, and the system ones live in one folder. On the Mac we used, `ls /System/Library/Sounds` lists fourteen, each an `.aiff` file: Basso, Blow, Bottle, Frog, Funk, Glass, Hero, Morse, Ping, Pop, Purr, Sosumi, Submarine and Tink. Play one until you find one you can tell apart from your usual alerts; `afplay -h` lists the options, with `-v 0.5` for quieter and `-t 1` to stop after one second. A sound only says that Claude wants you, not which session. With three terminals open, a different sound per project is the cheap fix: the hook's JSON on standard input includes the session's working directory, so a small script can pick a sound by it, though a desktop banner with the project name says more. To ring the terminal's bell with no hook, set `preferredNotifChannel` to `terminal_bell`; in Apple Terminal it stays silent until you turn on **Audible bell** in the profile.

## Limit alerts and Waiting on you in cl_audit

Everything above is about the end of a turn. A limit is another kind of stop, and Claude Code and cl_audit treat it separately.

Claude Code has its own notification types for a limit: Anthropic's reference lists `quota_auto_resume_fired`, `quota_auto_resume_stale` and `quota_auto_resume_disabled`, which fire around the wait for a claude.ai usage limit to reset. Those are for Claude Code resuming the task, not for telling you the limit is nearly full.

cl_audit has two kinds of notification. The first is for limits. Settings ▸ a profile ▸ **Alerts** sets how often the background agent reads usage and the level at which cl_audit notifies you, once per limit and reset. When a limit is full, the notification says when it's back ("Claude Work: 5-hour limit full · Back at 15:28, in 1h 42m"), and **Notify when back**, on by default, sends one more when it resets. With alerts on, you also get a notification when a profile starts spending usage credits and another when they run out. The page about [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) goes through the setup.

The second is for the end of a turn, and it's new in 26.12.0 (1 December 2026): **Waiting on you**. It's off until you turn it on in Settings ▸ the profile ▸ Waiting on you, a card of its own right after Claude window, one profile at a time. With it on, a profile's Claude Code sessions that need your OK or an answer, or that have finished a turn, are listed under its usage on the card and in its menu bar menu, each by its folder's last name, so you can tell which project is waiting. **Notify when** is Off, **Needs you** (the default) or **Finished too**, which adds a turn that finished, paused or stopped. A repeat replaces the earlier notification, and it goes away when the session moves on. Claude app sessions get no Finished notification, because the app sends its own.

You don't write a hook for it. Turning it on asks first, then cl_audit adds a small helper to that profile's own Claude Code settings. It keeps a copy of the settings file before each change, leaves your own settings as they are and takes the helper out when you turn it off. It needs Claude Code 2.1.326 or later, and it lists only sessions on this Mac that have waited 6 seconds or more, so cloud and SSH sessions don't show. If you'd rather keep your own hook, the sections above still apply.

You can see how close you are to a limit from inside Claude Code too: the [Claude Code status line](/blog/claude-code-status-line/) can show it, and [Claude usage limits](/blog/claude-usage-limits/) explains what the 5-hour and weekly numbers mean. What counts toward them in a terminal is in [Claude usage limits](/blog/claude-usage-limits/#claude-code-limits-per-developer-on-team-and-the-api).

cl_audit is a free [Claude usage tracker](/) for macOS. To get the limit alerts and Waiting on you, [download cl_audit](/install/); it needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
