---
title: "Claude Code notification sound: play a sound when it's done"
description: "Set a Claude Code notification sound on a Mac: a system sound from a hook when it finishes or waits, or the terminal bell and Apple Terminal's setting."
h1: "Claude Code notification sound: play a sound when it's done or waiting"
mainKeyword: "claude code notification sound"
kind: how-to
published: 2026-12-21
updated: 2026-12-21
draft: true
author: n-uf
takeaways:
  - "To hear Claude Code when it needs you, add a Notification hook to ~/.claude/settings.json that runs afplay on a macOS system sound. Anthropic's own example uses /System/Library/Sounds/Glass.aiff."
  - "The Notification hook fires when Claude needs permission (after about six seconds) or has been idle for about 60 seconds, and only if you appear to be away from the terminal. A Stop hook fires after every finished reply instead."
  - "Without a hook, preferredNotifChannel set to terminal_bell rings the terminal's bell. In Apple Terminal you also have to turn on Audible bell in the profile's Advanced settings, or the bell is silent."
  - "A hook can't say which session is calling. With several sessions open, a different sound per project, or a desktop notification, tells them apart."
  - "Since cl_audit 26.12.0, Waiting on you (off by default, per profile) sends a notification when a Claude Code session needs your OK, and its sound can be turned off. Its limit alerts are separate."
faq:
  - q: "How do I make Claude Code play a sound when it finishes?"
    a: "Add a Stop hook that runs afplay, for example afplay /System/Library/Sounds/Glass.aiff, to ~/.claude/settings.json. A Stop hook runs each time the main agent finishes responding. Anthropic's own sound example uses the Notification event instead, which fires only when Claude needs you and you seem to be away."
  - q: "Why doesn't my Claude Code notification sound play?"
    a: "Run the afplay command by hand in Terminal first. Silence there means the Mac's volume or output device. If it plays, check that /hooks lists the hook and the settings file is valid JSON. Then wait: Notification fires about six seconds into a permission prompt or a minute after Claude goes idle, and only when you seem away."
  - q: "Does Claude Code have a built-in notification sound?"
    a: "Not as a setting. By default it sends a desktop notification in Ghostty, Kitty and iTerm2, a silent bell in Apple Terminal when its Audible bell is off, and nothing in other terminals. Set preferredNotifChannel to terminal_bell to ring the bell character in any terminal, and turn on Audible bell in Apple Terminal to hear it."
  - q: "Can I use a different sound for permission prompts and for finished work?"
    a: "Yes. The Notification hook takes a matcher, so one entry can match permission_prompt and another idle_prompt, each with its own afplay command. Anthropic's hooks reference shows this pattern with two scripts. Pick two sounds from /System/Library/Sounds that you can tell apart, such as Sosumi for a question and Glass for idle."
  - q: "Does the notification sound work in VS Code and the Claude app?"
    a: "A hook runs in any terminal, including the VS Code integrated terminal, which gets no desktop notification of its own. Anthropic's docs say sessions hosted by the Claude Desktop app or the VS Code extension time permission_prompt differently: about six seconds after the request, even while you type."
sources:
  - title: "Terminal configuration, Get a terminal bell or notification (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-11-30
  - title: "Automate workflows with hooks, Get notified when Claude needs input (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    checked: 2026-11-30
  - title: "Hooks reference, Notification, Stop and background hooks (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-11-30
  - title: "Settings reference, preferredNotifChannel (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Alerts settings"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Waiting on you"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-01
related:
  - /blog/claude-code-status-line/
  - /use-cases/claude-usage-limit-alerts/
  - /blog/claude-code-usage-limits/
---

To get a Claude Code notification sound on a Mac, add a `Notification` hook to `~/.claude/settings.json` that runs `afplay` on one of the system sounds in `/System/Library/Sounds`. Claude Code runs the hook when it needs you, and `afplay` plays the file. If you'd rather not write a hook, set `preferredNotifChannel` to `terminal_bell` and Claude Code rings the terminal's bell; in Apple Terminal that stays silent until you turn on **Audible bell** in the profile.

What follows about Claude Code comes from Anthropic's docs, read on 30 November 2026 and listed at the end. We ran the `afplay` line on macOS 27.3, and the `Stop` layout below in a real Claude Code 2.1.326 session, with a file write in place of the sound. The Notification event only fires when Claude thinks you're away, so for that one we relied on the docs instead of waiting for it. cl_audit is an independent tool, not affiliated with Anthropic.

## How to set up a Claude Code notification sound

Start outside Claude Code. Run this in Terminal:

```bash
afplay /System/Library/Sounds/Glass.aiff
```

You should hear a short chime. If you don't, the problem is the Mac's volume or output device, and no Claude Code setting will fix it.

Then add the hook. This is Anthropic's own example from its terminal configuration page:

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

If `~/.claude/settings.json` already has a `hooks` key, don't replace it. The hooks guide says to add `Notification` as a sibling of the event keys that are there. The file must be valid JSON, so no trailing commas and no comments.

Claude Code normally picks up edits to settings files by itself. Open `/hooks` in a session to see whether the hook is listed under `Notification`. If it isn't there after a few seconds, the docs suggest restarting the session.

Anthropic's page adds that hooks run alongside the built-in notification, they don't replace it. So in iTerm2, Ghostty or Kitty you can get the desktop banner and the sound together.

## When does the Claude Code notification sound play?

"Done" and "waiting" are different events, and the sound follows whichever one you hook.

| You want a sound when | Hook | When it fires |
|---|---|---|
| Claude needs you to approve a tool use | `Notification`, matcher `permission_prompt` | About six seconds after the prompt appears, and only if you haven't typed |
| Claude has finished and you haven't answered | `Notification`, matcher `idle_prompt` | About 60 seconds after it finished responding, if you haven't typed since |
| Every reply, however short | `Stop` | Each time the main agent finishes responding |

Two details from the hooks reference matter here. First, in a terminal session `permission_prompt` and `idle_prompt` share their timing with desktop notifications, so you only get them when you appear to be away from the terminal. If you sit at the prompt, a sound-on-Notification hook stays quiet, and that's by design. Second, `idle_prompt` isn't sent while Claude waits for a claude.ai usage limit to reset, and it isn't sent while a background subagent is still running.

For a sound after every finished reply, use `Stop`. It has no matcher, because the docs say it fires on every occurrence. Add `"async": true` so the sound doesn't hold Claude up while it plays:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [{ "type": "command", "command": "afplay /System/Library/Sounds/Glass.aiff", "async": true }]
      }
    ]
  }
}
```

We ran this layout in a real session, with a command that writes a file in place of the sound, and the file appeared after the reply. By default a hook blocks Claude until it finishes, and Glass plays for about 1.6 seconds, so `async` is worth having on this event. `Stop` doesn't run when you interrupt Claude yourself, and API errors fire a separate `StopFailure` event instead.

If you want both, with one sound for a question and another for a finished reply, keep two `Notification` entries with matchers. Anthropic's reference shows the shape with two scripts:

```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "permission_prompt",
        "hooks": [{ "type": "command", "command": "afplay /System/Library/Sounds/Sosumi.aiff" }]
      },
      {
        "matcher": "idle_prompt",
        "hooks": [{ "type": "command", "command": "afplay /System/Library/Sounds/Glass.aiff" }]
      }
    ]
  }
}
```

The two paths are ours. The structure, a `matcher` and a list of hooks per entry, is the docs'.

## Which sounds does macOS have?

`afplay` plays any audio file, and the system ones live in one folder. On the Mac we used, `ls /System/Library/Sounds` lists fourteen:

Basso, Blow, Bottle, Frog, Funk, Glass, Hero, Morse, Ping, Pop, Purr, Sosumi, Submarine and Tink, each as an `.aiff` file.

Play one with the same command, `afplay /System/Library/Sounds/Ping.aiff`, until you find one you can tell apart from your usual alerts. `afplay -h` lists the options: `-v 0.5` plays it quieter, and `-t 1` stops it after one second.

A sound only says that Claude wants you, not which session. With three terminals open, a different sound per project is the cheap fix. The hook's JSON on standard input includes the session's working directory, so a small script can pick a sound by it. A desktop notification with the project name says more. {{live:/blog/claude-code-notification-when-done/}}[A Claude Code notification when it's done](/blog/claude-code-notification-when-done/) covers that route, with the `osascript` command Anthropic gives.{{/live}}

## The terminal bell, with no hook

Claude Code can also ring the terminal's bell. What it does by default depends on the terminal, according to Anthropic's page:

- **Ghostty, Kitty and iTerm2**, when Claude Code detects them: a desktop notification. iTerm2 shows it only after you turn on its alert settings.
- **Apple Terminal**: no sound. If the front window's profile has "Audible bell" off, Claude Code sends a silent bell character, which can show as a window flash or a Dock bounce while Terminal is in the background, if the profile's "Visual bell" or Dock bounce option is on.
- **Other terminals**: nothing.

To make Claude Code send the bell character in every terminal, set the channel in `~/.claude/settings.json`:

```json
{
  "preferredNotifChannel": "terminal_bell"
}
```

In Apple Terminal, also open Settings, then Profiles, then Advanced, and tick **Audible bell**. The setting also appears in `/config` as **Local notifications**. Other values exist (`auto`, `iterm2`, `iterm2_with_bell`, `kitty`, `ghostty` and `notifications_disabled`), and `notifications_disabled` stops only the built-in alert: your hooks still run.

The bell is the simplest route and the least flexible one. You get your terminal's bell sound, at your terminal's volume, for the same two moments, and there's no way to choose a sound per event.

## Does it work in VS Code and the Claude app?

A hook runs wherever Claude Code does, so it's the way to get a sound in terminals that send nothing by themselves. Anthropic's page names Warp and the VS Code integrated terminal as two that get no desktop notification, and says a hook, or `terminal_bell`, works there.

The Claude Desktop app and the VS Code extension host Claude Code through the Agent SDK, and the hooks reference says that changes the timing. In those sessions `permission_prompt` fires about six seconds after Claude asks, whether or not you're typing, and it doesn't fire if you or a `PermissionRequest` hook answer first. Before Claude Code v2.1.233 it didn't fire in these sessions. If you want a sound the moment a permission request appears, the reference points to `PermissionRequest` rather than `Notification`.

## If your Claude Code notification sound doesn't play

Go through these in order:

1. **Run the `afplay` command by hand.** No sound here means volume, mute or the output device. Check that the Mac isn't sending sound to headphones you aren't wearing.
2. **Open `/hooks`.** If the hook isn't listed under the event you expect, the file isn't being read: look for a JSON error, or for the wrong folder. User hooks live in `~/.claude/settings.json`, project hooks in `.claude/settings.json`.
3. **Check for a managed setting.** If `/hooks` says only hooks from managed settings run, your organization has set `allowManagedHooksOnly`, and your own hooks don't run.
4. **Wait long enough.** A `permission_prompt` hook needs about six seconds without typing, and `idle_prompt` about a minute. Typing keeps deferring the first one.
5. **Look at where you run Claude Code.** The timing in Claude Desktop and the VS Code extension differs, as above, and `CLAUDE_CODE_DISABLE_PERMISSION_PROMPT_NOTIFY_HOOKS=1` turns `permission_prompt` off in those sessions, so check that it isn't set.

For anything stubborn, start Claude Code with `claude --debug`: Anthropic's hooks guide points to the debug log for what a hook did.

## A sound for usage limits is another job

Everything above fires when Claude Code finishes or asks for permission. None of it knows about [Claude Code usage limits](/blog/claude-code-usage-limits/): a full 5-hour window (what the [Claude usage limits](/blog/claude-usage-limits/) are, and [when each one resets](/blog/claude-limit-reset-time/)) doesn't fire a Notification hook, and `idle_prompt` stays silent while Claude waits for a limit to reset.

cl_audit, our free [Claude usage tracker](/) for macOS, covers that side. Its background agent sends a macOS notification when a profile's limit reaches the level you set, when it's full, with the time it's back, and again when it resets ("Claude Work is back"). The settings are described on the page about [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/). Those alerts are about limits. For the other half, since 26.12.0 cl_audit has **Waiting on you**, which is off until you turn it on in Settings ▸ the profile. It notifies you when one of that profile's Claude Code sessions needs your OK or an answer (**Needs you**, the default) and, with **Finished too**, when a turn finishes, pauses or stops. The sound of those notifications can be turned off. To choose your own sound for each event, use the `afplay` hooks above. Turning it on asks first, because cl_audit adds a small helper to that profile's Claude Code settings; it needs Claude Code 2.1.326 or later.

For a Claude Code status row that shows the same limits in the terminal, see [the Claude Code status line](/blog/claude-code-status-line/). {{live:/blog/claude-code-push-notifications/}}And if you're away from the Mac altogether, [Claude Code push notifications](/blog/claude-code-push-notifications/) reach your phone.{{/live}}
