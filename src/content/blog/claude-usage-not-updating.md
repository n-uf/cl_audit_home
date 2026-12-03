---
title: "Claude usage not updating or not showing: what to check"
description: "Claude usage not updating, or not showing at all? Check the account, an API key, the status line's refresh, and usage credits, in that order."
h1: "Claude usage not updating or not showing? What to check"
mainKeyword: "claude usage not updating"
kind: how-to
published: 2026-12-03
updated: 2026-12-03
draft: false
author: n-uf
takeaways:
  - "When Claude usage seems stuck, first check you're looking at the right account: Claude Code keeps its own sign-in, and /status shows which one it uses."
  - "An ANTHROPIC_API_KEY in your environment makes Claude Code bill the API instead of your plan, so the plan's usage doesn't move."
  - "A custom status line updates on events, not on a clock: it can go quiet while a session is idle, and its rate_limits appear only after the first reply in a session."
  - "With usage credits on, a full plan limit stays full while you keep working, and on Pro, Fable runs on credits from the start; /usage shows a usage-credits row while credits are on."
  - "Settings ▸ Usage in Claude, /usage in Claude Code and the desktop app's usage ring all read the same plan usage."
faq:
  - q: "Why is my Claude usage not updating?"
    a: "Check the account first: Claude Code has its own sign-in, and if it's on a different account than the Claude app, the two show different usage. Then check for an ANTHROPIC_API_KEY, which makes Claude Code bill the API instead of your plan. A custom status line can also look stuck, because it updates on events and can go quiet while a session is idle."
  - q: "Why is my Claude Code usage not showing in /usage?"
    a: "For subscribers, /usage shows plan usage bars. If you signed in with an API key, Anthropic's costs page says its Session block shows API token usage instead, intended for API users. Run /status to check which authentication Claude Code is using."
  - q: "Where can I see my Claude usage?"
    a: "In Claude, Settings ▸ Usage shows your current session and your next weekly reset. In Claude Code, /usage shows your plan limits. In the desktop app, the usage ring under the prompt box shows your plan usage, which Anthropic says is shared across all your Claude Code surfaces."
  - q: "Why does my Claude status line show old usage?"
    a: "Anthropic's status line page says the event-driven updates can go quiet when the main session is idle. Set refreshInterval to re-run the command on a timer. The rate_limits fields appear only after the first API response in a session, and Claude Code drops a window once its reset time passes."
  - q: "Does Claude usage update while usage credits are on?"
    a: "The plan's limit stays full until it resets, while your work goes on at standard API rates from your credit balance. Anthropic says the approaching-limit warning may still be showing at the moment your usage switches to credits. In Claude Code, /usage shows a usage-credits row while credits are on."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
    supports: "Settings ▸ Usage shows the current session with time remaining and the next weekly reset; claude.ai, Claude Code and Claude Desktop count toward the same limit."
  - title: "Manage API key environment variables in Claude Code (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12304248-manage-api-key-environment-variables-in-claude-code"
    checked: 2026-12-03
    supports: "Claude Code prioritizes environment variable API keys over authenticated subscriptions and charges API pay-as-you-go rates to the key's account; run /status to verify the current authentication method; unset ANTHROPIC_API_KEY."
    quote: "Claude Code prioritizes environment variable API keys over authenticated subscriptions."
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-12-03
    supports: "With ANTHROPIC_API_KEY set, Claude Code uses the key instead of the subscription, resulting in API usage charges rather than the subscription's included usage."
  - title: "Manage costs effectively (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-12-03
    supports: "Subscribers see plan usage bars, activity stats and a usage breakdown in /usage; the Session block shows API token usage and is intended for API users; /usage shows a usage-credits row while usage credits are on."
  - title: "Customize your status line (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-12-03
    supports: "rate_limits appears only for Pro, Max and Ultra subscribers (or behind a Claude apps gateway) and only after the first API response in the session; Claude Code drops a window once its resets_at passes; updates come on events such as a new assistant message, and the event-driven triggers can go quiet when the main session is idle; refreshInterval re-runs the command on a timer."
    quote: "The event-driven triggers can go quiet when the main session is idle."
  - title: "Desktop application, check usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "The usage ring is in the row under the prompt box; click it to see your plan usage, which is shared across all your Claude Code surfaces."
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-03
    supports: "/usage runs immediately without interrupting a response; /status shows version, model, account and connectivity."
  - title: "Troubleshoot Claude error messages (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages"
    checked: 2026-12-03
    supports: "The approaching-limit warning may still be showing at the moment usage switches to usage credits; with credits on, “Now using credits. Your plan limit resets [day] at [time]”."
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-03
    supports: "On Pro and standard Team seats, Fable models aren't included in the plan's usage limits and run on usage credits."
related:
  - /blog/check-claude-usage-mac/
  - /blog/claude-usage-limits/
  - /blog/claude-code-switch-account/
  - /use-cases/claude-usage-menu-bar-mac/
---

Claude usage not updating, or not showing at all, can come down to one of four things: you're looking at a different account than the one you're using, an API key is quietly taking over from your plan, a status line that only refreshes on events, or usage credits carrying you past a full limit. Anthropic's pages don't describe a delay in Settings ▸ Usage itself, so work through these first. The Claude facts below come from Anthropic's help and docs pages, read on 3 December 2026.

## Where Claude usage shows

There are three places, and they read the same plan usage:

- **Settings ▸ Usage** in Claude, on the web or in the desktop app. Anthropic's usage-limits page says it shows your current session with the time remaining, and your next weekly reset.
- **`/usage`** in Claude Code. For subscribers, Anthropic's costs page says it shows plan usage bars, activity stats and a breakdown of usage. Claude Code runs it immediately, without interrupting a response.
- **The usage ring** in the desktop app, in the row under the prompt box. Anthropic says clicking it shows your plan usage, which is shared across all your Claude Code surfaces.

Anthropic also says claude.ai, Claude Code and Claude Desktop count toward the same limit. So if one of these moves and another doesn't, check the account first.

## 1. Claude usage not updating? Check the account

Claude Code keeps its own sign-in. It can be on a different account than the Claude app, for example a personal plan in one and a Team seat in the other, and then the two show different usage, each correct for its own account.

Run `/status` in Claude Code to see the account it uses, and compare it with the account in the Claude app's Settings. If you use more than one Claude Code folder through `CLAUDE_CONFIG_DIR`, each folder has its own sign-in too. [Switching the account in Claude Code](/blog/claude-code-switch-account/) covers how to change it.

## 2. Check for an API key

This is a cause that makes plan usage stand still while you work. Anthropic's help page says Claude Code prioritizes environment variable API keys over authenticated subscriptions. With `ANTHROPIC_API_KEY` set, Claude Code uses that key instead of your plan, and you're charged API pay-as-you-go rates on the key's account. Your plan's usage doesn't move, because you're not using it.

In `/usage`, Anthropic's costs page says the Session block shows API token usage and is intended for API users. To check, run `/status`, which Anthropic says shows your current authentication method. To stop it for the current shell, run `unset ANTHROPIC_API_KEY`, and remove the line that sets it from your shell profile, such as `~/.zshrc`, to stop it for good. Our note, not Anthropic's: a tool such as direnv can export a key in one project folder, which brings the problem back only there; `env | grep ANTHROPIC` in that shell shows it.

## 3. If it's a status line that looks stuck

A custom status line gets plan usage through its `rate_limits` fields, and Anthropic's status line page lists a few reasons it can look frozen:

- **It updates on events, not on a clock.** New output from Claude and `/compact` finishing, for example, trigger it, and the page says the event-driven triggers can go quiet when the main session is idle. Set `refreshInterval` to re-run your command on a timer.
- **It needs a first reply.** `rate_limits` appears only after the first API response in a session, so a fresh session shows nothing until Claude answers once.
- **It's only for subscribers.** The fields appear for Pro, Max and Ultra plans, or behind a Claude apps gateway that sets a spend limit. With an API key, there's nothing to show.
- **Windows drop at their reset.** Claude Code drops a window once its `resets_at` time passes, so a value may disappear after a reset.

{{live:/blog/claude-code-usage-statusline/}}A status line that shows usage, step by step, is in [Claude Code usage statusline](/blog/claude-code-usage-statusline/).{{/live}}

## 4. If you're working on usage credits

With usage credits on, a full limit doesn't stop you: your requests switch to credits at standard API rates. The plan's limit is already full and stays so until it resets, so there's nothing more for its bar to show. The message says when it comes back: “Now using credits. Your plan limit resets [day] at [time]”.

Credits can also be in use while your limits still have room. Anthropic's Fable page says that on Pro and on standard Team seats, Fable models aren't included in the plan's usage limits and run on usage credits instead, so working with Fable there doesn't move the plan's bars at all.

Anthropic's error-messages page adds that the approaching-limit warning may still be showing at the moment your usage switches to credits. In Claude Code, `/usage` shows a usage-credits row while credits are on. The messages you may see while credits are in use are listed in [our usage credits guide](/blog/claude-usage-credits/#messages-you-may-see).

## Claude usage still not updating?

Anthropic's pages don't describe a known delay or a fix for usage that doesn't update. Our suggestion: look again after a short while, and close and reopen the place you're reading it, whether that's the Usage page, the Claude Code session or the desktop app. If two places still disagree on the same account, go by Settings ▸ Usage in Claude and ask Anthropic's support.

## Seeing several accounts at once

If more than one account is the reason, it helps to see them side by side. [How to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares the ways to do that. cl_audit, our free Mac app, reads each profile's 5-hour and weekly limits from Anthropic with that profile's own Claude Code sign-in and shows them in the Dock, with an optional [menu bar icon per profile](/use-cases/claude-usage-menu-bar-mac/). It shows when it last read each profile, and **Refresh now** reads it again. It's an independent tool, not affiliated with Anthropic, and it reads the same figures Anthropic shows, so it can't fix a usage figure that's wrong at the source.
