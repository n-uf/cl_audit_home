---
title: "Claude usage API: what Anthropic offers and what it covers"
description: "Is there a Claude usage API? Anthropic's Usage and Cost Analytics API for organizations, Claude Code analytics, and what exists for a Pro or Max plan."
h1: "Claude usage API: what Anthropic offers and what it covers"
mainKeyword: "claude usage api"
kind: what-is
published: 2026-12-19
updated: 2026-12-19
draft: true
author: n-uf
takeaways:
  - "Yes, for organizations: Anthropic's Usage and Cost Analytics API returns token counts, request counts and cost in USD by model, workspace, API key and more. It needs an Admin API key."
  - "The Admin API isn't available to organizations on the claude.ai Team plan or to individual Claude Console accounts. A Console account has to set up an organization first."
  - "The Claude Code Analytics API reports daily per-user Claude Code metrics for Claude Console organizations: sessions, lines, commits, pull requests, tool acceptance and estimated cost by model."
  - "For a Pro or Max plan's session and weekly limits, the pages we read describe no public API. You read them in Settings ▸ Usage, with /usage in Claude Code, or in a status line script."
  - "A 429 from the Messages API is a rate limit, with a retry-after header. A 429 from the monthly spend cap has none. A \"rate limited until\" line in /usage means Claude Code can't fetch your plan limits for now, not that your work is limited."
faq:
  - q: "Is there a Claude usage API?"
    a: "Yes, for organizations. The Usage and Cost Analytics API (beta) reports token usage and cost by model, workspace, API key and more, for Claude Console and Claude Enterprise organizations, using an Admin API key or a scoped key. For an individual Pro or Max plan's limits, the Anthropic docs we read describe no public API."
  - q: "How do I get a Claude usage API key?"
    a: "For a Claude Console organization, an organization admin creates an Admin API key on the Admin keys page of the Console; it starts with sk-ant-admin01-. A Claude Enterprise organization's primary owner creates a key with the read:analytics scope in claude.ai. An individual Console account must first set up an organization."
  - q: "Can I get my Claude Pro or Max usage through an API?"
    a: "The Anthropic docs we read describe no API for plan limits. The numbers are in Settings ▸ Usage on claude.ai, in /usage in Claude Code, and, in a status line script, in the rate_limits fields Claude Code passes to it on Pro, Max and Ultra."
  - q: "How fresh is the data from the Claude usage API?"
    a: "The Usage and Cost Analytics API says data typically refreshes within 4 hours of the usage and can take up to 24 hours. Every response carries a data_refreshed_at time, and values can be revised until about 7 days after the month ends. The Claude Code Analytics API says up to a 1-hour delay."
  - q: "What is the rate limit on the Claude usage API?"
    a: "For the Analytics APIs, Anthropic says rate limits apply to the organization rather than to each key, with a default of 60 requests per minute across all endpoints in that API. The Messages API has its own limits by usage tier, measured in requests, input tokens and output tokens per minute."
sources:
  - title: "Usage and Cost Analytics API (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api"
    checked: 2026-11-30
  - title: "Usage and Cost API, legacy (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/usage-cost-api"
    checked: 2026-11-30
  - title: "Claude Code Analytics API (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/claude-code-analytics-api"
    checked: 2026-11-30
  - title: "Analytics APIs (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/analytics-api"
    checked: 2026-11-30
  - title: "Create an Admin API key (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/admin-api-keys"
    checked: 2026-11-30
  - title: "Admin API, Availability (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/admin-api"
    checked: 2026-11-30
  - title: "Rate Limits API (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/rate-limits-api"
    checked: 2026-11-30
  - title: "Spend Limits API (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/spend-limits-api"
    checked: 2026-11-30
  - title: "Rate limits (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/api/rate-limits"
    checked: 2026-11-30
  - title: "Manage costs effectively (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Customize your status line, rate limit usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/claude-console-vs-claude-ai/
  - /blog/check-claude-usage-mac/
  - /blog/ccusage-alternative/
  - /blog/claude-spend-limit/
---

There is a Claude usage API, but only for organizations. Anthropic's Usage and Cost Analytics API returns token counts, request counts and cost in USD by model, workspace, API key and more, and it takes an Admin API key. A Claude Code Analytics API reports daily Claude Code metrics per user. For a single Pro or Max plan's session and weekly limits, the Anthropic pages we read describe no public API; those numbers are in Settings ▸ Usage and in `/usage` in Claude Code.

Everything below comes from Anthropic's docs, read on 30 November 2026 and listed at the end. Several of these APIs are in beta or marked legacy, so check the page before you build on one. cl_audit is our tool, independent of Anthropic, and it comes in near the end.

## Which Claude usage APIs does Anthropic document?

| API | What it reports | Who can use it |
|---|---|---|
| Usage and Cost Analytics API (beta) | Token and request counts, and cost in USD, grouped by model, workspace, API key, actor and more | Claude Console and Claude Enterprise organizations |
| Usage and Cost API (legacy) | Usage and cost reports; still supported, but Anthropic says to use the Analytics version for new work | Same keys as above |
| Claude Code Analytics API | Daily Claude Code metrics per user, with token counts and estimated cost by model | Claude Console organizations, with an Admin API key |
| Claude Enterprise Analytics API | Engagement, adoption and cost data across Claude products | Claude Enterprise organizations, with an Analytics API key |
| Rate Limits API | Your organization's configured API rate limits, which you can also set per workspace | Admin API credentials |
| Spend Limits API | Per-member spend limits and increase requests | Claude Enterprise only |
| `usage` in a Messages API response | The tokens that request used | Any API caller |

The Messages API row is the odd one: it isn't a reporting API, but it's where per-request token counts come from. Anthropic's token counting page says that for requests that use server tools or MCP servers, the response's `usage` object reports the tokens used.

## Who can call them, and with what key?

Mostly organizations, and that's the catch. Anthropic's Admin API page says it is available to Claude Console and Claude Enterprise organizations. It isn't available to organizations on the claude.ai Team plan or to individual Console accounts. An individual Console account must first set up an organization on the Organization page of the Console.

For a Console organization, an organization admin opens the **Admin keys** page in the Console, clicks **Create admin key**, names it, picks an expiration and copies the secret, which starts with `sk-ant-admin01-`. It's shown once. Anthropic recommends a secrets manager, and, where you can, a Workload Identity Federation rule instead of a long-lived key.

A Claude Enterprise organization uses a key created in claude.ai. For analytics it's an Analytics API key with the `read:analytics` scope, which the primary owner creates after the Analytics API is enabled. An Admin API key can't call the Claude Enterprise Analytics API.

A workspace API key doesn't work for the Admin API endpoints. So the key your app uses to call Claude won't do for a Claude usage API key; you need the admin one.

## What does the Usage and Cost Analytics API return?

Two endpoints, per Anthropic's page: `GET /v1/organizations/analytics/usage` for token counts and request counts, and `GET /v1/organizations/analytics/cost` for cost in USD. For Console organizations the data is similar to what the Console's Usage and Cost pages show. This is the page's own quick start, for a week of daily usage by model:

```bash
curl --globoff "https://api.anthropic.com/v1/organizations/analytics/usage?\
starting_at=2026-09-01T00:00:00Z&\
ending_at=2026-09-08T00:00:00Z&\
time_bucket_width=1d&\
group_by[]=model&\
limit=10" \
  -H "anthropic-version: 2026-10-21" \
  -H "anthropic-beta: analytics-usage-cost-2026-08-24" \
  -H "x-api-key: $ANTHROPIC_API_KEY"
```

How results are shaped, from the same page:

- **Grouping.** `group_by[]` takes up to five dimensions, such as `model`, workspace, API key, service tier or `actor`, the user, service account or key behind a request. A dimension you don't group by is `null`.
- **Time.** `time_bucket_width` is `1m`, `1h` or `1d`, in UTC. A request must start on or after 1 January 2026 and within the last 365 days, and can span at most 31 days.
- **Filters and ranking.** Most dimensions have a list filter such as `models[]=claude-opus-5-5`, and rows rank by tokens, requests or cost.
- **Freshness.** Every response has a `data_refreshed_at` time, and usage after it is missing or partial. Data typically refreshes within 4 hours and can take up to 24. Values can change until about 7 days after the month ends, so for final totals query only months that ended at least a week ago.

To get per-user cost for Claude Code, the page says to call the cost endpoint with `products[]=claude_code&group_by[]=actor`. It's a beta, so it needs the `anthropic-beta` header shown above and an `anthropic-version` header on every request; the SDK and the `ant` CLI send both for you.

## The Claude Code Analytics API

For Claude Code specifically, Console organizations have a separate Admin API endpoint, `/v1/organizations/usage_report/claude_code`. Anthropic's page says it returns daily aggregated metrics, one day per request, set by `starting_at`:

- **Per actor and day:** sessions, lines of code added and removed, commits and pull requests made through Claude Code.
- **Tool actions:** accepted and rejected proposals for the Edit, MultiEdit, Write and NotebookEdit tools.
- **By model:** input, output, cache read and cache creation tokens, and the estimated cost in cents.

It's free for Console organizations. Data typically appears within an hour of the activity, and the page says it can't return real-time metrics; for that it points to the OpenTelemetry integration. It covers only usage authenticated against your Console organization, and Claude Enterprise organizations use their own Analytics API instead.

## What about a Pro or Max plan?

This is the part people usually search for, and the pages we read are silent on an API for it. The Admin APIs above are for organizations with a Console or Enterprise key. A person on Pro, Max or Ultra gets the numbers three ways:

1. **Settings ▸ Usage** on claude.ai, which shows **Current session** and your next weekly reset.
2. **`/usage` in Claude Code**, with plan usage bars and a breakdown of what counts against them. Anthropic's costs page notes that the figures are approximate and computed from local session history on the machine.
3. **A status line script.** Claude Code passes `rate_limits.five_hour` and `rate_limits.seven_day` (with `used_percentage` and `resets_at`) to the script on Pro, Max and Ultra, after the first API response in a session. Either window can be absent. The [Claude Code status line](/blog/claude-code-status-line/) guide has a working script.

A scripted run can also return its own usage: Anthropic says `claude -p` with `--output-format json` captures the result, session ID, usage and cost of that run.

On a Mac, [how to check Claude usage](/blog/check-claude-usage-mac/) goes through the official places first. cl_audit is one more: a free [Claude usage tracker](/) for macOS that reads each profile's 5-hour and weekly limits from Anthropic with that profile's Claude Code sign-in, and shows them in the Dock and on a dashboard. It's an app, not an API. Its README says plainly that the source it reads may change, and that Claude's own Settings ▸ Usage page and `/usage` are the figures to rely on. For token totals by day, project and model it reads Claude Code's session files on your Mac instead ([Claude Code usage history](/use-cases/claude-code-usage-history/) shows the charts); [cl_audit vs ccusage](/blog/ccusage-alternative/) compares that with the terminal tool.

## Claude usage API: 429 and rate limits

Three different 429s sit under this heading, and the fix for each is different.

**A rate limit on the Messages API.** Anthropic's rate-limits page says limits are set by usage tier at the organization level, measured in requests, input tokens and output tokens per minute for each model class, and enforced with a token bucket. Exceed one and you get a 429 describing which limit. When there's a `retry-after` header, wait that many seconds. A sharp jump in usage can also cause 429s, because of ramp limits. The `anthropic-ratelimit-*` response headers show the limit, what remains and when it resets. The Console's Usage page charts rate-limit headroom, and the Rate Limits API reads the same limits from code.

**The monthly spend cap.** Each of the Start, Build and Scale tiers has one. Reaching it returns a 429 with the error code `enforced_spend_limit_reached` and no `retry-after`, so retrying fails until access resumes at 00:00 UTC on the first of the month. [Which spend limit you hit](/blog/claude-spend-limit/) covers it in full, and [Claude usage credits](/blog/claude-usage-credits/) explains the plan-side spend that a limit caps.

**"Rate limited until" in `/usage`.** This one isn't your work being limited. Anthropic's costs page says that a message such as `rate limited until 3:14am` in `/usage` means Claude Code can't fetch your plan limits again until then, not that your work with Claude is limited. Until then `/usage` can show the last usage bars it loaded within the past 60 minutes. Press `r` after the time shown.

As for the analytics endpoints themselves, Anthropic's Analytics APIs page says rate limits apply to the organization rather than each key, with a default of 60 requests per minute across all endpoints in that API, adjustable through your account team. Since the data refreshes every few hours, polling faster won't show more.

## Which one do you need?

If you run an API organization and want spend by key or workspace, use the Usage and Cost Analytics API, or the Console's Cost page. If you want what your developers did with Claude Code, use the Claude Code Analytics API. Which of these a Console account fits is a question about the account, and [Claude Console vs Claude AI](/blog/claude-console-vs-claude-ai/) sets that out. And if it's your own plan's limits you want, on a Mac, the answer is the status line or an app. [Download cl_audit](/install/) if you'd rather have them in the Dock; it needs Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
