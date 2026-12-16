---
title: "Claude Code token usage: how to see it and count it"
description: "See your Claude Code token usage: /usage, /context, the status line and ccusage, plus how to count the tokens in a prompt before you send it."
h1: "Claude Code token usage: how to see it and count it"
mainKeyword: "claude code token usage"
kind: how-to
published: 2026-12-16
updated: 2026-12-16
draft: false
author: n-uf
takeaways:
  - "Run /usage in Claude Code and read the Session block: the tokens for this session by model, and an estimated cost at list prices. It resets when /clear starts a new session."
  - "The token count beside the spinner is a live, approximate count of the output the current turn has produced, nothing else. /context shows how full the context window is."
  - "A status line script gets the context window's token counts and used percentage as JSON, so the numbers can stay on screen."
  - "For per-day and per-model totals you need to read the session files: ccusage in the terminal, or the usage history in cl_audit's dashboard. They count tokens differently, so their totals won't match."
  - "To count the tokens in a prompt before sending, Anthropic's token counting endpoint takes the same input as a message and returns the input tokens. It's an API feature, free to use, and an estimate."
faq:
  - q: "How do I check Claude Code token usage?"
    a: "Run /usage at the Claude Code prompt. The Session heading lists this session's tokens by model, with an estimated cost. On a Pro, Max or Ultra plan, the same screen also shows plan usage bars and a breakdown of what counts against your limits. /cost and /stats are aliases."
  - q: "What does the number beside Claude Code's spinner mean?"
    a: "It's a live, approximate count of the output tokens the current turn has produced so far, such as ↓ 5.5k tokens. It leaves out what Claude Code sends to the model, so your prompt and history don't move it, and it resets at the start of each turn."
  - q: "How many tokens does Claude Code use per day?"
    a: "Anthropic publishes no token average. Its costs page gives a cost figure instead: around $13 per developer per active day across enterprise deployments, below $30 per active day for 90% of users. Your own number is in your session files, which ccusage and cl_audit's usage history read."
  - q: "Is there a Claude Code token counter for a prompt?"
    a: "Anthropic's token counting endpoint counts the input tokens in a message before you send it. It needs an API key, is free to use and has its own rate limits, and the count is an estimate. Newer models use a tokenizer that produces about 30% more tokens, so count against the model you'll use."
  - q: "Why does Claude Code token usage climb in a long session?"
    a: "Claude Code sends your whole conversation with every request, and each tool use sends another request carrying its results. Prompt caching makes re-reading cheaper but not free. Cache misses after a break, scheduled tasks and subagents add requests of their own."
sources:
  - title: "Manage costs effectively, Track your costs (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Commands, /usage and /context (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-30
  - title: "Customize your status line, Available data (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-11-30
  - title: "Monitoring, OpenTelemetry (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/monitoring-usage"
    checked: 2026-11-30
  - title: "Token counting (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/build-with-claude/token-counting"
    checked: 2026-11-30
  - title: "ccusage README (github.com/ccusage/ccusage)"
    url: "https://github.com/ccusage/ccusage"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Usage history"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit source at v26.11.89, Sources/StatsView.swift (what the token total counts)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/Sources/StatsView.swift#L112"
    checked: 2026-11-30
    supports: "The usage history's tokens chart is labelled input + cache writes + output, with cache reads not counted."
    quote: "input + cache writes + output · cache reads not counted"
related:
  - /use-cases/claude-code-usage-history/
  - /blog/ccusage-alternative/
  - /blog/claude-code-status-line/
  - /blog/claude-code-cost-tracker/
---

For Claude Code token usage, type `/usage` and read the Session block: this session's tokens by model, with an estimated cost. That covers the session you're in. The count beside the spinner shows the turn in progress, `/context` shows how full the context window is, and a status line script can keep the numbers on screen. For totals by day and model you have to read the session files, which is what ccusage and cl_audit do. To count a prompt's tokens before you send it, Anthropic has a separate API endpoint.

Everything about Claude Code below comes from Anthropic's docs, read on 30 November 2026 and listed at the end. cl_audit is our tool, independent of Anthropic.

## How do you see Claude Code token usage?

Anthropic's costs page puts it first: run `/usage` at the Claude Code prompt and look under the **Session** heading. Its example looks like this:

```text
Estimated cost:        $0.55
Total duration (API):  6m 20s
Total duration (wall): 6h 33m 10s
Total code changes:    0 lines added, 0 lines removed
Usage by model:
   claude-sonnet-4-6:  1.2k input, 5.3k output, 940.0k cache read, 50.0k cache write ($0.55)
```

The tokens are on the "Usage by model" lines, split four ways: input, output, cache read and cache write. In Anthropic's example the cache reads are by far the largest number. The dollar figure is computed locally from those counts at list price, so treat it as an estimate. These totals reset when `/clear` starts a new session. `/cost` and `/stats` are aliases for the same command, and `/stats` opens on the Stats tab.

Two things depend on how you pay.

**On a Pro, Max or Ultra plan,** Anthropic says the Session block is meant for API users, and the cost in it isn't relevant for billing because use is included in your subscription. You see the same screen plus plan usage bars, activity stats and a breakdown of what counts against your plan limits: usage attributed to skills, subagents, plugins and individual MCP servers, each as a percentage of the total, with recommendations. Press `d` or `w` to switch between 24 hours and 7 days. Those figures are percentages, not token counts, and they're computed from local session history on this machine, so usage from other devices or claude.ai isn't included.

**On the API,** `/usage` is the running total for the session, and the Console's Usage and Cost pages are the record. {{live:/blog/claude-code-cost-per-month/}}What the tokens cost is in [Claude Code cost per month](/blog/claude-code-cost-per-month/).{{/live}}

After the first response, the Session block also gets a `Prompt cache (main)` line: the number of requests, the share of input tokens served from cache, cache misses, and whether the cache is warm. If you want the cost angle, [the Claude Code cost tracker](/blog/claude-code-cost-tracker/) compares the ways to get an estimate.

## What is the count beside the spinner?

While Claude works, the line beside the spinner can end with an elapsed time and a token count, as in `Deciphering… (10m 27s · ↓ 5.5k tokens)`. Anthropic's costs page says it's a live, approximate count of the output the current turn has produced so far: the text and tool calls Claude streams back, its thinking, and the output of foreground subagents.

It leaves out what Claude Code sends to the model, so your prompt, the history and the rest of your context don't move it. It resets at the start of each turn and when Claude Code compacts the conversation, and it stays hidden until output starts, when the row is too narrow, and in screen reader mode. It won't match `/usage`, which adds up the whole session. So a big number beside the spinner doesn't mean a big session, and a small one doesn't mean a small context.

## What does /context show?

`/context` answers a different question: not what you've used, but what's in the window right now. Anthropic's commands page says it visualizes current context usage as a colored grid, with optimization suggestions for context-heavy tools and memory bloat, and capacity warnings. When the conversation exceeds the context window, it shows by how much and which command frees space. In fullscreen mode the per-item breakdown collapses; pass `all` to expand it.

Use `/context` when a session feels slow or expensive. If CLAUDE.md, MCP servers or old tool results fill the grid, `/clear` or `/compact` does more than a shorter prompt would.

## Claude Code token usage in the status line

A status line shows numbers all the time, not when you ask. Claude Code hands the script a JSON object, and Anthropic's status line page lists its `context_window` fields:

| Field | What it holds |
|---|---|
| `context_window.total_input_tokens`, `total_output_tokens` | Tokens currently in the context window, from the most recent API response; input includes cache reads and writes |
| `context_window.context_window_size` | The maximum size in tokens |
| `context_window.used_percentage` | Percentage of the window used, calculated from input tokens only |
| `context_window.current_usage` | The last call's tokens by kind: input, output, cache creation, cache read |

The page's shortest example puts the percentage next to the model name:

```json
{
  "statusLine": {
    "type": "command",
    "command": "jq -r '\"[\\(.model.display_name)] \\(.context_window.used_percentage // 0)% context\"'"
  }
}
```

Add it to `settings.json` and the line shows the model name in brackets, then the share of the context window in use. The fields hold the window's current state, not a running total for the session, and `current_usage` is empty until the first response and after `/compact` until the next call. Setup, more scripts and what the line can't do are in the [Claude Code status line](/blog/claude-code-status-line/) guide.

## Token usage per day and per model

None of the above looks back. `/usage` covers the session, and its plan breakdown covers 24 hours or 7 days as shares. For tokens per day or per model, the data is in Claude Code's session files on your Mac, and two tools read them.

**ccusage** is a command-line tool. We describe it only from its README, read on 30 November 2026, which calls it a way to "analyze coding (agent) CLI token usage and costs from local data". `npx ccusage@latest` runs it without installing, and the README lists `daily`, `weekly`, `monthly` and `session` reports, `blocks` for Claude Code's 5-hour windows, `--instances` to group by project, `--json` for scripts, and a `statusline` command in beta. It reads other coding tools besides Claude Code. For the comparison with cl_audit, see [cl_audit vs ccusage](/blog/ccusage-alternative/).

**cl_audit** is a free [Claude usage tracker](/) for macOS. Its dashboard has a usage history for 24 h, 7 d or 30 d: tokens per day per profile and where they go by project, model and surface. The README says it's read from the session files Claude Code writes on the Mac, and takes only the time, model, token counts, project folder and surface of each reply, never message text. The **CSV** key saves the period: one row per day, profile and model, with the replies and each kind of token (input, output, 5-minute and 1-hour cache writes, cache reads). It only counts that Mac, so claude.ai chats, other computers and cloud sessions aren't in it, and a setting under Privacy turns the history off.

Don't expect the totals to match. cl_audit's tokens chart is labelled "input + cache writes + output · cache reads not counted", while `/usage` lists cache reads on a line of their own and ccusage's README says it tracks cache creation and cache read tokens separately. Pick one tool for a comparison over time. [Claude Code usage history by project and model](/use-cases/claude-code-usage-history/) shows what the charts look like, and the demo is in the [dashboard](/dashboard/).

A team has another route. Anthropic's costs page says OpenTelemetry export is the option that streams per-user token and cost metrics into your own monitoring in near real time.

## How do you count tokens in a prompt?

Claude Code itself reports tokens after the fact. To count before you send, Anthropic's token counting docs describe an API endpoint that accepts the same structured input as a message (system prompt, tools, images, PDFs) and returns the input token total. This is Anthropic's example:

```bash
curl https://api.anthropic.com/v1/messages/count_tokens \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "content-type: application/json" \
  -H "anthropic-version: 2026-10-21" \
  -d '{
    "model": "claude-opus-5-5",
    "system": "You are a scientist",
    "messages": [{
      "role": "user",
      "content": "Hello, Claude"
    }]
  }'
```

Four things from the page before you rely on it:

- Anthropic's example authenticates with an API key. The page describes no subscription sign-in for it.
- The count is an estimate, and may include tokens Anthropic adds automatically. You aren't billed for those.
- It's free to use, with requests-per-minute limits by usage tier, separate from message creation.
- Claude 4.7 and later models use a newer tokenizer that produces about 30% more tokens for the same text. Count against the model you'll use, not an older one.

The endpoint rejects some inputs the Messages API accepts, such as server tools, the MCP connector and `url` or `file` sources for images and documents.

## Why does Claude Code token usage climb in a long session?

Anthropic's costs page gives the reasons. Claude Code sends your full conversation with every request, and each tool use sends another request carrying its results. Prompt caching re-reads that history at the cached token rate, so a one-line question in a session that has been open all day still draws on the whole conversation. The first message after a break longer than the cache lifetime misses the cache and reprocesses everything. Scheduled tasks, cross-session messages, subagents and `/compact` itself add requests too.

Anthropic publishes no average for tokens per day. The figure on its costs page is a cost: around $13 per developer per active day across enterprise deployments. Your own average is in the session files. {{live:/blog/claude-code-cost-per-month/}}The monthly side is in [Claude Code cost per month](/blog/claude-code-cost-per-month/).{{/live}}

For the habits that lower it, `/usage` on a paid plan recommends changes for behaviors behind at least 10% of your recent usage, and [how to save Claude usage](/blog/how-to-save-claude-usage/) collects the rest. To see a month of your own tokens by day and model, [download cl_audit](/install/); it needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
