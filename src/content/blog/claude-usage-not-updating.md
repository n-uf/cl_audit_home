---
title: "Claude usage not updating or not showing: what to check"
description: "Claude usage not updating, or not showing at all? Check the account, an API key, the status line's refresh, and usage credits, in that order."
h1: "Claude usage not updating or not showing? What to check"
mainKeyword: "claude usage not updating"
kind: how-to
published: 2026-12-03
updated: 2026-12-19
draft: false
author: n-uf
takeaways:
  - "When Claude usage seems stuck, first check you're looking at the right account: Claude Code keeps its own sign-in, and /status shows which one it uses."
  - "An ANTHROPIC_API_KEY in your environment makes Claude Code bill the API instead of your plan, so the plan's usage doesn't move."
  - "A custom status line updates on events, not on a clock: it can go quiet while a session is idle, and its rate_limits appear only after the first reply in a session."
  - "With usage credits on, a full plan limit stays full while you keep working, and on Pro, Fable runs on credits from the start; /usage shows a usage-credits row while credits are on."
  - "When Claude Code can't load usage data, the usage endpoint is most often rate limited. /usage shows the last bars from the past 60 minutes, and a limit message is a different thing."
faq:
  - q: "Why is my Claude usage not updating?"
    a: "Check the account: Claude Code has its own sign-in, and on a different account than the Claude app it shows different usage. Then look for an ANTHROPIC_API_KEY, which makes Claude Code bill the API instead of your plan. A custom status line can look stuck: it updates on events and may go quiet in an idle session."
  - q: "What does \"Claude failed to load usage data\" mean?"
    a: "The request for your plan limits failed. Anthropic's Claude Code docs say this most often happens because the usage endpoint is rate limited. Your work with Claude isn't what's limited: only the usage readout is missing. Anthropic's pages don't use the exact words \"failed to load usage data\", so check which message you see."
  - q: "How long does the usage endpoint stay rate limited?"
    a: "Anthropic's pages give no general duration. When Claude Code knows when it can ask again, /usage says so, for example \"rate limited until 3:14am\", and pressing r before then returns the same message. Press r after that time for fresh data. Without a time in the message, retry later."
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
  - title: "Manage costs effectively, When the usage request fails (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs#when-the-usage-request-fails"
    checked: 2026-12-11
    supports: "When the request for plan limits fails, most often because the usage endpoint is rate limited, /usage shows the last bars loaded on this machine within 60 minutes with a Showing last-known usage note; r retries; rate limited until 3:14am means Claude Code can't fetch plan limits until then, not that work is limited."
    quote: "not that your work with Claude is limited"
  - title: "Error reference (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-11
    supports: "The error table lists You've hit your session limit, You've hit your weekly limit, Server is temporarily limiting requests and Request rejected (429) as separate entries; the exact string Failed to load usage data is not on the page."
  - title: "Claude Status"
    url: "https://status.claude.com"
    checked: 2026-12-11
    supports: "Lists claude.ai, Claude Code, the Claude API and other components; updates by email, text message, Slack, Microsoft Teams, webhook, Atom and RSS."
  - title: "cl_audit README at v26.12.1 (n-uf/cl_audit): Old numbers, and when Claude has a problem"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md#old-numbers-and-when-claude-has-a-problem"
    checked: 2026-12-19
    supports: "A failed read is retried through Claude Code's own numbers; after a busy answer (429) the next try waits Refresh every plus 2 minutes, doubling, at most 10 minutes; numbers older than three reads and 30 minutes are hatched and dated."
related:
  - /blog/check-claude-usage-mac/
  - /blog/claude-usage-limits/
  - /blog/claude-code-multiple-accounts/
  - /use-cases/claude-usage-menu-bar-mac/
---

Claude usage not updating, or not showing at all, can come down to one of five things: you're looking at a different account than the one you're using, an API key is quietly taking over from your plan, a status line that only refreshes on events, usage credits carrying you past a full limit, or a failed request for your usage data. Anthropic's pages don't describe a delay in Settings ▸ Usage itself, so work through these first. The Claude facts below come from Anthropic's help and docs pages, read on 3 December 2026 (11 December for the failed request).

## Where Claude usage shows

There are three places, and they read the same plan usage:

- **Settings ▸ Usage** in Claude, on the web or in the desktop app. Anthropic's usage-limits page says it shows your current session with the time remaining, and your next weekly reset.
- **`/usage`** in Claude Code. For subscribers, Anthropic's costs page says it shows plan usage bars, activity stats and a breakdown of usage. Claude Code runs it immediately, without interrupting a response.
- **The usage ring** in the desktop app, in the row under the prompt box. Anthropic says clicking it shows your plan usage, which is shared across all your Claude Code surfaces.

Anthropic also says claude.ai, Claude Code and Claude Desktop count toward the same limit ([Claude usage limits](/blog/claude-usage-limits/) explains how the limits work). So if one of these moves and another doesn't, check the account first.

## 1. Claude usage not updating? Check the account

Claude Code keeps its own sign-in. It can be on a different account than the Claude app, for example a personal plan in one and a [Team seat](/blog/claude-team-and-personal-account/) in the other, and then the two show different usage, each correct for its own account.

Run `/status` in Claude Code to see the account it uses, and compare it with the account in the Claude app's Settings. If you use more than one Claude Code folder through `CLAUDE_CONFIG_DIR`, each folder has its own sign-in too. [Using more than one account in Claude Code](/blog/claude-code-multiple-accounts/) covers how to change it.

## 2. Check for an API key

This is a cause that makes plan usage stand still while you work. Anthropic's help page says Claude Code prioritizes environment variable API keys over authenticated subscriptions. With `ANTHROPIC_API_KEY` set, Claude Code uses that key instead of your plan, and you're charged API pay-as-you-go rates on the key's account. Your plan's usage doesn't move, because you're not using it.

In `/usage`, Anthropic's costs page says the Session block shows API token usage and is intended for API users. To check, run `/status`, which Anthropic says shows your current authentication method. To stop it for the current shell, run `unset ANTHROPIC_API_KEY`, and remove the line that sets it from your shell profile, such as `~/.zshrc`, to stop it for good. Our note, not Anthropic's: a tool such as direnv can export a key in one project folder, which brings the problem back only there; `env | grep ANTHROPIC` in that shell shows it.

## 3. If it's a status line that looks stuck

A custom status line gets plan usage through its `rate_limits` fields, and Anthropic's status line page lists a few reasons it can look frozen:

- **It updates on events, not on a clock.** New output from Claude and `/compact` finishing, for example, trigger it, and the page says the event-driven triggers can go quiet when the main session is idle. Set `refreshInterval` to re-run your command on a timer.
- **It needs a first reply.** `rate_limits` appears only after the first API response in a session, so a fresh session shows nothing until Claude answers once.
- **It's only for subscribers.** The fields appear for Pro, Max and Ultra plans, or behind a Claude apps gateway that sets a spend limit. With an API key, there's nothing to show.
- **Windows drop at their reset.** Claude Code drops a window once its `resets_at` time passes, so a value may disappear after a reset.

A status line that shows usage, step by step, is in [the Claude Code status line guide](/blog/claude-code-status-line/).

## 4. If you're working on usage credits

With usage credits on, a full limit doesn't stop you: your requests switch to credits at standard API rates. The plan's limit is already full and stays so until it resets, so there's nothing more for its bar to show. The message says when it comes back: “Now using credits. Your plan limit resets [day] at [time]”.

Credits can also be in use while your limits still have room. Anthropic's Fable page says that on Pro and on standard Team seats, Fable models aren't included in the plan's usage limits and run on usage credits instead, so working with Fable there doesn't move the plan's bars at all.

Anthropic's error-messages page adds that the approaching-limit warning may still be showing at the moment your usage switches to credits. In Claude Code, `/usage` shows a usage-credits row while credits are on. The messages you may see while credits are in use are listed in [our usage credits guide](/blog/claude-usage-credits/#messages-you-may-see).

## 5. Claude failed to load usage data

Anthropic's Claude Code docs describe this case under "When the usage request fails" on their costs page: when the request for your plan limits fails, the usual cause is a rate-limited usage endpoint. Rate limited here is about the request for your numbers, not your plan's usage limit, and Anthropic's pages don't say what triggers it.

One caveat. We couldn't find the exact words "failed to load usage data" on the costs page or in the error reference, so we can't promise your message is the case the docs describe. If an app or a status line shows your usage as unavailable rather than Claude Code's own `/usage`, the cause may be one of the four above.

What `/usage` shows while the request fails, from Anthropic's costs page:

- **With a snapshot from the past 60 minutes,** it shows the last usage bars it loaded on this machine, with a `Showing last-known usage` note that says how long ago the data was fetched. Those are old numbers: read the "how long ago".
- **Without one,** it reports that the usage endpoint is rate limited.
- **Either way,** press `r` to retry. A successful retry replaces the last-known bars with fresh data.

Anthropic's pages give no general duration. A line such as `rate limited until 3:14am` means Claude Code can't fetch your plan limits again until then, and pressing `r` earlier returns the same message. Say you see it at 2:50am: there's nothing to fix and no reason to stop working. Wait until 3:14, press `r`, and the last-known bars give way to fresh ones. If the message names no time, retry now and then. Before Claude Code v2.1.208, a rate-limited request in a session that hadn't loaded usage yet always showed the error with no bars; `claude --version` shows yours.

Meanwhile, check status.claude.com, which lists claude.ai, the Claude API and Claude Code and says whether anything is open, then `/status` for the account, and Settings ▸ Usage in Claude as a second place to look. Anthropic's pages don't say whether Settings ▸ Usage depends on the request that failed.

It isn't the same as hitting your limit, and the wording tells them apart:

| What you see | What it says | Does it stop your work? |
|---|---|---|
| `rate limited until 3:14am` in `/usage` | Claude Code can't fetch your plan limits until then | No |
| `Showing last-known usage` | The bars are the last ones loaded in the past 60 minutes | No |
| `You've hit your session limit` or `You've hit your weekly limit` | A plan window is full; the message shows when it resets | Yes, until the reset (or usage credits, if you've turned them on) |
| `You've hit your Opus limit` or `You've hit your Sonnet limit` | One model family's limit is full | Only for that model; switching with `/model` keeps you working |

If the message is about a limit, [Claude usage limit reached](/blog/claude-usage-limit-reached/) goes through each one.

## Claude usage still not updating?

Anthropic's pages don't describe a known delay or a fix for usage that doesn't update. Our suggestion: look again after a short while, and close and reopen the place you're reading it, whether that's the Usage page, the Claude Code session or the desktop app. If two places still disagree on the same account, go by Settings ▸ Usage in Claude and ask Anthropic's support.

## What cl_audit does when a read fails

If more than one account is the reason, it helps to see them side by side ([running several accounts on one Mac](/use-cases/multiple-claude-accounts/) shows how); [how to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares the ways. cl_audit, our free Mac app, reads each profile's 5-hour and weekly limits from Anthropic with that profile's own Claude Code sign-in, and it can't fix a usage figure that's wrong at the source. Its README at v26.12.1 describes how it behaves when Anthropic's usage service is busy:

- **A failed read goes to Claude Code.** When a read fails (the usage service turns it away because it is busy, answers with a server error or something cl_audit can't read, or the connection fails or times out), cl_audit asks Claude Code, signed in to the same profile, for the same numbers right away. The Refresh key's tip in the Dock icon's panel says "numbers from Claude Code" when they came this way. Only if Claude Code has nothing either does the failure stand.
- **A busy answer (429) backs off.** The next try waits the profile's Refresh every plus 2 minutes, doubling each time, at most 10 minutes in all. After any other failure the next try comes at the next read.
- **Fresh numbers say when they were read** ("Updated 14:02"), and a refresh that failed while the numbers are still recent says so under the bars ("Last refresh failed: usage service busy · next try in 2 min").
- **Old numbers are said plainly.** Once a profile's numbers are older than three of its reads (and at least 30 minutes), their bars are hatched and the percents dimmed, with an amber line saying when they're from and why. The menu bar icon swaps its bars for a warning triangle and the age, such as "WORK ⚠ 48m".
- **When Claude has a problem,** and Claude Code, claude.ai or the Claude API has an open incident on status.claude.com, a small amber dot (red for an outage) sits on each profile's menu bar icon and card, with one line saying what it is. Settings ▸ General ▸ Privacy ▸ Show Claude's status problems turns it off.

**Refresh now** in a profile's menu reads again at once, and Settings ▸ General shows Last read. The alerts it sends about a limit come from the same reads, and [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) lists them. cl_audit is an independent tool, not affiliated with Anthropic.
