---
title: "Claude session limit: what it is, and session vs weekly"
description: "What the Claude session limit is, how long a session lasts, how it differs from the weekly limit, and where to see how much of it you've used."
h1: "Claude session limit: what it is, and session vs weekly"
mainKeyword: "claude session limit"
kind: what-is
published: 2026-12-14
updated: 2026-12-14
draft: true
author: n-uf
takeaways:
  - "The Claude session limit is the 5-hour limit: how much you can use Claude in a five-hour period that starts when you send your first message and resets in full five hours later."
  - "The weekly limit is separate. It applies across all models and resets at a fixed time each week that is assigned to your account, whenever you start using Claude."
  - "Both are shared by claude.ai, Claude Code and Claude Desktop, so a long coding session and a long chat spend from one budget."
  - "Anthropic gives no message or token count for either limit. How fast you reach one depends on message and conversation length, tools, the model and the effort level."
  - "Settings ▸ Usage shows the session under Current session, and in Claude Code /usage shows it and its reset time. Verified Ultra accounts have no session limit."
faq:
  - q: "What is the Claude session limit?"
    a: "It's the limit on how much you can use Claude within a five-hour period. Anthropic says the period starts when you send your first message and your limit resets in full five hours later. If you reach it sooner, you can use Claude again once it resets."
  - q: "What is the difference between the Claude session limit and the weekly limit?"
    a: "The session limit resets five hours after your first message. The weekly limit applies across all models and resets at a fixed time each week assigned to your account, whatever day you start using Claude. A paid plan has both, and heavy use can empty the weekly one before a session ends."
  - q: "Why do I hit the Claude session limit on Pro so fast?"
    a: "What counts isn't a message total. Anthropic says usage depends on message length, file size, how long the conversation already is, tools such as search or code, the model and the effort level, and that Claude, Claude Code and Claude Desktop share one limit. Anthropic gives no token or message count for Pro."
  - q: "Does the Free plan have a Claude session limit?"
    a: "Yes, a smaller one. Anthropic's pricing page says Free has limited usage every 5 hours and every week. Pro and the larger plans add more usage in the same windows, and verified Ultra accounts have no 5-hour limit."
  - q: "Is the Claude Code session limit the same as in the Claude app?"
    a: "Yes, it's the same limit. Anthropic says Claude and Claude Code activity counts against the same limits. In Claude Code you see it as \"You've hit your session limit\" with a reset time, and /usage shows how much of it is used."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-30
  - title: "What is the Pro plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"
    checked: 2026-11-30
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan"
    checked: 2026-11-30
  - title: "Usage limit best practices (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
    checked: 2026-11-30
  - title: "Error reference, You've hit your session limit (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-11-30
  - title: "Manage costs effectively, Plan usage breakdown (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Plans & pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-11-30
  - title: "Status line, rate limit usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): the dashboard and Alerts"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/claude-usage-limits/
  - /blog/claude-limit-reset-time/
  - /blog/claude-usage-limit-reached/
  - /use-cases/claude-usage-limit-alerts/
---

The Claude session limit is the cap on how much you can use Claude within a five-hour period. The period starts when you send your first message, and your limit resets in full five hours later. Anthropic's help pages call it the session limit or the five-hour limit, and a paid plan has a second one on top: a weekly limit. This page defines the session limit, sets it against the weekly one and says where to see how much of it you've used.

Everything about Claude below comes from Anthropic's help and docs pages, read on 30 November 2026 and listed at the end. Where those pages give no figure, we don't give one either. cl_audit is our tool, independent of Anthropic. For the overview of every limit and plan, [Claude usage limits explained](/blog/claude-usage-limits/) is the page to read; this one is the definition and the comparison.

## What is the Claude session limit?

Anthropic's help page on usage and length limits describes usage limits as a kind of conversation budget: how many messages you can send, or how long you can work with Claude Code, before you wait for a reset. Paid plans have two kinds. One is "a session limit that resets every five hours", and the other is weekly limits that reset once a week.

That session limit is what you see when Claude says you've hit your session limit. In Claude Code the message reads, in Anthropic's error reference, `You've hit your session limit · resets 3:45pm`, and Claude Code blocks further requests until that time.

The session limit isn't the same as a length limit. A length limit is about one conversation's context window, and you can hit either one without the other. Anthropic treats them separately, and so does [our page on the Claude conversation length limit](/blog/claude-conversation-length-limit/).

## How long is a session, and when does it start?

Five hours, counted from your first message. The help page says the period starts when you send your first message, and your limit resets in full five hours later. If you reach the limit before then, you can use Claude again once it resets. Anthropic's pricing page describes the same thing from the other side: most accounts have a limit that resets on a rolling five-hour session window.

A made-up example, with times that are ours and not Anthropic's: your first message goes out at 13:40, so that window runs to 18:40. If you've used it all by 15:30, you wait until 18:40. If you stop at 14:00 and come back at 19:30, that old window is over and the next message starts a new one.

You can see how much you've used and the time left under **Current session** in Settings ▸ Usage. The exact reset time, and how to read it in each place, is in [when Claude's limits reset](/blog/claude-limit-reset-time/).

## Claude session limit vs weekly limit

They measure different stretches of time, and a paid plan has to stay inside both:

| | Session limit | Weekly limit |
|---|---|---|
| Also called | The 5-hour limit | The weekly usage limit |
| Window | Five hours, starting at your first message | One week |
| Resets | In full, five hours after that first message | At a fixed time each week assigned to your account |
| Clock starts | At your first message | It doesn't: your reset day and time stay the same, whenever you start using Claude or your subscription begins |
| Applies to | All models | All models; Max and Ultra also have a separate weekly limit for Fable |
| What you see in Claude Code | `You've hit your session limit · resets 3:45pm` | `You've hit your weekly limit · resets Mon 12:00am` |

Two consequences follow from the table. A weekly limit doesn't care when you started; the help page says you receive your full weekly allowance each cycle, and you can see the next reset in Settings ▸ Usage. And the two count at the same time. Anthropic's error reference says usage counts against the session and weekly allowances together, so one burst of heavy activity, such as a large workflow fanout, can exhaust the weekly allowance before the session window resets.

On the Free plan, Anthropic's pricing card says "limited usage every 5 hours and every week". Pro adds more of the same, Max gives 5x Pro's usage every 5 hours and every week, and Ultra gives 10x Pro's weekly usage with no 5-hour limit for verified accounts. For the plans side by side, see [Claude Max vs Pro](/blog/claude-max-vs-pro/).

## Why can you hit the Claude session limit on Pro?

Because the limit isn't a number of messages. Anthropic gives no message or token count for the session limit on any plan, and its help pages say the allowance depends on what you do. The factors it lists:

- the length and complexity of your conversations, and how long the current one already is
- message length and file attachment size
- tools, such as search or code execution, and multi-step tasks like running code, creating files or browsing
- the model you chat with, and the effort level you've selected
- artifacts and other features

Claude, Claude Code and Claude Desktop all count against the same limit, so time in the terminal draws from the same five hours as chats. Anthropic lists the length of the current conversation as a factor, and the help page adds that automatic context management, which summarizes earlier messages in long conversations, consumes more of your limit. Content in projects is cached and counts less when reused, and the cache expires after a period of inactivity.

So "even with Pro" has no fixed answer. Pro has more session usage than Free, and a long agentic coding session can use it quickly. The levers Anthropic names are the ones above: shorter conversations, a lighter model, a lower effort level, and fewer tools you don't need.

## Is the Claude Code session limit the same?

Yes, it's the same pool, not a second one. Anthropic's Claude Code help page says the limits are shared across Claude and Claude Code, so all activity in both counts against them, and you'll see warnings as you approach a limit. Claude Code can warn before the window runs out with a message such as `You've used 85% of your session limit · resets 3:45pm`.

A few Claude Code details from those pages:

- **A wrap-up allowance.** If you reach the five-hour limit partway through a response, Claude Code may keep working briefly to finish the step in progress, with "Usage limit reached · wrapping up" on screen. It's small and capped, it counts toward your weekly limit, and Anthropic says it is rolling out gradually. On Pro it applies up to once per weekly usage period; on Max it can apply each time you reach a session limit within your weekly limit.
- **Waiting.** In an interactive session signed in with a subscription, Claude Code can wait in the open session and continue the interrupted task shortly after the reset. In the desktop app's Code tab, the session-limit card has an "Auto-continue when limits reset" checkbox, and the weekly-limit card doesn't.
- **Model limits.** Alongside the session and weekly messages, the error reference lists an Opus limit and a Sonnet limit that apply only to requests to that model family. Switching models doesn't restore access after a session or weekly limit, because those are shared across models.

For the terminal side in full, see [Claude Code usage limits by plan](/blog/claude-code-usage-limits/).

## Where can you see how much you've used?

Four places, and they read the same limit:

1. **Settings ▸ Usage** on claude.ai shows **Current session** with the time remaining, and your next weekly reset.
2. **`/usage` in Claude Code.** On a Pro, Max, Ultra, Team or Enterprise plan it shows your plan usage bars along with a breakdown of what counts against them.
3. **The status line.** Claude Code passes `rate_limits.five_hour.used_percentage` and `resets_at` to a status line script on Pro, Max and Ultra, once there's been a first response. The [Claude Code status line](/blog/claude-code-status-line/) guide has a working script.
4. **The usage ring** in the desktop app, which Anthropic's error reference points to.

Each of these shows one account. cl_audit, our free [Claude usage tracker](/) for macOS, shows the 5-hour and weekly limits of every profile in the Dock and on a dashboard, read from Anthropic with each profile's Claude Code sign-in. Where Anthropic says a limit resets, its card says when ("back at 15:28"), and when Anthropic doesn't, it says "full · reset time unknown" and doesn't invent one. With alerts on, it sends a notification at a level you set and another when the limit is back; [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) has the settings. On a verified Ultra account, which has no 5-hour limit, a profile shows the week alone.

If you've already hit it, [what each limit message means](/blog/claude-usage-limit-reached/) goes through what to do next. [Download cl_audit](/install/) if you want the numbers without opening Settings; it needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
