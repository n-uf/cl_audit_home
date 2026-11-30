---
title: "Claude Code notification when done or waiting, on Mac"
description: "A Claude Code notification when done or waiting on a Mac: the Notification hook, osascript, terminal alerts, and why no banner shows up."
h1: "Claude Code notification when done or waiting, on Mac"
mainKeyword: "claude code notification when done"
kind: how-to
published: 2026-12-06
updated: 2026-12-06
draft: true
author: n-uf
takeaways:
  - "Add a Notification hook with an osascript command to ~/.claude/settings.json and macOS shows a banner when Claude Code is waiting for you. Anthropic's hooks guide has the exact JSON."
  - "A Claude Code notification when done is not instant: the idle_prompt type fires about 60 seconds after Claude finished, and only if you haven't typed since. A Stop hook fires after every finished reply."
  - "If the banner never appears, the usual cause is that Script Editor, which osascript uses, has no notification permission. Run the one-line test, then switch it on in System Settings ▸ Notifications."
  - "Ghostty, Kitty and iTerm2 get a desktop notification without any hook. In Apple Terminal, set preferredNotifChannel to terminal_bell and turn on Audible bell."
  - "cl_audit's alerts today are about limits (a level, full, back), not about Claude Code finishing a task."
faq:
  - q: "How do I get a notification when Claude Code is done?"
    a: "Add a Notification hook that runs an osascript display notification command, as in Anthropic's hooks guide, to ~/.claude/settings.json. For a banner after every finished reply, use a Stop hook with the same command. Type /hooks to confirm Claude Code loaded it."
  - q: "Why doesn't my Claude Code notification show up on a Mac?"
    a: "osascript sends notifications through Script Editor, and if Script Editor has no notification permission the command fails silently. Run osascript -e 'display notification \"test\"' once, then turn on Allow Notifications for Script Editor in System Settings ▸ Notifications."
  - q: "What is the difference between idle_prompt and permission_prompt?"
    a: "permission_prompt fires when Claude needs you to approve a tool use and the prompt has waited about six seconds. idle_prompt fires when Claude finished responding about 60 seconds ago and you haven't typed since. An empty matcher fires on every notification type."
  - q: "Does Claude Code notify me without a hook?"
    a: "In Ghostty, Kitty and iTerm2, yes: by default it sends a desktop notification, and iTerm2 shows it only after you turn on its alert settings. In Apple Terminal it rings the bell character only when Audible bell is off, and in other terminals it does nothing unless you set preferredNotifChannel."
  - q: "Does cl_audit notify me when Claude Code finishes?"
    a: "No. Its alerts are for limits: a notification at a level you set, one when a limit is full with the time it's back, and one when it is back. It doesn't send a message when a Claude Code task ends."
sources:
  - title: "Automate actions with hooks, Get notified when Claude needs input (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    checked: 2026-11-30
  - title: "Hooks reference, Notification and Stop (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-11-30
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
related:
  - /use-cases/claude-usage-limit-alerts/
  - /blog/claude-code-status-line/
  - /blog/claude-usage-limits/
  - /use-cases/multiple-claude-accounts/
---

To get a Claude Code notification when done or waiting, add a `Notification` hook to `~/.claude/settings.json` that runs `osascript` with a `display notification` command. macOS then shows a banner when Claude Code needs your attention, and you can leave the terminal. One catch: "done" and "waiting" are not the same event, so which hook you pick changes when the banner arrives. This page has the JSON, the difference between the events, and the checks for when nothing shows up.

Everything below about Claude Code comes from Anthropic's docs, read on 30 November 2026 and listed at the end. The commands are Anthropic's own, and the macOS ones were run once on a Mac before we printed them. cl_audit is our tool. It's independent and not affiliated with Anthropic.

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

To check the hook is loaded, type `/hooks` at the Claude Code prompt. It shows a list, and the new hook should appear under `Notification`. Then try it the way the guide suggests: press Shift+Tab until the status bar shows manual mode, ask Claude to do something that needs permission, and switch to another window. A banner should come within seconds.

The empty `matcher` means every notification type fires the hook. That's fine to start with. The next section says why you may want to narrow it.

## Which event is "done" and which is "waiting"?

Claude Code has no event called "done". It has several that come close, and they differ in timing. Anthropic's hooks reference lists them:

| You want to know when | Use | When it fires |
|---|---|---|
| Claude needs you to approve something | `Notification` with matcher `permission_prompt` | A tool use or a sandboxed command's network request is waiting, and the prompt has waited about six seconds |
| Claude finished and you haven't come back | `Notification` with matcher `idle_prompt` | Claude finished responding about 60 seconds ago and you haven't typed since |
| Claude finished a reply, every time | `Stop` | The main agent has finished responding; not on an interrupt |

Three details from the same page decide which one feels right.

`idle_prompt` is the "done and waiting" signal, and it's slow. It fires only when you appear to be away, about a minute after Claude stopped. It also stays quiet while a background agent, such as a background subagent, is still running. If you want a ping the moment a reply ends, it won't give you one.

`permission_prompt` has the same away-from-keyboard rule in a terminal: it fires once you haven't typed for about six seconds, and each keystroke pushes it back. To run something the instant Claude asks for permission, Anthropic points to the `PermissionRequest` event instead.

`Stop` is the one that gives you a Claude Code notification when done, at once. It fires every time Claude finishes responding, not only at the end of a task, so a long back-and-forth gives you a banner after each reply. The `Stop` event takes no matcher. The same `osascript` command works with it:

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

That block is Anthropic's notification command moved to the `Stop` event and with new text; the hooks reference says `Stop` has no matcher support. If you want both "needs permission" and "finished", put the two events side by side under `hooks`.

To get only the waiting-for-you pings, set the matcher instead of leaving it empty. Anthropic's reference shows a configuration with one matcher for `permission_prompt` and a different one for `idle_prompt`, each running its own command.

## Why no notification appears

The most common reason is on the macOS side. Anthropic's guide explains it in an accordion under the macOS block: `osascript` routes notifications through the built-in Script Editor app. If Script Editor has no notification permission, the command fails silently, and macOS doesn't prompt you to grant it.

The fix, in the guide's words and order:

1. Run `osascript -e 'display notification "test"'` once in Terminal. Nothing appears yet.
2. Open System Settings ▸ Notifications and find **Script Editor** in the list.
3. Turn on **Allow Notifications**.
4. Run the command again. The test banner should appear.

If that works and Claude Code's banner still doesn't, check these in turn:

- **The hook failed without telling you.** The hooks guide says a command hook on an event such as `Notification` shows no error notice when it fails. Run the exact command from your settings file in Terminal and read what it prints.
- **It's the wrong moment.** With `idle_prompt` or `permission_prompt`, the timers above apply. In a terminal, typing holds both back.
- **The JSON has a typo.** One missing comma stops the whole file loading. `/hooks` is the quickest check: if the hook isn't listed, Claude Code didn't read it.
- **A Focus mode is on.** That's macOS rather than Claude Code, but a banner held back by Focus looks the same as a hook that never ran.
- **Hooks are switched off.** The settings reference has a `disableAllHooks` key that turns off hooks, a custom status line and a custom `@` file suggestion command at once.

For the opposite case, a hook that fires but runs elsewhere than you expect, see the section on several profiles below.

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

{{live:/blog/claude-code-notification-sound/}}If a sound suits you better than a banner, [playing a sound when Claude Code is done](/blog/claude-code-notification-sound/) has the `afplay` hook.{{/live}} {{live:/blog/claude-code-push-notifications/}}And to be pinged on your phone instead of your Mac, see [Claude Code push notifications](/blog/claude-code-push-notifications/).{{/live}}

## Limit alerts are a different thing

Everything above is about the end of a turn. A limit is another kind of stop, and Claude Code and cl_audit treat it separately.

Claude Code has its own notification types for a limit: Anthropic's reference lists `quota_auto_resume_fired`, `quota_auto_resume_stale` and `quota_auto_resume_disabled`, which fire around the wait for a claude.ai usage limit to reset. Those are for Claude Code resuming the task, not for telling you the limit is nearly full.

cl_audit's alerts, as of version 26.11.89, are about limits only. Settings ▸ a profile ▸ **Alerts** sets how often the background agent reads usage and the level at which cl_audit notifies you, once per limit and reset. When a limit is full, the notification says when it's back ("Claude Work: 5-hour limit full · Back at 15:28, in 1h 42m"), and **Notify when back**, on by default, sends one more when it resets. With alerts on, you also get a notification when a profile starts spending usage credits and another when they run out. It doesn't notify you when a Claude Code task finishes or waits, so a hook is still how you get that. The page about [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) goes through the setup.

You can see how close you are to a limit from inside Claude Code too: the [Claude Code status line](/blog/claude-code-status-line/) can show it, and [Claude usage limits](/blog/claude-usage-limits/) explains what the 5-hour and weekly numbers mean. {{live:/blog/claude-code-usage-limits/}}What counts toward them in a terminal is in [Claude Code usage limits by plan](/blog/claude-code-usage-limits/).{{/live}}

cl_audit is a free [Claude usage tracker](/) for macOS. To get the limit alerts, [download cl_audit](/install/); it needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
