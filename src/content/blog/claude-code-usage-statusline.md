---
title: "Claude Code usage statusline: 5-hour and weekly limits"
description: "A Claude Code usage statusline for 5-hour and weekly limits: the rate_limits fields, a short jq script with a reset countdown, and why they go missing."
h1: "A Claude Code usage statusline: your 5-hour and weekly limits under the prompt"
mainKeyword: "claude code usage statusline"
kind: how-to
published: 2027-03-01
updated: 2027-03-01
draft: true
author: n-uf
takeaways:
  - "Claude Code hands your status line script a rate_limits object with five_hour and seven_day windows. Each has used_percentage (0 to 100) and resets_at (Unix epoch seconds), so a few lines of jq make a usage statusline."
  - "rate_limits is there only for claude.ai Pro, Max and Ultra subscribers (or behind a Claude apps gateway with a spend limit), and only after the first API response in a session. Either window can be missing."
  - "Set refreshInterval if the line shows a countdown, or it only updates when a message arrives, the mode changes or a window resets."
  - "The line shows one session in one terminal. It's gone when the terminal is closed, and a second account is a second Claude Code with its own status line."
  - "cl_audit shows every profile's 5-hour and weekly limits in the Dock, with no terminal open. It doesn't put anything in your status line."
faq:
  - q: "How do I show my usage in the Claude Code status line?"
    a: "Run /statusline and ask for it, for example /statusline show my 5-hour and weekly usage. Or add a statusLine entry of type command to ~/.claude/settings.json that runs a script reading rate_limits.five_hour.used_percentage and rate_limits.seven_day.used_percentage from the JSON on stdin. It needs a Pro, Max or Ultra sign-in."
  - q: "Why does my Claude Code status line show no usage limits?"
    a: "The rate_limits object appears only for claude.ai Pro, Max and Ultra subscribers, or behind a Claude apps gateway that sets a spend limit, and only after the first API response in the session. Each window can also be missing on its own, and Claude Code drops a window once its resets_at time passes. An API key sign-in never gets it."
  - q: "How do I show the time until my limit resets?"
    a: "resets_at is a Unix timestamp in seconds, so subtract the current time in your script and format the difference, or turn it into a clock time with strflocaltime in jq. Set refreshInterval in the statusLine entry, for example 60, so a countdown keeps ticking while the session is idle."
  - q: "Does the status line use tokens or slow Claude Code down?"
    a: "It runs locally and doesn't use API tokens, Anthropic's docs say. A slow script does hold the line back, and Claude Code cancels a run that's still going when the next update arrives, so keep the script quick and cache anything slow."
  - q: "Can the status line show usage for all my Claude accounts?"
    a: "No. It shows the session it runs in, with that session's sign-in. Each Claude Code folder with its own sign-in is a separate setup with its own status line. To see several accounts' limits at once, you need something that reads each sign-in separately, such as cl_audit's Dock icons."
sources:
  - title: "Customize your status line (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-11-30
  - title: "Settings reference, statusLine (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-11-30
  - title: "Manage costs effectively, the /usage command (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-30
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): How it works"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/claude-code-status-line/
  - /blog/claude-limit-reset-time/
  - /blog/check-claude-usage-mac/
  - /use-cases/claude-usage-limit-alerts/
---

A Claude Code usage statusline is a status line script that reads `rate_limits` from the JSON Claude Code sends it and prints the 5-hour and weekly percentages. Run `/statusline` and ask for them, or point the `statusLine` setting at a script that reads `rate_limits.five_hour.used_percentage` and `rate_limits.seven_day.used_percentage`. It only works on a claude.ai Pro, Max or Ultra plan, and only after the first reply in a session.

Everything about Claude Code below is from Anthropic's docs, read on 30 November 2026 and listed at the end. We ran each script against sample JSON, with and without `rate_limits`, using `jq` 1.7.1 on macOS 27.3 and `/bin/bash`. This article is the recipe for the usage numbers. [The Claude Code status line guide](/blog/claude-code-status-line/) has the setup, the full field table and the other examples, and we won't repeat them. cl_audit is an independent tool, not affiliated with Anthropic.

## How do you set up a Claude Code usage statusline?

The quickest way is to ask for it. Type `/statusline` followed by what you want:

```text
/statusline show my 5-hour and weekly usage next to the model name
```

Claude Code writes a script into `~/.claude/` and updates your settings. Approve the file edits if it asks. To remove the line later, run `/statusline delete`.

The by-hand version is two steps. Save a script (`~/.claude/statusline.sh`), run `chmod +x` on it, and point to it from `~/.claude/settings.json`:

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline.sh",
    "refreshInterval": 60
  }
}
```

`refreshInterval` is optional. It re-runs the command every N seconds on top of the usual triggers, with a minimum of 1, and the docs suggest it for status lines that show time-based data. We'll come back to why that matters for a countdown.

## The rate_limits fields

For a subscriber, `rate_limits` can hold two windows, a rolling `five_hour` one and a weekly `seven_day` one. Each has two fields:

| Field | What it holds |
|---|---|
| `rate_limits.five_hour.used_percentage` | Share of the 5-hour limit used, 0 to 100 |
| `rate_limits.seven_day.used_percentage` | Share of the weekly limit used, 0 to 100 |
| `rate_limits.five_hour.resets_at`, `rate_limits.seven_day.resets_at` | When that window resets, in Unix epoch seconds |

Percentages come as decimals, such as 23.5, so round them in the script. That's the whole of what the status line knows about your limits. It doesn't get a token count or a message count, and Anthropic's pages give none for the plans either. What the two windows are, and what counts toward them, is in [the Claude usage limits explainer](/blog/claude-usage-limits/).

## A script that prints both limits

This is Anthropic's own Bash example, cut down to the two plan windows. The docs' version also has lines for a gateway's spend limit, which we come to below.

```bash
#!/bin/bash
input=$(cat)

MODEL=$(echo "$input" | jq -r '.model.display_name')
# "// empty" produces no output when rate_limits is absent
FIVE_H=$(echo "$input" | jq -r '.rate_limits.five_hour.used_percentage // empty')
WEEK=$(echo "$input" | jq -r '.rate_limits.seven_day.used_percentage // empty')

LIMITS=""
[ -n "$FIVE_H" ] && LIMITS="5h: $(printf '%.0f' "$FIVE_H")%"
[ -n "$WEEK" ] && LIMITS="${LIMITS:+$LIMITS }7d: $(printf '%.0f' "$WEEK")%"

[ -n "$LIMITS" ] && echo "[$MODEL] | $LIMITS" || echo "[$MODEL]"
```

On the docs' sample JSON it prints `[Opus] | 5h: 24% 7d: 41%`. With `rate_limits` removed it prints `[Opus]` and nothing else, which is the behaviour you want before the first reply arrives. The `// empty` in the jq filter is what makes that safe: it produces no output when the field is absent, so the shell variable stays empty.

The docs also give the same script in Python and Node.js, if you'd rather not depend on `jq`. `jq` itself may need installing, and Anthropic's page says so.

## Show the time left until the reset

A percentage doesn't say when the limit clears. `resets_at` does, in epoch seconds. This script prints the time left in the form cl_audit uses in the Dock, such as "1h 42m":

```bash
#!/bin/bash
# The 5-hour and weekly figures, each with the time left until it resets.
jq -r '
  def left:
    ((. - now) / 60 | ceil) as $m
    | if $m <= 0 then "now"
      elif $m >= 1440 then "\($m / 1440 | floor)d \($m % 1440 / 60 | floor)h"
      elif $m >= 60 then "\($m / 60 | floor)h \($m % 60)m"
      else "\($m)m" end;
  def part($label): "\($label) \(.used_percentage | floor)% · \(.resets_at | left)";
  [ .model.display_name,
    (.rate_limits.five_hour // empty | part("5h")),
    (.rate_limits.seven_day // empty | part("7d")) ]
  | join(" | ")'
```

We ran it with a 5-hour window 6,120 seconds from reset and a weekly one three days and fourteen hours away:

```text
Opus | 5h 23% · 1h 42m | 7d 41% · 3d 14h
```

With only the weekly window left, at 96% and 25 minutes out, it prints `Opus | 7d 96% · 25m`. With no `rate_limits` it prints just the model. A window whose time has passed would show `now`, but Claude Code drops such a window from the JSON, so you'll rarely see it.

If you want a clock time instead, `strflocaltime` turns the epoch seconds into your Mac's local time, as in `.resets_at | strflocaltime("%H:%M")`. The status line guide has a script that does that.

A countdown needs a refresh. Claude Code runs your script when a new assistant message arrives, when `/compact` finishes, when the permission mode or vim mode changes, and when a window reaches its `resets_at` time. While the session is idle, none of those happen, so the minutes stand still. That's what `refreshInterval` is for: with `60`, the line re-runs every minute and the countdown moves.

## Add context and cost

You can fit the context window and the session cost on the same line, without much width. This one prints the two limits, how full the context window is and the estimated cost:

```bash
#!/bin/bash
# Limits, context and session cost in one short line.
jq -r '
  def usd: (. * 100 | round) as $c
    | "$\($c / 100 | floor).\($c % 100 | tostring | if length < 2 then "0" + . else . end)";
  [ .model.display_name,
    (.rate_limits.five_hour.used_percentage // empty | "5h \(floor)%"),
    (.rate_limits.seven_day.used_percentage // empty | "7d \(floor)%"),
    "ctx \(.context_window.used_percentage // 0 | floor)%",
    (.cost.total_cost_usd // 0 | usd) ]
  | join(" | ")'
```

On the docs' sample it prints `Opus | 5h 23% | 7d 41% | ctx 8% | $0.01`.

Two notes from Anthropic's page on those extra fields. `context_window.used_percentage` is counted from input tokens only, and it can be `null` early in a session, which is why the script has `// 0`. And `cost.total_cost_usd` is worked out on your machine from token counts at list price, so it can differ from your bill. The costs page says the session cost that `/usage` shows, the same estimate, isn't relevant for billing on Pro, Max and Ultra, where usage is included in the subscription. It goes back to zero when `/clear` starts a new session.

## Why the limits are missing

Most "my status line shows nothing" reports come down to one of these:

| What you see | Why, per Anthropic's docs |
|---|---|
| No limits in a new session | `rate_limits` arrives only after the first API response in the session |
| Nothing at all, with an API key | It's there only for claude.ai Pro, Max and Ultra subscribers, or behind a Claude apps gateway that sets a spend limit |
| Only the weekly figure | Each window can be absent on its own. A verified Ultra account has no 5-hour limit, according to Anthropic's help page |
| A window disappears at its reset time | Claude Code drops a window once its `resets_at` time has passed |
| A Team or Enterprise seat shows nothing | The docs list Pro, Max and Ultra subscribers and gateway spend limits, and no other plan |
| The whole line is blank | The workspace trust dialog isn't accepted, the script isn't executable, or it exits with an error |

Behind a Claude apps gateway, `rate_limits` can also hold a `spend_limit` with `used_percentage`, `resets_at` and, in newer versions, `used_usd`, `limit_usd` and `period`. The docs' script prints that as `spend: $314.12 / $500`, or as a percentage when the dollar fields are absent. That's a different meter from the plan windows, and it's for gateway users, not for a normal subscription.

## What a Claude Code usage statusline can't do

**One session, one account.** The script gets that session's JSON, so a terminal signed in to your work seat shows that seat's numbers. A second account in another Claude Code folder is another setup. {{live:/use-cases/claude-code-usage-history/}}If what you want is the count of tokens rather than the share of a limit, [Claude Code usage history](/use-cases/claude-code-usage-history/) goes through where to read it.{{/live}}

**The terminal only.** Claude Code in a terminal runs the script. cl_audit's README notes that the Claude app's Code tab doesn't run status lines, so a session you run there shows no line.

**No history, no alert.** The line shows the last update. It doesn't tell you what happened overnight or ping you at 90%, and for tokens by day and model you'd look at a tool that reads local data, such as [ccusage or cl_audit](/blog/ccusage-alternative/), which answer different questions. `/usage` shows your plan limits on request, with a note when that request is rate limited; the other ways to look are in [how to check Claude usage on a Mac](/blog/check-claude-usage-mac/). For when each limit comes back, see [the Claude limit reset time](/blog/claude-limit-reset-time/).

**Your organization can switch it off.** Anthropic's hooks page says `allowManagedHooksOnly` narrows your `statusLine` to managed settings.

## Usage without a terminal

A status line is the right tool for one account in one terminal, and it costs a few lines of jq. Close the terminal and the numbers go with it, and a second account is a second line to maintain.

cl_audit, our free [Claude usage tracker](/) for macOS, reads the same two limits from Anthropic for every profile, using each profile's Claude Code sign-in, and shows them in the Dock icon, the dashboard and the launcher, with or without a terminal open. A profile is one Claude Code folder with its own sign-in. Its background agent sends alerts when a limit reaches a level you choose and when it's back; the page on [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) explains them. cl_audit needs Claude Code signed in for each profile and a Mac with Apple silicon.

It doesn't add anything to your status line. cl_audit does have its own status line script, `usage-statusline.sh`, but that one writes a profile's numbers to a file for the agent to fall back on, it isn't a display line, and a settings file holds only one `statusLine` entry.
