---
title: "Claude weekly limit not resetting: causes and checks"
description: "Claude weekly limit not resetting when you expected? Why the reset time is yours alone, which other limit may be full, and what to check next."
h1: "Claude weekly limit not resetting? What to check"
mainKeyword: "claude weekly limit not resetting"
kind: how-to
published: 2026-12-03
updated: 2026-12-03
draft: false
author: n-uf
takeaways:
  - "The Claude weekly limit resets at a fixed time each week assigned to your account, not on a shared day, and Settings ▸ Usage shows when yours is."
  - "Starting late in the week, or the day your subscription began, doesn't move it. Neither does using a limit reset or turning on usage credits."
  - "If it seems not to have reset, check which limit is actually full: the 5-hour limit, the weekly one, or, on Max and Ultra, the separate weekly limit for Fable."
  - "Check the account too. Claude Code can be signed in to a different account than the Claude app, and each account has its own limits and its own reset time."
  - "Anthropic's pages give no troubleshooting steps for a reset that didn't happen. Our suggestion, if the time in Settings ▸ Usage has passed and the limit is still full: contact Anthropic's support."
faq:
  - q: "Why is my Claude weekly limit not resetting?"
    a: "Check first whether the time you expected is your reset time. Anthropic says weekly limits reset at a fixed time each week assigned to your account; Settings ▸ Usage shows yours. Other causes: another limit is full (the 5-hour limit, or Fable's weekly limit on Max and Ultra), or Claude Code is signed in to another account."
  - q: "Does upgrading or turning on usage credits move my weekly reset?"
    a: "Usage credits don't: with them on, Claude keeps working past a full limit at standard API rates, and the limit keeps its schedule. Upgrading isn't documented either way: a new plan's limits apply right away, but Anthropic's pages don't say whether an upgrade changes the weekly reset time."
  - q: "Did my Claude weekly reset time change?"
    a: "Anthropic's pages say your reset day and time stay the same, and that a limit reset doesn't change them: weekly limits still reset on their usual day and time. They don't describe the reset time moving. If the time in Settings ▸ Usage differs from what you remember, go by Settings ▸ Usage."
  - q: "Can I reset the Claude weekly limit early?"
    a: "The documented way is a limit reset from Anthropic, which it gives occasionally to eligible plans. Using one puts the weekly limit back to full right away, from Reset for free in Settings ▸ Usage. It can't be undone, and it isn't available in Claude Code in the terminal or an IDE."
  - q: "Does the Claude Code weekly limit reset separately?"
    a: "No. Anthropic says claude.ai, Claude Code and Claude Desktop count toward the same limit, so they share one weekly reset on the same account. When you hit it, Claude Code's message gives the time, for example “You've hit your weekly limit · resets Mon 12:00am”."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
    supports: "Weekly limits reset at a fixed time each week assigned to your account; the reset day and time stay the same regardless of when you start using Claude or when your subscription begins; the next reset time is in Settings ▸ Usage; the 5-hour period starts with the first message; claude.ai, Claude Code and Claude Desktop count toward the same limit; Anthropic may adjust usage limits at its discretion."
    quote: "Weekly limits reset at a fixed time each week that is assigned to your account."
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-03
    supports: "Limit resets are given occasionally to eligible plans; a weekly reset puts the weekly limit back to full right away; weekly limits still reset on their usual day and time; once used it can't be undone; Reset for free in Settings ▸ Usage; not available in Claude Code in the terminal or IDE."
    quote: "Once you use it, you can't undo it."
  - title: "Troubleshoot Claude error messages (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages"
    checked: 2026-12-03
    supports: "“You've reached your weekly limit. It resets [day] at [time].”; with usage credits on, “Now using credits. Your plan limit resets [day] at [time]”."
  - title: "Error reference (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-03
    supports: "“You've hit your weekly limit · resets Mon 12:00am”; session and weekly limits are shared across all models; run /usage to see your plan limits and when they reset."
  - title: "Customize your status line (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-12-03
    supports: "rate_limits.seven_day.resets_at holds the Unix time the 7-day window resets; rate_limits appears for Pro, Max and Ultra subscribers after the first API response in the session; Claude Code drops a window once its resets_at time passes."
  - title: "What is the Team plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    checked: 2026-12-03
    supports: "Limits are per member, not pooled; a weekly limit across all models."
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-03
    supports: "Max has a weekly limit across all models and a separate weekly limit for Fable."
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-03
    supports: "/status shows version, model, account and connectivity; /usage shows plan usage limits."
related:
  - /blog/claude-limit-reset-time/
  - /blog/claude-usage-limits/
  - /blog/claude-usage-limit-reached/
  - /use-cases/claude-usage-limit-alerts/
---

A Claude weekly limit not resetting when you expected usually starts with one question: is the time you expected really your reset time? Anthropic says weekly limits reset at a fixed time each week that is assigned to your account, so a reset time you read about elsewhere may not be yours. The other usual causes are a different limit being full, or a different account. This page goes through them in order, from Anthropic's help and docs pages read on 3 December 2026.

## First, find your own reset time

Open Settings ▸ Usage in Claude. Anthropic's usage-limits page says it shows your next reset time. In Claude Code, run `/usage`, which shows your plan limits and when they reset. When a limit stops you, the message names the time too: “You've reached your weekly limit. It resets [day] at [time].” in Claude, and in Claude Code something like “You've hit your weekly limit · resets Mon 12:00am”, an example of the format from Anthropic's error reference.

Three things about that time are easy to get wrong:

- **It's assigned to your account.** Yours can differ from a friend's, or from a post that says Claude resets on Mondays.
- **It doesn't move when you start late.** Anthropic says your reset day and time stay the same regardless of when you start using Claude or when your subscription begins.
- **It isn't five hours after anything.** That's the session limit, which starts with your first message and resets five hours later.

If the time shown hasn't come yet, the Claude weekly limit isn't failing to reset. It isn't due. [Claude limit reset time](/blog/claude-limit-reset-time/) covers both resets in detail.

## Check which limit is full

A paid plan has more than one limit running at once, and they reset separately.

1. **The 5-hour limit.** If it's the session limit that's full, the weekly reset won't free you; the session limit comes back five hours after its first message. The message says “session limit” or “5-hour limit”.
2. **The weekly limit.** It applies across all models. Claude Code's error reference says the session and weekly limits are shared across all models, so switching models doesn't bring either back.
3. **Fable's weekly limit, on Max and Ultra.** Anthropic's Max and Ultra pages list a separate weekly limit for Fable. Anthropic's plan pages don't say whether it resets at its own time, so if Fable is what stops you, check your Usage screen.

A limit message can look like the weekly reset didn't happen when it did, and it's the 5-hour limit that filled up again. Both run at the same time, and heavy work right after a reset can use up a session window quickly.

## Check which account you're on

Limits belong to an account, and so do reset times. Two places can quietly be on different accounts:

- **Claude Code and the Claude app.** Claude Code keeps its own sign-in. Run `/status` in Claude Code to see the account it's using, and compare it with the account in Settings in the app.
- **A second plan on the same email.** A personal plan and a Team seat are two accounts with their own limits, each showing its own reset time in Settings ▸ Usage. On Team, Anthropic says limits are per member.

If Claude Code is on a different account than the one whose Settings ▸ Usage you're reading, the two show different limits and different times, and both can be right.

## What Anthropic says doesn't change the reset

- **A limit reset.** Anthropic sometimes gives eligible plans a limit reset, which puts a limit back to full right away with **Reset for free** in Settings ▸ Usage. Its help page says weekly limits still reset on their usual day and time, and that a reset can't be undone. It isn't available in Claude Code in the terminal or an IDE. {{live:/blog/claude-limit-reset-for-free/}}How those work is in [Claude limit reset for free](/blog/claude-limit-reset-for-free/).{{/live}}
- **Usage credits.** With credits on, Claude keeps working past a full limit at standard API rates, but the limit keeps its schedule. The message says so: “Now using credits. Your plan limit resets [day] at [time]”.

Not documented either way: upgrading. A new plan's limits apply right away when you upgrade, but Anthropic's pages don't say whether an upgrade changes the weekly reset time.

## Weekly limit still not resetting after the time?

Look at Settings ▸ Usage again after the time it showed, and in Claude Code run `/usage` again. If you use a custom status line, its `rate_limits.seven_day.resets_at` field holds the time the 7-day window resets, and Anthropic says Claude Code drops a window once that time passes. Anthropic's usage-limits page also says it may adjust usage limits at its discretion, so a figure from a few weeks ago isn't a promise for this week.

If the reset time in Settings ▸ Usage has clearly passed and the weekly limit is still full on the account you're using, Anthropic's pages give no further troubleshooting step for it. Our suggestion: contact Anthropic's support through the Claude Help Center, with the time Settings ▸ Usage showed and when you checked. If you read forum posts about resets that came early or late, treat them as reports, not documentation.

## See the reset coming

What helps most is knowing your reset time before you need it. [Claude usage limits explained](/blog/claude-usage-limits/) covers both limits plan by plan, and [Claude usage limit reached](/blog/claude-usage-limit-reached/) covers the messages you see when one is full.

If you run several Claude setups on one Mac, cl_audit, our free app, shows each profile's 5-hour and weekly limits with the time each one is back, so a reset you expected on one profile doesn't get mixed up with another's. It can also [notify you when a full limit resets](/use-cases/claude-usage-limit-alerts/). cl_audit is an independent tool, not affiliated with Anthropic, and it doesn't change any limit or reset.
