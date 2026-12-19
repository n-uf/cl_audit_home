---
title: "Multiple Claude accounts on one Mac, side by side | cl_audit"
description: "Run multiple Claude accounts on one Mac at once, such as work and personal, each with its own sign-in, Claude Code folder and Dock icon."
h1: "Multiple Claude accounts on one Mac"
mainKeyword: "multiple claude accounts"
kind: use-case
published: 2026-11-02
updated: 2026-12-19
author: n-uf
order: 1
takeaways:
  - "You can run multiple Claude accounts on one Mac at the same time, as Claude app windows side by side. The first profile is the default one, on ~/.claude with the usual Claude app; each profile you add gets its own Claude window and Claude Code folder."
  - "cl_audit tells accounts apart by account and organisation, so a personal plan and a Team seat on the same email can be two profiles. One account can also be in several profiles, each with its own folder."
  - "Each profile's 5-hour and weekly limits are read separately, and the Capacity card adds up what's left across them without changing any limit. A profile can switch to another of your own accounts, and its Code sessions are meant to move with it, but switching is experimental and can lose data."
  - "Whether one person may hold more than one Claude account, Max plans included, is set by Anthropic's terms, not by cl_audit. Two Max plans are two separate meters, not one bigger allowance."
  - "cl_audit is free, source-available and runs on Apple silicon Macs with macOS 13 or later."
faq:
  - q: "Can I have two Claude accounts on one computer?"
    a: "Yes. With cl_audit each account becomes a profile with its own Claude Code folder and sign-in, and, if you want, its own Claude window and Dock icon. The profile that uses ~/.claude opens the usual Claude app; every other profile gets a separate Claude window."
  - q: "Can you have two Claude Max accounts?"
    a: "Anthropic's pages don't say yes or no. Its Max page describes one plan and is silent on holding two. Its Consumer Terms bar sharing your login, and its Usage Policy bars creating multiple accounts to get around guardrails. Two Max plans are two separate meters, not one bigger allowance. Read both pages, or ask Anthropic."
  - q: "Can you run multiple instances of Claude Desktop?"
    a: "Yes, with cl_audit on a Mac. Turn on Claude window for each profile: the profile on ~/.claude opens the usual Claude app, and every other profile opens its own Claude window on its own data folder. A work and a personal account then run side by side, each with its own sign-in, chats and Code tab."
  - q: "Do two Pro accounts get me further than one Max plan?"
    a: "On Anthropic's multiples, no: two Pro accounts give two times Pro's usage against Max's five, in two meters with two reset times. On cl_audit's Capacity card, compared with Ultra, two full Pro accounts add 20% of an Ultra week against 50% for one full Max. The card doesn't say which is better value."
  - q: "Can two profiles use the same email?"
    a: "Only if they are two different accounts. A personal plan and a Team seat on the same email are two accounts, so they can be two profiles. The same account can be in two profiles too: each keeps its own Claude Code folder, and both show that account's numbers."
sources:
  - title: "GitHub issue anthropics/claude-code#18435: manage multiple Claude accounts in Claude Desktop"
    url: "https://github.com/anthropics/claude-code/issues/18435"
    checked: 2026-11-02
  - title: "Anthropic Help Center: Move your personal Claude account to a Team or Enterprise organization"
    url: "https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization"
    checked: 2026-11-02
  - title: "Anthropic Help Center: Use Claude Code with your Pro, Max, or Ultra plan"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-02
  - title: "Anthropic Help Center: What is the Ultra plan?"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-11-05
  - title: "Anthropic Help Center: How do usage and length limits work?"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-02
  - title: "Claude Code docs: Settings (CLAUDE_CONFIG_DIR)"
    url: "https://code.claude.com/docs/en/settings"
    checked: 2026-11-02
  - title: "Claude Code docs: Authentication (log in with multiple accounts)"
    url: "https://code.claude.com/docs/en/authentication"
    checked: 2026-11-28
    supports: "To stay signed in to multiple accounts at once, give each account its own configuration directory by setting CLAUDE_CONFIG_DIR when starting claude; each directory has its own settings, session history and claude.ai login."
    quote: "give each account its own configuration directory"
  - title: "Claude Code docs: Desktop application (sessions in their own window)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-11-28
    supports: "The page describes opening a session in a window of its own (Cmd-click a session, or Open in, New window). It says nothing about running multiple copies of the app or multiple accounts."
    quote: "In its own window"
  - title: "cl_audit README at v26.11.88 (Claude windows)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-28
    supports: "A profile other than the one on ~/.claude gets its own Claude window (own sign-in, chats and settings); running Claude apps are matched to profiles by their exact --user-data-dir, the usual app being the one without it; a new window's Code sidebar starts empty and Code sessions stay in the data folder they were made in; macOS ties running Claude windows to Claude pins in its own order, so several Claude pins get mixed up, and the Dock icons are the reliable way to reach each profile's window."
    quote: "the Dock icons are the reliable way to reach each profile's window"
  - title: "Claude Code docs: Commands (/usage)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-02
  - title: "Anthropic Usage Policy (effective Nov 12, 2026)"
    url: "https://www.anthropic.com/legal/aup"
    checked: 2026-11-28
    supports: "multiple accounts to avoid detection or circumvent guardrails; automation in account creation; ban evasion"
    quote: "Circumvent a ban through the use of a different account"
  - title: "Claude pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-12-19
    supports: "Max is $100 a month; Ultra is $200 a month and is everything in Max plus no 5-hour limit, 10x Pro usage every week and $200 a month in API credits."
    quote: "10x Pro usage every week"
  - title: "Parall README (JulyIghor/Parall)"
    url: "https://github.com/JulyIghor/Parall"
    checked: 2026-12-19
    supports: "Each app shortcut launches the original installed app without copying, modifying or re-signing it; the licence is all rights reserved and Parall is distributed through the Mac App Store."
    quote: "It does not contain a copy of the target app or modify, repackage, or re-sign it."
  - title: "multi-claude README (thomasog/multi-claude)"
    url: "https://github.com/thomasog/multi-claude"
    checked: 2026-12-19
    supports: "A separate GitHub project, MIT-licensed, from the paid Multi-Claude Mac app at multiclaude.app."
    quote: "License: MIT"
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-11-20
  - title: "Consumer Terms of Service (Anthropic)"
    url: "https://www.anthropic.com/legal/consumer-terms"
    checked: 2026-11-20
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-20
  - title: "Log in to your Claude account (Claude Help Center)"
    url: "https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account"
    checked: 2026-11-02
  - title: "Manage Chrome with multiple profiles (Google Chrome Help)"
    url: "https://support.google.com/chrome/answer/2364824"
    checked: 2026-11-02
  - title: "Parall home page"
    url: "https://parall.app/"
    checked: 2026-11-02
  - title: "Parall FAQ"
    url: "https://parall.app/faq/"
    checked: 2026-11-02
  - title: "Parall compatibility table"
    url: "https://parall.app/compatibility/"
    checked: 2026-11-02
  - title: "Multi-Claude home page (multiclaude.app)"
    url: "https://multiclaude.app/"
    checked: 2026-11-02
  - title: "claude-fix README (sarhej/claude-fix)"
    url: "https://github.com/sarhej/claude-fix"
    checked: 2026-11-02
  - title: "claude-multiprofile README (jmdarre-v/claude-multiprofile)"
    url: "https://github.com/jmdarre-v/claude-multiprofile"
    checked: 2026-11-02
  - title: "cl_audit CHANGELOG, 26.11.18"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.18: standby accounts are remembered on the profile, signed out, with no folder or Keychain item of their own, and show no usage; accounts are found on this Mac; a full limit offers the standby account least used by the week it left with, not known to be full; a switch moves the Claude window's Code-tab sessions and scheduled tasks after a backup."
    quote: "A profile is one Claude Code folder, and switching signs in again on it."
  - title: "cl_audit CHANGELOG, 26.11.88 (one account in several profiles)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.88: one account can be in several profiles, each with its own Claude Code folder; every profile on a shared account shows that account's numbers; an amber note says which other profiles have the account and never stops Finish, a sign-in or a switch; New profile's Account pop-up lists the other profiles' accounts as choices, and picking one signs in to it in the new profile's own folder; a sign-in that lands on another profile's account is taken, no longer refused; an account several profiles share is read once per read interval and its limit alerts come once for the account, not from every profile on it."
    quote: "Its limit alerts come once for the account, not from every profile on it."
  - title: "cl_kit source at v26.11.3, Privacy/AddressText.swift (hidden addresses)"
    url: "https://github.com/n-uf/cl_kit/blob/v26.11.3/Privacy/AddressText.swift#L20-L58"
    checked: 2026-11-22
    supports: "cl_kit 26.11.3, the module cl_audit 26.11.87 vendors: a hidden address is never drawn from the real one but as one fixed stand-in, the same for every address, and in running text, a tooltip, an alert or a pop-up row it reads \"hidden address\"; a short name for a compact row is \"hidden address\" too, with no part of the address."
    quote: "public static let hidden = \"hidden address\""
  - title: "cl_audit CHANGELOG, 26.11.87"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.87: with Show emails off, an address in a sentence, a menu row, an alert or a tooltip reads \"hidden address\"; where Settings draws one (an account's title, the Account pop-up, the Switch page, first run) it draws one fixed blurred stand-in, the same for every account; the Switch account menus draw the stand-in per row and show the address only while the row is highlighted; an unset setting means hidden, except that the first time 26.11.87 starts on a Mac where cl_audit was already set up and neither setting is stored, it stores Show emails on, once; a fresh install starts hidden and stays so."
    quote: "each account row draws the stand-in and shows its address only while the menu highlights it"
  - title: "cl_audit 26.12.1 CHANGELOG"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-15
    supports: "26.12.1 (2026-12-15): with Show emails off, the blurred stand-in shows the address on a click, not when the pointer is on it; a second click, moving the pointer off it or switching away hides it again; the menu bar icon's menu and the dashboard's Switch account menu still show the address while the pointer is on the row."
    quote: "A hidden email address shows on a click, not when the pointer is on it"
  - title: "cl_audit source at v26.11.88, Sources/Details.swift (the Dock icon's panel)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/Sources/Details.swift#L216-L219"
    checked: 2026-11-23
    supports: "In the Dock icon's panel, with Show emails off, the folder warning reads “This folder is set up for a different account” instead of naming the address (the Dock menus no longer carry it: Sources/DockMenu.swift at v26.11.88)."
    quote: "This folder is set up for a different account"
  - title: "cl_audit CHANGELOG, 26.11.33"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.33: standby accounts no longer sit on the dashboard card; while a limit is full, a compact Switch account key opens a menu of them, by address only."
    quote: "a compact Switch account key opens a menu of them, by address only"
  - title: "cl_audit CHANGELOG, 26.11.22"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.22: account switching, import, export and Move to another Mac carry an Experimental warning (they can lose data, so use them for testing only); before account switching, import, restore, export or making the default profile runs, cl_audit asks you to confirm the risk of data loss."
    quote: "they can lose data, so use them for testing only"
  - title: "cl_audit CHANGELOG, 26.11.76"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.76: the Dock draws each profile's usage itself, so a Dock icon has no running dot and no ⌘-Tab entry until you click it, and a click opens it as before; if the Dock can't draw it (Dock Tiles turned off under Login Items & Extensions in System Settings, say), the Dock icon app runs as before, about two minutes after cl_audit starts, until the Dock draws it again; after an update, or for a new profile, a Dock icon app may start once for about a minute so the Dock can use it."
    quote: "a Dock icon has no running dot and no ⌘-Tab entry until you click it"
  - title: "cl_audit CHANGELOG, 26.11.89 (New profile)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/CHANGELOG.md"
    checked: 2026-11-29
    supports: "26.11.89: New profile has one ON THIS MAC card with Claude window, Dock icon and Menu bar switches (Menu bar on to start); Sign in makes the Claude Code folder first and the Claude app may stay open; the Claude window step waits for the Claude app to close, with Quit, Check again and Continue anyway; until the profile has a name Sign in is off; the Account pop-up lists accounts in use, other profiles' standby accounts, accounts found on this Mac, then Sign in to another account."
    quote: "The Claude app may stay open: it never writes that folder."
  - title: "cl_audit 26.12.1 CHANGELOG"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-15
    supports: "The Capacity card adds up what is left across accounts as a share of a week of the plan you compare with, with a timeline over the past two days and the next 7 days, a pace line and a row per account; an account with its capacity switch off in Billing is left out and its row says Not counted: capacity switched off in Billing."
  - title: "cl_audit 26.12.1 README"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md"
    checked: 2026-12-15
    supports: "Capacity across accounts: the unit is a share of one week of the plan you compare with (Ultra by default, where a Max week is 50% and a Pro week 10%, so Ultra 10×, Max 5×, Pro 1×); the timeline draws the total from the past two days (or as many hours as the readings cover) to the next 7 days; the solid line is drawn only where every counted account has readings, starts where they are complete, and is left out when they never are."
    quote: "draws the total from the past two days (or as many hours as the readings cover) to the next 7 days"
related:
  - /
  - /use-cases/claude-usage-limit-alerts/
  - /use-cases/claude-code-usage-history/
  - /install/
---

Yes, you can use multiple Claude accounts on one Mac at the same time. The Claude app signs in to one account at a time, so cl_audit gives each extra account its own Claude window and its own Claude Code folder, and shows each one's usage limits on its own Dock icon. cl_audit is an independent tool, not affiliated with Anthropic.

It's free, and it runs on Macs with Apple silicon and macOS 13 or later.

## Why the Claude app shows one account at a time

The Claude app keeps one sign-in, with one set of chats and settings. To use another account, you sign out and sign in again.

People have asked Anthropic to change that. [A GitHub issue on the Claude Code repository](https://github.com/anthropics/claude-code/issues/18435) asks for profile switching inside Claude Desktop, the way Slack switches workspaces or Chrome switches profiles, so work, personal and client accounts can stay apart. On 2 November 2026 it was still open, with nearly 1,000 thumbs-up on the first post.

Anthropic's help page does describe one kind of switching. If you have a personal account and an organisation account on the same email, you click your name or initials at the lower left to move between them. You still see one account at a time.

The issue and its comments list what people do instead: claude.ai in a browser for the second account, a separate macOS user, or a launcher that starts a second copy of the app with its own data folder. cl_audit takes the last route and adds what sits around it: a Claude Code folder for each account, the usage limits in the Dock, and alerts.

## What you get for each account

In cl_audit the unit is a profile: one Claude setup. A profile has a Claude Code folder with its own sign-in, and, if you want them, a Claude window and a Dock icon.

![cl_audit launcher with three Claude profiles and limits](/img/guides/launcher-profiles.webp "The launcher: every profile with both limits. ⌘1–9 opens its Claude window, ⌘↩ its Terminal. Sample data.")

- **Claude Code folder.** Claude Code keeps its settings and session history in one folder, `~/.claude` by default. Anthropic's docs say that if you set `CLAUDE_CONFIG_DIR`, Claude Code stores them in that folder instead. Each profile has its own folder and sign-in: `~/.claude` for the first, and one such as `~/.claude-work` for each you add.
- **Claude window.** The profile that uses `~/.claude` opens the usual Claude app. Every other profile gets its own Claude window, with its own sign-in, chats and settings.
- **Dock icon.** A small app named `cl_audit <profile name>` whose icon shows the profile's 5-hour and weekly usage. The Dock draws that usage itself, so the icon has no running dot and no ⌘-Tab entry until you click it. By default a click shows the usage for 3 seconds while the profile's Claude window opens. For a new profile, or after an update, the app may start once for about a minute so the Dock can use it. If the Dock can't draw the usage (Dock Tiles turned off in System Settings ▸ General ▸ Login Items & Extensions, say), the app runs instead, about two minutes after cl_audit starts, until the Dock can draw it again.

A profile's settings have a switch for each part: **Usage in the Dock**, **Claude window** and **In the menu bar**. With Usage in the Dock and Claude window off, it's "usage only". Its limits still show on the [Claude usage dashboard](/dashboard/), in the launcher and in alerts, but nothing sits in the Dock and no window opens. That suits an account you only want to keep an eye on.

In cl_audit, "account" means only the claude.ai account a profile signs in to. A profile has one or more accounts and works on one at a time. An account can be in more than one profile, and cl_audit tells accounts apart by account and organisation.

## How much is left across all your accounts

With three or four accounts, the question stops being "what is this account's week?" and becomes "how much can I still do this week?". The Capacity card at the top of the [Dashboard](/dashboard/) answers it. It adds up what is left on every account, for you to read. Each account keeps its own limits, and nothing changes in them.

- **One number.** What is left across your accounts, in one unit: a share of one week of the plan you compare with. The picture reads "154% of an Ultra week left · 0 of 4 full", with "of 260% when all are full" under it.
- **The next 7 days.** A timeline of the next 7 days and up to two days back, as far as the readings cover; the solid line starts where every counted account has readings. Each reset is marked by the account and what it brings back ("Work +60%"), and a renewal inside the 7 days is a tick on the axis with its price ("Main, Work $400" in the picture, two renewals on the same day).
- **Pace.** One line on how fast you use it and whether what is left covers that. In the picture it says the pace isn't known yet, because it needs about 3 days of readings.
- **A row per account.** Its plan, its own bar, what it adds, when it resets and when it renews.

![The wide Capacity card, with renewal ticks on the timeline](/img/guides/multiple-claude-accounts-capacity-renewal-ticks.webp "The wide Capacity card on the Dashboard: the total, the 7-day timeline with resets and renewals, and a row per account. Sample data.")

The unit is the plan you compare with, set in Settings ▸ General ▸ Capacity. Each plan counts by its weekly size against Pro's week:

| Plan | Weekly size | Against Ultra |
| --- | --- | --- |
| Ultra | 10× Pro's week | 100% |
| Max | 5× Pro's week | 50% |
| Pro | 1× Pro's week | 10% |

So a full Max account adds 50% when you compare with Ultra, and a full Pro account 10%. An account whose capacity switch is off in Settings ▸ General ▸ Billing is left out of the total. Its row stays, dimmed, and says "Not counted: capacity switched off in Billing".

The same numbers show in [the Capacity item in the menu bar](/use-cases/claude-usage-menu-bar-mac/) and in [a second desktop widget](/use-cases/claude-usage-widget-mac/).

## Claude Desktop multiple instances, one per account

The Claude app signs in to one account at a time, so two accounts open at once means two copies of the app running. In cl_audit that is one Claude window per profile, side by side.

Turn on **Claude window** for each profile, then open the windows from the dashboard, the launcher or the Dock icons. The profile on `~/.claude` opens the usual Claude app. Every other profile starts the app on its own data folder, with its own `--user-data-dir`, and cl_audit matches each running window to its profile by that path. With a "work" and a "home" profile, you get two windows open together, each signed in to its own account.

More windows of one app aren't more accounts. Anthropic's Claude Code docs describe opening a Code session in a window of its own, and they say nothing about signing that window in to another account. Other tools that start a second copy of the app are compared in [other ways to run a second account](#other-ways-to-run-a-second-account) below.

Each window has its own Code tab. A Code session stays in the data folder of the window it was made in, so a new window's Code sidebar starts empty.

To use two Claude Code accounts at the same time, Anthropic's authentication docs say to give each account its own configuration directory, set with `CLAUDE_CONFIG_DIR` when you start `claude`. The [Claude Code multiple accounts](/blog/claude-code-multiple-accounts/) guide does that by hand. cl_audit sets it for every profile except the one on `~/.claude`, and each card's **Terminal** key starts Claude Code in that profile's folder.

macOS ties running Claude windows to Claude pins in its own order, so several Claude pins get mixed up. The Dock icons are the reliable way to reach each profile's window: one for each profile with Usage in the Dock on, showing that profile's usage.

## Work and personal on the same email

The usual case is a work seat and a personal plan. Say your employer has you on a Team seat and you pay for Max yourself, both on the same email address.

Anthropic's help page says those two stay separate, each with its own conversations and projects. cl_audit treats them the same way. They're two accounts, so they can be two profiles, say "work" and "home", each with its own Claude window. Work chats stay in the work window.

Each seat keeps its own limits. cl_audit shows each one, and its Capacity card adds up what's left across all of them as one total. It doesn't hand work from one profile to the other, and no limit changes.

You can add an account that another profile already has: the new profile signs in to it in its own folder, and the last line of the IN USE box says so in blue: "Also in use in “Work”, so both show these numbers." cl_audit reads a shared account once per read interval, and its limit alerts come once, not from each profile. A personal plan and a Team seat on one email are different accounts.

A profile can also keep your other accounts on standby, signed out. Nothing reads a standby account, so it shows no limits, only its plan and when it was last used. When a limit is full, the profile's card shows a **Switch account** key under the full display. It selects nothing for you: its menu ticks the account in use, lists the standby accounts by address and ends with "Sign in to another account…". cl_audit finds these accounts on this Mac by itself, under Settings ▸ the profile ▸ **Accounts**. To watch two accounts' limits at the same time, give each its own profile. {{live:/use-cases/switch-claude-accounts/}}If you'd rather move one profile between your own accounts than run several side by side, the [Claude account switcher](/use-cases/switch-claude-accounts/) page shows how.{{/live}}

{{experimental: switch}}

cl_audit shows limits for plans that have them: Pro, Max, Ultra and Team. Anthropic says a verified Ultra account has no 5-hour limit, so its card shows the week alone. A profile that signs in with an API key is billed per token and has no usage limits to show.

## Accounts for clients

If you freelance or work for an agency, a client may add you to their Team organisation. That's another seat, even on the email you already use, so it gets its own profile, say "client-acme".

With Claude window on, the client's chats stay in its own Claude window, away from your work and home ones. Claude Code for that client runs from its own folder, `~/.claude-client-acme`, with its own sign-in. The seat's 5-hour and weekly limits are the client's, and they sit on a card next to your other profiles, so you can check them without opening the client's window.

How a Team seat differs from a personal plan is covered in [Claude Team and personal accounts](/blog/claude-team-and-personal-account/).

When the work ends, use **Remove profile**. It keeps the profile's Claude Code folder unless you also choose **Delete its folders too**.

## Set it up in four steps

You need a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile. The Claude app is only needed for Claude windows.

1. **Install cl_audit.** Download the disk image, drag cl_audit onto Applications, then open cl_audit. cl_audit isn't signed with an Apple Developer ID yet, so macOS asks once: allow it in System Settings ▸ Privacy & Security with **Open Anyway**. On a Mac with no profile it opens **Set up cl_audit**: **Use** takes a `~/.claude` that's already signed in, or **Sign in** signs Claude Code in to it. That's your first account, the default profile, on the usual Claude app. The [install page](/install/) has the steps, and how to build it from source instead.
2. **Add a profile for the next account.** Open Settings ▸ **＋ (New profile)**. Name it first: until it has a name, Sign in is off. The pop-up in its **Account** card lists the accounts other profiles use, then their standby accounts, then accounts already signed in to an unused Claude Code folder on this Mac. Picking one of those connects that folder as it is: its sign-in, settings and history stay. Picking another profile's account signs in to it in the new profile's own folder. For another account, choose **Sign in to another account…**, the last row. cl_audit makes a new folder, `~/.claude-<name>`, which can share instructions, agents, skills, commands or memory from another folder, and opens Claude Code's own sign-in in Terminal with the address filled in. The address only fills in the sign-in; the account your browser is signed in to at claude.ai decides, so switch it there first.
3. **Choose what it includes.** Turn Claude window, Dock icon and Menu bar on or off in the ON THIS MAC card. Menu bar is on to start.
4. **Sign in, in two parts.** Claude Code first: Sign in makes its folder, and the Claude app may stay open. If the profile has a Claude window, that step comes next. It waits for the Claude app to close before it makes the window's folder, because while it's open it writes its own sign-in and settings. The page lists any open Claude windows and checks again every 2 seconds, with Quit, Check again and Continue anyway. Then sign that window in to the same claude.ai account. Its Code sidebar starts empty. Last, add the Dock icon, or choose Start reading usage.

You sign in on Anthropic's own screens, and cl_audit never sees the password. cl_audit tells accounts apart by their account and organisation ids.

Repeat steps 2 to 4 for each further account. The dashboard then shows a card for each profile, with a switch for its Claude window and one for its Dock icon.

## Claude Code in Terminal for each account

Claude Code in Terminal follows the profile too. The default profile runs it on plain `~/.claude`, with `CLAUDE_CONFIG_DIR` unset; every other profile runs it with `CLAUDE_CONFIG_DIR` set to its own folder. Claude Code saves each folder's login separately in the macOS Keychain. A Claude Code session started for "work" uses the work seat; one started for "home" uses the personal plan.

On the dashboard, each card has a **Terminal** key. In the launcher, ⌘↩ does the same for the selected profile.

Claude Code's `/usage` command shows the plan usage limits for the account Claude Code is signed in to, and Settings ▸ Usage in Claude does the same for the account you're signed in to there. cl_audit puts every profile's limits side by side, so you don't have to switch accounts just to look.

## What stays separate, and what you can share

Each profile keeps its own:

- sign-in, for Claude Code and for the Claude window;
- Claude window chats and settings;
- Claude Code folder, with its settings and session history;
- usage limits, read for its own account.

When you create a new folder, you can copy some Claude Code setup into it from another folder you pick: instructions, agents, skills, commands or memory. That way a new profile starts with your usual `CLAUDE.md` and skills.

cl_audit can show each account's email address in the launcher, on the cards and in the menus, and **Show emails** in Settings ▸ General ▸ Privacy decides whether it does. A fresh install starts with it off. A Mac already set up with an earlier version, where the setting was never changed, keeps addresses shown until you turn it off. While it's off, the launcher, the dashboard's account lines and the panels leave addresses out, and the Dock's folder warning says only "a different account". An address in a sentence, an alert or a tooltip reads "hidden address" instead. In Settings and on a card's account line, each address is the same blurred stand-in for every account, and a click on one shows the real address (a second click, or moving the pointer off it, hides it again). In the Switch account menus the real one shows while your pointer is on the row. Nothing of a hidden address shows when you share your screen.

## Is it allowed to have multiple Claude accounts?

cl_audit doesn't get around usage limits. Anthropic doesn't pool limits across accounts, so each account's limits are its own and each profile shows its own. The Capacity card only adds up what's left across your accounts, as a share of a week of the plan you compare with, so you can read the total; it changes no limit. A profile can switch to another of your own accounts, and the switch is meant to move its Code sessions there (switching is experimental and can lose data); it doesn't switch on its own. The [FAQ](/faq/) covers how the usage figures are read.

Whether you may hold more than one Claude account is up to Anthropic's terms: its Consumer Terms and Usage Policy, which the table in the next section sets out.

This page is about keeping accounts apart for separate purposes, such as work and personal, or a Team plan and your own, not about getting more usage. What Anthropic's pages say about holding more than one plan is in [Claude Max multiple accounts](#claude-max-multiple-accounts-what-anthropic-allows) below. cl_audit can't tell you how Anthropic's terms apply to your own case. If you're unsure, read the terms or ask Anthropic.

## Claude Max multiple accounts: what Anthropic allows

Anthropic's Max page describes one plan, five times Pro's usage every five hours and every week, and says nothing about holding two or adding their limits together. The rules sit elsewhere (Anthropic pages read on 20 November 2026):

| Anthropic page | What it says | What it doesn't say |
|---|---|---|
| Max plan help page | Five times the Pro plan's usage every five hours and every week; a 5-hour limit, a weekly limit across all models, and a separate weekly limit for Fable | Anything about holding more than one Max plan, or about combining or stacking limits |
| Consumer Terms | You may not share your account login or credentials with anyone else, or make your account available to anyone else | A rule that limits you to one account, or a rule about usage limits |
| Usage Policy (effective 12 November 2026) | Among things not to do: creating multiple accounts to avoid detection or to get around product guardrails; using another account to get around a ban; intentionally bypassing restrictions in Anthropic's products without its authorization | Usage limits by name |

Silence on the Max page is neither permission nor a ban. Usage limits aren't named in the Usage Policy, but if the point of a second Max plan is to get past the first one's limits, read the bypassing clause first or ask Anthropic. An account someone else pays for and lends you is a different matter: the Consumer Terms bar making an account available to anyone else. If you sign up with an email address your employer owns, the account may be linked to the employer's enterprise account, whose administrator may be able to monitor and control it.

**Two Max plans don't add up.** A limit belongs to an account. Anthropic's usage-limits page says usage on claude.ai, Claude Code and Claude Desktop counts toward the same usage limit, and weekly limits reset at a fixed time assigned to your account. So two Max accounts are two meters: when one is full, the other doesn't move, and nothing carries work from the first to the second.

**Anthropic's own routes past a Max limit** are Ultra, ten times Pro's usage every week (the old Max 20x plan, renamed; $200 a month on its pricing page), and usage credits on Max, which switch requests to pay-as-you-go pricing at standard API rates once an included limit is full, until your monthly spend limit or balance runs out. [Claude usage credits explained](/blog/claude-usage-credits/) covers the rates, and [Claude Max vs Pro](/blog/claude-max-vs-pro/) the prices.

### One Max or two Pro

Two Pro accounts give two times Pro's usage against Max's five, in two meters with two reset times. Using the plan table under [how much is left across all your accounts](#how-much-is-left-across-all-your-accounts), two full Pro accounts add 20% of an Ultra week against 50% for one full Max. The Capacity card doesn't say which is better value, and it changes no limit.

## Other ways to run a second account

You don't need cl_audit to run a second Claude account. The Claude app signs in to one account at a time, and Anthropic's login help page describes only a switch between a personal and a Team or Enterprise account on the same email address. For accounts on different emails the gap is [anthropics/claude-code#18435](https://github.com/anthropics/claude-code/issues/18435), opened in January 2026 and still open on 2 November 2026. Here's how the options compare, going by the issue, each project's README or home page, and Chrome's help page (checked on 2 November 2026).

| Option | How it works | Claude Code too? | Where it makes more sense |
|---|---|---|---|
| A browser profile for the second account | claude.ai in a separate browser profile, signed in to the other account | No, chat only; commenters on the issue say it misses Desktop-only features such as Code | An occasional second account that only chats. Free |
| Separate macOS users | Each Claude account gets its own Mac user login | Yes, in separate sessions | Rarely. The issue's author found it too heavy for switching during the day |
| A second app copy, by hand | The Claude app is Electron, so each copy launches with its own `--user-data-dir`; `CLAUDE_CONFIG_DIR` for Claude Code | Yes, if you set the variable | You're at home in Terminal and want no extra software; expect to repair it now and then |
| Parall | A general macOS launcher: shortcuts with their own name, Dock icon and data folder; its compatibility table lists Claude as Verified | Through a Terminal shortcut with a HOME override (its FAQ), which doesn't create a separate Keychain, so credentials may still be shared | You also keep separate accounts in other apps. $10.99 US App Store price, all rights reserved, macOS 10.11 or later |
| claude-fix | Small launcher apps open the Claude app with a separate data folder, using `--user-data-dir` | Not covered in its README | You only want launchers, and you prefer an MIT-licensed tool |
| claude-multiprofile | An npm command-line tool makes Desktop launchers and sets `CLAUDE_CONFIG_DIR` for Claude Code, with a `doctor` command | Yes, with a terminal command per profile | You want a command-line tool with checks and repair commands. MIT, Node 18 or newer |
| Multi-Claude | A paid Mac app making one real app per profile, switched with Cmd-Tab | Not described | $20 once, one licence for up to five Macs, macOS 12 or later. Not the `thomasog/multi-claude` project on GitHub, which is a different tool |
| cl_audit | A Claude window and a Claude Code folder per profile, plus a Dock icon with the profile's limits | Yes, one sign-in per profile, with limits, alerts and usage history | You want each account's usage visible at a glance. Free, source-available (PolyForm Perimeter 1.0.1), Apple silicon only |

The pages of the tools other than cl_audit don't describe showing usage limits; that means the page doesn't say, not that the tool can't. These are all community or third-party tools; none is made by Anthropic. claude-fix's README says a future Claude release could break it, and claude-multiprofile's includes a repair command for after updates. cl_audit says the same of itself: it relies on how Claude Code saves its login and on Anthropic's usage figures, and neither is a public interface. If something stops working after a Claude update, update cl_audit.

If the Claude app gets account switching for accounts on different emails, a built-in switcher would probably make these tools unnecessary for the simple case of two accounts, one active at a time. That's our guess, not anything Anthropic has said. Claude Code folders hold each account's terminal sign-in and settings and are separate from the app's account list, and a switcher doesn't show each account's 5-hour and weekly limits.

## Next

With two accounts running, you'll probably want to know when one of them is close to a limit. The page on [how cl_audit's alerts work](/use-cases/claude-usage-limit-alerts/) covers the alerts, including Notify when back. [Claude Code usage history](/use-cases/claude-code-usage-history/) shows where the tokens go, by project, model and surface. The page on [every account's limits in the Dock](/) has the overall picture, or you can [download cl_audit](/install/) and add your first profile.
