---
title: "Claude failed to load usage data: causes and what to do"
description: "Claude failed to load usage data, or the usage endpoint is rate limited? What it means, how long it lasts and what to check while you wait."
h1: "Claude failed to load usage data: what it means and what to do"
mainKeyword: "claude failed to load usage data"
kind: how-to
published: 2026-12-17
updated: 2026-12-17
draft: true
author: n-uf
takeaways:
  - "When Claude fails to load usage data, the request for your plan limits didn't go through, most often because the usage endpoint is rate limited. Anthropic's docs say the message doesn't mean your work with Claude is limited."
  - "Claude Code's /usage then shows the last bars it loaded on this machine within the past 60 minutes, with a \"Showing last-known usage\" note. Press r to retry."
  - "A message such as \"rate limited until 3:14am\" means Claude Code can't fetch your limits again until that time. Pressing r earlier gives the same message."
  - "Check status.claude.com for an incident, /status for the account, and Settings ▸ Usage in Claude for your session and weekly figures."
  - "A usage limit message is a different thing: \"You've hit your session limit\" says your plan window is full and when it resets."
faq:
  - q: "What does \"Claude failed to load usage data\" mean?"
    a: "The request for your plan limits failed. Anthropic's Claude Code docs say this most often happens because the usage endpoint is rate limited. Your work with Claude isn't what's limited: only the usage readout is missing. Anthropic's pages don't use the exact words \"failed to load usage data\", so check which message you see."
  - q: "Does the usage error mean I hit my Claude limit?"
    a: "No. Anthropic's docs say a message such as \"rate limited until 3:14am\" means Claude Code can't fetch your plan limits again until then, not that your work is limited. A real limit reads \"You've hit your session limit\" or \"You've hit your weekly limit\", and the message gives the reset time."
  - q: "How long does the usage endpoint stay rate limited?"
    a: "Anthropic's pages give no general duration. When Claude Code knows when it can ask again, /usage says so, for example \"rate limited until 3:14am\", and pressing r before then returns the same message. Press r after that time for fresh data. Without a time in the message, retry later."
  - q: "Why does /usage say \"Showing last-known usage\"?"
    a: "The request for your plan limits failed, so Claude Code shows the last usage bars it loaded on this machine within the past 60 minutes, and the note says how long ago they were fetched. They are old numbers. Press r to retry: a successful retry replaces them with fresh data."
  - q: "How can I see my Claude usage while /usage is failing?"
    a: "Open Settings ▸ Usage in Claude, which Anthropic says shows your current session with the time remaining and your next weekly reset. Anthropic's pages don't say whether it shares the failing request, so treat it as a second place to look. status.claude.com shows whether Claude Code has an incident."
sources:
  - title: "Manage costs effectively, When the usage request fails (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs#when-the-usage-request-fails"
    checked: 2026-12-11
    supports: "When the request for plan limits fails, most often because the usage endpoint is rate limited, /usage shows the last bars loaded on this machine within 60 minutes with a Showing last-known usage note; r retries; rate limited until 3:14am means Claude Code can't fetch plan limits until then, not that work is limited; /usage runs the plan usage bars for subscribers."
    quote: "not that your work with Claude is limited"
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-11
    supports: "/status opens the Status tab showing version, model, account and connectivity and works while Claude is responding; /usage shows session cost, plan usage limits and activity stats; /usage runs immediately without interrupting a response."
  - title: "Error reference (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-11
    supports: "The error table lists You've hit your session limit, You've hit your weekly limit, Server is temporarily limiting requests and Request rejected (429) as separate entries; the exact string Failed to load usage data is not on the page."
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-11
    supports: "Settings > Usage shows the current session with time remaining and the next weekly reset."
  - title: "Customize your status line, Rate limit usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline#rate-limit-usage"
    checked: 2026-12-11
    supports: "For Pro, Max and Ultra subscribers the rate_limits object can contain a rolling five_hour window and a weekly seven_day window, each with used_percentage (0 to 100) and resets_at; it is only present after the first API response."
  - title: "Claude Status"
    url: "https://status.claude.com"
    checked: 2026-12-11
    supports: "Lists claude.ai, Claude Code, the Claude API and other components; updates by email, text message, Slack, Microsoft Teams, webhook, Atom and RSS."
  - title: "cl_audit README at v26.12.0 (n-uf): Numbers, Security"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/README.md"
    checked: 2026-12-11
    supports: "The background agent asks Anthropic's usage endpoint for every profile on its own interval and backs off when Anthropic is busy; Settings ▸ General shows Last read; the usage history is read from Claude Code's session files on the Mac."
related:
  - /blog/claude-usage-not-updating/
  - /blog/claude-usage-limit-reached/
  - /blog/claude-usage-limits/
  - /use-cases/claude-usage-limit-alerts/
---

Claude failed to load usage data usually means the request for your plan limits didn't go through, most often because the usage endpoint is rate limited. Your work with Claude isn't what's limited: only the readout is missing. Anthropic's Claude Code docs say as much, and they describe what `/usage` does until the request works again. The Claude facts below come from Anthropic's own pages, read on 11 December 2026.

## What "Claude failed to load usage data" means

People search for this problem in a few ways: "Claude failed to load usage data", "usage endpoint is rate limited", "Claude usage unavailable". Anthropic's Claude Code docs describe the case under the heading "When the usage request fails" on their costs page. That page says that when the request for your plan limits fails, the usual cause is a rate-limited usage endpoint.

One honest caveat. We couldn't find the exact words "failed to load usage data" on the costs page or in the error reference, so we can't promise your message is the case the docs describe. The wording "the usage endpoint is rate limited" is Anthropic's. If your message reads differently, or comes from an app or a status line rather than from Claude Code's own `/usage`, the cause may be another one, and [Claude usage not updating](/blog/claude-usage-not-updating/) goes through the usual suspects.

Rate limited here is about the request for your numbers. It isn't your plan's usage limit. Anthropic's pages don't say what triggers it, so we won't guess.

## What /usage shows while the request fails

Claude Code doesn't leave you with a blank screen if it has seen your limits recently. Anthropic's costs page says:

- **With a snapshot from the past 60 minutes,** `/usage` shows the last usage bars it loaded on this machine, with a `Showing last-known usage` note that says how long ago the data was fetched.
- **Without one,** it reports that the usage endpoint is rate limited.
- **Either way,** it offers a retry: press `r`. A successful retry replaces the last-known bars with fresh data.

Those bars are old numbers. They were true when Claude Code loaded them, and your limits may have moved since. Treat them as a rough guide and read the "how long ago" in the note.

The same page adds a detail for older installs: before v2.1.208, a rate-limited request in a session that hadn't loaded usage yet always showed the error with no bars. `claude --version` shows which version you run. Anthropic's commands page says `/usage` runs immediately without interrupting a response, so you can try it while Claude is working.

## How long it lasts

Anthropic's pages give no general duration, and we won't invent one. What they do say is what the message tells you. A line such as `rate limited until 3:14am` in `/usage` means Claude Code can't fetch your plan limits again until then. If you press `r` earlier, expect the same message; press `r` after that time for fresh data.

Say you see that line at 2:50am. There's nothing to fix and no reason to stop working: wait until 3:14, press `r`, and the last-known bars give way to fresh ones. So the practical answer is in the message itself. If it names a time, wait for it. If it names none, retry now and then, and look at the checks below.

## What to check meanwhile

1. **status.claude.com.** It lists claude.ai, the Claude API, Claude Code and other components, and says whether anything is open. You can subscribe by email, text message, Slack, Microsoft Teams, webhook, Atom or RSS. An incident on Claude Code would explain more than your own setup does.
2. **`/status` in Claude Code.** Anthropic's commands page says it opens the Status tab with the version, model, account and connectivity. Check that the account is the one you expect.
3. **Settings ▸ Usage in Claude.** Anthropic's usage-limits page says it shows your current session with the time remaining and your next weekly reset. Anthropic's pages don't say whether it depends on the same request that failed, so use it as a second place to look rather than a guarantee.
4. **Your version.** `claude --version`, then update if you're on something older than v2.1.208 and see the no-bars error.
5. **Another try later.** The message tells you when retrying can work.

## A status line as another readout

If you run a custom status line, Anthropic's status line docs say it can show your plan usage. For Pro, Max and Ultra subscribers, its `rate_limits` object can hold a rolling `five_hour` window and a weekly `seven_day` window, each with a `used_percentage` from 0 to 100 and the `resets_at` time. The object is only there after the first API response in a session. The docs don't say whether it depends on the request that fails in `/usage`, so don't count on it as a sure way round the problem; it's one more place to look. {{live:/blog/claude-code-usage-statusline/}}[Claude Code usage statusline](/blog/claude-code-usage-statusline/) walks through setting one up.{{/live}}

## Is it the same as hitting your limit?

No, and the wording tells them apart. Anthropic's error reference lists the usage limit messages as entries of their own, next to "Server is temporarily limiting requests" and "Request rejected (429)".

| What you see | What it says | Does it stop your work? |
|---|---|---|
| `rate limited until 3:14am` in `/usage` | Claude Code can't fetch your plan limits until then | No |
| `Showing last-known usage` | The bars are the last ones loaded in the past 60 minutes | No |
| `You've hit your session limit` or `You've hit your weekly limit` | A plan window is full; the message shows when it resets | Yes, until the reset (or usage credits, if you've turned them on) |
| `You've hit your Opus limit` or `You've hit your Sonnet limit` | One model family's limit is full | Only for that model; switching with `/model` keeps you working |

If the message is about a limit, [Claude usage limit reached](/blog/claude-usage-limit-reached/) goes through each one. {{live:/blog/claude-usage-api/}}If you're after the API side, with the 429 and the "rate limited until" wording, [the Claude usage API](/blog/claude-usage-api/) covers it.{{/live}}

## If you watch your limits in a Mac app

An app that reads your limits can run into a busy service too. cl_audit is our free Mac app for that. Its background agent asks Anthropic's usage endpoint for every profile on its own interval and, per its README, backs off when Anthropic is busy. Settings ▸ General shows **Last read**, and **Refresh now** in a profile's menu asks again. Its usage history doesn't depend on that request: it comes from Claude Code's session files on your Mac, so the charts of tokens per day, project and model stay available. Only the limits come from Anthropic.

It can't make Anthropic's service answer, and it isn't a fix for a failed request. What it adds is a second place to see the limits across profiles, and [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) when a limit fills and again when it's back. cl_audit is an independent tool, not affiliated with Anthropic; [install cl_audit](/install/) if you want to try it. [How to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares it with the other ways.

## If Claude failed to load usage data and it keeps happening

Anthropic's pages describe no fix beyond waiting and retrying. A failed readout is also one of several ways Claude usage can look wrong. The rest, from the wrong account to an API key taking over, are in [Claude usage not updating](/blog/claude-usage-not-updating/). For the limits themselves, and what counts toward them, see [Claude usage limits](/blog/claude-usage-limits/).
