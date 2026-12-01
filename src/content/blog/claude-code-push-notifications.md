---
title: "Claude Code push notifications to your phone: set them up"
description: "Set up Claude Code push notifications on your phone: Remote Control, the two /config toggles, what triggers a push, and what to check when none arrive."
h1: "How to get Claude Code push notifications on your phone"
mainKeyword: "claude code push notifications"
kind: how-to
published: 2026-12-26
updated: 2026-12-26
draft: true
author: n-uf
takeaways:
  - "Claude Code push notifications need Remote Control to be connected, the Claude app on your phone signed in to the same account, and a toggle turned on in /config: Push when Claude decides, Push when actions required, or both."
  - "\"Push when Claude decides\" lets Claude send a push when it thinks one is worth sending, for example when a long task finishes. \"Push when actions required\" covers permission prompts and questions."
  - "Beyond those two toggles there's no per-event setting. You can ask for a push in a prompt, such as \"notify me when the tests finish\"."
  - "Claude Code skips the push while you're typing in or focused on the connected terminal. The CLAUDE_CLIENT_PRESENCE_FILE variable extends that to any time you're at the machine."
  - "If none arrive, check for \"No mobile registered\" in /config, iOS Focus modes and notification summaries, and Android battery optimization, in that order."
faq:
  - q: "How do I turn on Claude Code push notifications?"
    a: "Install the Claude app on your phone and sign in with the account you use for Claude Code. Allow notifications when the phone asks, connect Remote Control, then run /config in your terminal and turn on Push when Claude decides, Push when actions required, or both."
  - q: "Do Claude Code push notifications work without Remote Control?"
    a: "Not for a local session. Anthropic's settings reference says Claude Code sends them in a local session only while Remote Control is connected. If Remote Control is off or has lost its connection, you get no push, whatever the toggles say."
  - q: "Why don't I get Claude Code push notifications on my iPhone?"
    a: "Check three things in order. If /config shows No mobile registered, open the Claude app so it can refresh its push token. Then look at Settings, Notifications, Claude on the phone: Focus modes and notification summaries can suppress or delay pushes. Last, make sure Claude Code isn't skipping them because you're focused on the connected terminal."
  - q: "What is the difference between the two push toggles in /config?"
    a: "Push when Claude decides lets Claude send a push when it judges one worthwhile, such as when a long task finishes. Push when actions required sends one when a permission prompt or question is waiting for you. You can turn on either or both, and that's the only per-event control Anthropic describes."
  - q: "Can I get a Claude Code notification on my Apple Watch or Android phone?"
    a: "Anthropic's page covers phones: on Android, exempt the Claude app from battery optimization if delivery is delayed, and on iOS check Focus modes and notification summaries. It doesn't mention Apple Watch or other wearables, so we can't say how a watch handles the push, and we found nothing from Anthropic to cite."
sources:
  - title: "Remote Control, Mobile push notifications (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/remote-control"
    checked: 2026-11-30
  - title: "Settings reference, agentPushNotifEnabled and inputNeededNotifEnabled (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-11-30
  - title: "Hooks reference, Notification (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-11-30
  - title: "Terminal configuration, Get a terminal bell or notification (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Alerts settings"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Waiting on you"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-01
related:
  - /blog/claude-code-usage-limits/
  - /use-cases/claude-usage-limit-alerts/
  - /blog/claude-code-status-line/
---

To get Claude Code push notifications on your phone, connect Remote Control, install the Claude app on iOS or Android and sign in with your Claude Code account, allow notifications when the phone asks, then run `/config` in your terminal and turn on **Push when Claude decides**, **Push when actions required**, or both. Pushes are tied to Remote Control: in a local session Claude Code sends them only while it's connected.

What follows is from Anthropic's Claude Code docs, read on 30 November 2026 and listed at the end. We read the settings keys and flags against Claude Code 2.1.326, but we didn't register a phone, so the push behaviour is Anthropic's account of it, not something we watched arrive. cl_audit is an independent tool, not affiliated with Anthropic.

## How to set up Claude Code push notifications

First connect Remote Control in the session you want pushes from: run `/remote-control` inside it, or start with `claude --remote-control`. The details, and what it needs, are in [how to move a Claude Code session to your phone](/blog/claude-code-session-on-phone/). Then follow Anthropic's four steps for the phone and the terminal:

1. **Install the Claude mobile app** for [iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684) or [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude). If you'd rather not search the store, run `/mobile` in Claude Code to show a QR code that opens the right one.
2. **Sign in with your Claude Code account.** Use the same account and organization you use for Claude Code in the terminal.
3. **Allow notifications** when the operating system asks. If you said no, switch them on in the phone's settings for the Claude app.
4. **Turn the toggles on.** In your terminal, run `/config` and enable **Push when Claude decides** for proactive notifications, **Push when actions required** for permission prompts and questions, or both.

Remote Control needs a Pro, Max, Ultra, Team or Enterprise plan with a claude.ai sign-in. API keys aren't supported, and on Team and Enterprise an Owner has to switch Remote Control on first.

## The two toggles

They map to two settings keys, which you can also write by hand. Both accept a boolean, work in any settings file, and are described in Anthropic's settings reference.

```json
{
  "agentPushNotifEnabled": true,
  "inputNeededNotifEnabled": true
}
```

- **`agentPushNotifEnabled`** is **Push when Claude decides**. Claude can send a push when it judges one worth sending, for example when a long task finishes.
- **`inputNeededNotifEnabled`** is **Push when actions required**. You get a push when a permission prompt or a question is waiting for your input.

Left unset, each one takes the value saved to your account, and for `agentPushNotifEnabled` that's `false` if none is saved. The settings page says the keys alone don't give you notifications: you still need the phone set up as above.

One catch for servers, which the settings reference gives for **Push when Claude decides**. Sessions that run under a `claude remote-control` server follow the value saved to your account, not `agentPushNotifEnabled` in your file. To change it, run `/config` in a Claude Code session in your terminal and flip the toggle. If it already shows the value you want, change it and change it back, so that Claude Code saves it to your account.

## What triggers a push

Anthropic's page says a push can arrive when a long-running task finishes or when Claude needs a decision from you. You can also ask for one in your prompt, for example `notify me when the tests finish`. That's all the control there is: the docs say that beyond the two on/off toggles there is no per-event configuration, and they document no setting per project or time of day either.

| You want a push when | Turn on |
|---|---|
| A long task finishes, or Claude decides you should know | Push when Claude decides, or ask in the prompt |
| A permission prompt or question is waiting | Push when actions required |

## When Claude Code skips the push

Claude Code doesn't send a mobile push while you're typing in or focused on the connected terminal, which stops a notification arriving for something you're already looking at.

If you want that to cover any time you're at the machine, even in another window, set `CLAUDE_CLIENT_PRESENCE_FILE` to a marker file path. Pushes are skipped while that file exists. Anthropic suggests configuring a screen-lock listener or similar tool to create the file when your screen unlocks and delete it when the screen locks. The docs describe the idea but give no script, and we haven't tried it.

## Make every session eligible

Pushes only come from a session where Remote Control is connected, and it activates only when you ask for it. If you forget, a long run finishes in silence. Anthropic's page has a switch for that: in `/config`, set **Enable Remote Control for all sessions** to `on`, and every interactive session connects when it starts. The same thing from a file is `remoteControlAtStartup` set to `true` in your user `~/.claude/settings.json`. A `true` in a project's settings is ignored, so a checked-in file can't turn it on for everyone who opens the repository, but a `false` there turns it off for that repository.

Each interactive Claude Code process registers one remote session. Three terminals mean three sessions in the app's list, so name them. Server mode, `claude remote-control`, serves several sessions from one process instead.

The Desktop app and the VS Code extension have their own toggles: **Connect new sessions to Remote Control** in the Desktop app's settings, and **Enable Remote Control for all sessions** in the VS Code command menu.

## Claude Code push notifications not working

If nothing arrives, go through these in order.

1. **Is Remote Control connected?** In an interactive session the terminal shows an `/rc active` indicator. If a failure shows instead, run `/remote-control` to reconnect. The process behind the session has to keep running on your Mac: close the terminal or quit the app that hosts it and the session goes offline.
2. **Does `/config` say "No mobile registered"?** Open the Claude app on your phone so it can refresh its push token. The warning clears the next time Remote Control connects.
3. **Is the toggle on?** Open `/config` and check both rows. Turning one on doesn't turn on the other.
4. **On iOS, check Focus and summaries.** Focus modes and notification summaries can suppress or delay pushes. Look at Settings, Notifications, Claude.
5. **On Android, check battery optimization.** Aggressive optimization can delay delivery. Exempt the Claude app in the system settings.
6. **Are you at the terminal?** If you're typing in the connected terminal, or the presence file exists, Claude Code skips the push on purpose.

Check the account as well. The app has to be signed in to the account and organization that Claude Code uses. If you keep a personal plan and a work seat on one Mac, expect a push from the work profile in an app signed in to the work seat, not the personal account. [Claude Code with multiple accounts](/blog/claude-code-multiple-accounts/) explains how each Claude Code folder keeps its own sign-in.

## Android, iPhone and Apple Watch

Anthropic's page lists one check for each phone: iOS Focus and notification summaries, and Android battery optimization. It doesn't mention Apple Watch or any other wearable, and we found nothing from Anthropic to cite on how one handles the push, so we won't guess. What the phone does with a notification, and whether it passes it on to a watch, is up to the phone's own settings.

## Push or a notification on the Mac

A push goes to your phone through Remote Control, and it asks for a connected session and the Claude app. A notification on the Mac is a different mechanism: a `Notification` hook, or a terminal's own alert, which works with no phone and no Remote Control. {{live:/blog/claude-code-notification-when-done/}}[A Claude Code notification when it's done](/blog/claude-code-notification-when-done/) sets up the Mac side.{{/live}} If a sound is enough, [a Claude Code notification sound](/blog/claude-code-notification-sound/) needs one hook.

The hooks reference says you receive those hook events even with desktop notifications turned off, so you can run both. You get a banner and a sound on the Mac while you're there, and a push when you've walked away and Remote Control is still connected.

## Push for usage limits

None of the pushes above is about [Claude Code usage limits](/blog/claude-code-usage-limits/). Anthropic's page describes pushes for finished tasks, decisions and permission prompts, and says nothing about a limit filling up or coming back.

For limits, cl_audit, our free [Claude usage tracker](/) for macOS, sends notifications from the Mac. Its background agent alerts when a profile's 5-hour or weekly limit reaches the level you set, when it's full and when it will be back, and again when it resets. These go to the Mac, not to the phone, and they only run while the Mac is on. The setup is on the page about [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/). cl_audit needs Claude Code signed in for each profile.

Since 26.12.0 it can also notify you on the Mac when a Claude Code session needs your OK or an answer, with **Waiting on you**. It's off until you turn it on per profile, it needs Claude Code 2.1.326 or later, and it lists only sessions on this Mac, so cloud and SSH sessions don't show. Like the limit alerts it reaches the Mac, not the phone. Anthropic's push notifications are the way to be reached away from the Mac.
