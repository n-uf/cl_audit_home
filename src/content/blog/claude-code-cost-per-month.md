---
title: "Claude Code cost per month: plans, API and usage credits"
description: "Claude Code cost per month in 2026: the Pro and Max plans, API token rates, usage credits, and the average spend per developer Anthropic reports."
h1: "Claude Code cost per month: plans, API and usage credits"
mainKeyword: "claude code cost per month"
kind: what-is
published: 2026-12-12
updated: 2026-12-12
draft: false
author: n-uf
takeaways:
  - "Claude Code is included in every paid Claude plan, so its cost per month is the plan's price: $17 a month on a yearly Pro plan ($20 monthly), $100 for Max and $200 for Ultra, on Anthropic's pricing page on 30 November 2026."
  - "Paid per token through the API, Claude Code costs whatever your tokens come to. Anthropic's docs put the average around $13 per developer per active day and $150 to $250 per developer per month in enterprise deployments."
  - "Usage credits are the third route: past a plan limit, requests are billed at standard API rates up to a monthly spend limit you set. They are charged on top of the subscription."
  - "A cost calculator is one sum per reply: five token counts, each times that model's price per million tokens. On a subscription the result is a measure of work, not a bill."
  - "The monthly API credits that come with Max and Ultra can't be used in Claude Code."
faq:
  - q: "How much does Claude Code cost per month?"
    a: "On a subscription it costs the plan: $17 a month on a yearly Pro plan or $20 monthly, $100 for Max, $200 for Ultra, per Anthropic's pricing page on 30 November 2026. Through the API there's no flat price; Anthropic puts the average around $150 to $250 per developer per month in enterprise deployments."
  - q: "Is Claude Code free?"
    a: "Not on the Free plan: Anthropic's pricing page marks Claude Code \"No\" for Free and \"Yes\" for Pro, Max and Ultra, and its FAQ says it's included in all paid plans. The other route is to pay per token with a Claude Console account."
  - q: "Is Claude Code cheaper on a subscription or the API?"
    a: "It depends on how much you use it, and Anthropic gives no rule. A plan has a fixed price and 5-hour and weekly limits; the API charges per token instead. Price your own tokens at list rates and compare. /usage gives that estimate for one session, and cl_audit's usage history for a day, week or month."
  - q: "How much do Claude Code usage credits cost?"
    a: "Usage credits are billed at standard API rates, the same per-token prices as the API, and they appear as extra charges on your bill. You set a monthly spend limit. Credits purchased on or after 7 December 2026 expire 12 months after purchase, according to Anthropic's help page."
  - q: "How can I lower my Claude Code cost?"
    a: "Keep context small, pick the model for the task, and clear or compact long sessions; Anthropic's costs page lists these and more. On a paid plan, /usage also shows which behaviors account for 10% or more of your recent usage and suggests a change for each one."
sources:
  - title: "Plans & pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-11-30
  - title: "Pricing, Model pricing (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    checked: 2026-11-30
  - title: "Manage costs effectively (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-30
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Usage history"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/claude-code-cost-tracker/
  - /blog/claude-max-vs-pro/
  - /blog/claude-usage-credits/
  - /blog/how-to-save-claude-usage/
---

Claude Code costs whatever you pay for the plan it runs on, or, if you pay per token, whatever your tokens come to. On Anthropic's pricing page on 30 November 2026 that meant $17 a month for Pro on a yearly plan ($20 billed monthly), $100 for Max and $200 for Ultra, with Claude Code included in all of them. Through the API there's no flat price: Anthropic's docs put the average Claude Code cost per month around $150 to $250 per developer in enterprise deployments. Usage credits sit between the two.

Every price and figure below was read on Anthropic's own pages on 30 November 2026 and is listed at the end. Anthropic says prices and plans can change, so check the pages before you decide. cl_audit is our tool, independent of Anthropic.

## How much does Claude Code cost per month?

There are three ways to pay, and they don't add up the same way:

| Route | What you pay | What limits you |
|---|---|---|
| Subscription (Pro, Max, Ultra) | A fixed monthly price | Usage limits: a 5-hour limit and a weekly limit |
| Team or Enterprise seat | A price per seat, plus usage at API rates on Enterprise | The seat's allowance, then usage credits if the admin allows them |
| API (a Claude Console account) | Per token, at list prices | Spend limits and rate limits you or Anthropic set |

Anthropic's costs page opens with the split: Claude Code charges by API token consumption, and for subscription plan pricing it sends you to claude.com/pricing. It adds that per-developer costs vary widely with model choice, codebase size and usage patterns such as running several instances or automation.

Claude Code also shares its limits with the rest of your plan. Anthropic's pricing FAQ says activity on claude.ai, desktop, mobile and Claude Code all draws from the same pool. Its comparison table marks Claude Code "No" on the Free plan and "Yes" on Pro, Max and Ultra.

## What do Pro, Max and Ultra include?

From the pricing page on 30 November 2026:

| Plan | Price | Usage, as Anthropic words it | Also on the card |
|---|---|---|---|
| Pro | $17 a month on a yearly plan ($200 up front), $20 billed monthly | More usage than Free, every 5 hours and every week | Claude Code; Fable paid with usage credits |
| Max | $100 a month | 5x Pro usage every 5 hours and every week | Fable included up to half the weekly limit; $100 a month in API credits |
| Ultra | $200 a month | 10x Pro usage every week; no 5-hour limit for verified accounts | $200 a month in API credits |

Anthropic gives no message or token counts for any of this: its pages say how fast you reach a limit depends on the model, how long your chats are and how large your files are. The $100 and $200 in monthly API credits are for building on the Claude Platform. Anthropic's help page on using Claude Code with these plans says they can't be used in Claude Code or the Claude apps, usage credits included.

For teams, the page shows Standard seats at $20 per seat a month on an annual plan ($25 monthly) and Premium seats, with 5x the usage of Standard, at $100 ($125 monthly). Enterprise is $20 per seat a month plus usage billed at API rates, annual only. [Claude Max vs Pro](/blog/claude-max-vs-pro/) puts the two main personal plans side by side.

For students, the pricing page lists an Education plan, sold to universities, with discounted rates for its members. It publishes no price and no individual student rate. For personal use, the plans above are the answer: the page shows no separate personal tier.

## What does Claude Code cost on the API?

Per token. Anthropic's API pricing page lists a price per million tokens (MTok) for each model, with separate prices for fresh input, cache writes, cache reads and output. These are four of its rows on 30 November 2026:

| Model | Base input | 5m cache writes | Cache hits | Output |
|---|---|---|---|---|
| Claude Fable 5.2 | $8 / MTok | $10 / MTok | $0.20 / MTok | $40 / MTok |
| Claude Opus 5.5 | $4 / MTok | $5 / MTok | $0.20 / MTok | $20 / MTok |
| Claude Sonnet 5.5 | $2 / MTok | $2.50 / MTok | $0.10 / MTok | $10 / MTok |
| Claude Haiku 5.5 (prompts up to 100,000 tokens) | $0.10 / MTok | $0.125 / MTok | $0.01 / MTok | $0.50 / MTok |

The page also lists 1-hour cache writes and prices for older models. Haiku 5.5 costs more for a prompt over 100,000 tokens: $0.50 in and $2.50 out per MTok. It adds that Claude 4.7 and later models use a newer tokenizer that produces about 30% more tokens for the same text, so a count taken on an older model understates the newer one.

Cache hits are the line that matters for Claude Code, because it re-sends your whole conversation with every request. Anthropic's costs page says it reads that history at the cached token rate, which is why a one-line question late in a long session still draws on the whole thing.

## What is the Claude Code cost per month for a team?

This is the one real average Anthropic publishes. Its costs page says that across enterprise deployments the average cost is around $13 per developer per active day and $150 to $250 per developer per month, with costs below $30 per active day for 90% of users. To estimate your own team, it recommends starting with a small pilot group and using the tracking tools to set a baseline before a wider rollout.

Read it as a spread, not a quote. The page's own first paragraph says costs vary widely, and an average over enterprise deployments says nothing about your codebase. On a Pro or Max plan you pay the plan price, not this.

## What usage credits add

Usage credits are how a subscription stops being flat. Anthropic's help page says that when you fully use a plan limit with credits on, your requests switch to pay-as-you-go pricing and keep working, billed at standard API rates, until you reach your monthly spend limit or your balance runs out with auto-reload off. They're charged separately from the subscription and appear as additional charges on your bill. They're also separate from the Max and Ultra monthly API credits.

So the monthly cost of a heavy user on a plan is the plan price plus whatever credits you buy that month. Setting a monthly spend limit is how you cap the second part; [what the limit caps and how to raise it](/blog/claude-spend-limit/) covers that, and [Claude usage credits](/blog/claude-usage-credits/) covers what they are and when they start. {{live:/blog/claude-code-budget/}}For caps on a single run or a team, see [Claude Code budget](/blog/claude-code-budget/).{{/live}}

One date to know: Anthropic's help page says usage credits purchased on or after 7 December 2026 generally expire 12 months after the purchase date, and that credits bought before then don't expire.

## Claude Code cost calculator: estimate from tokens

Anthropic's pricing page is a rate table, not a calculator, and you can do the sum yourself. For each reply, take five token counts (fresh input, output, 5-minute cache writes, 1-hour cache writes, cache reads), multiply each by the model's price per million tokens and add them up. Here's a made-up month on Claude Opus 5.5:

- fresh input: 2 MTok × $4 = $8
- output: 1 MTok × $20 = $20
- 5-minute cache writes: 1 MTok × $5 = $5
- cache reads: 60 MTok × $0.20 = $12

That comes to $45. The 60 million cache-read tokens are most of the volume and a quarter of the cost, so a calculator that treats them as plain input would be far off. What the same tokens would have cost at list prices is a size to compare, and Anthropic's costs page says plainly that the figure in `/usage` is an estimate computed locally. On Pro, Max and Ultra it notes that the session cost "isn't relevant for billing purposes", because use is included in the subscription. [Claude Code cost tracker](/blog/claude-code-cost-tracker/) goes through the four ways to get that number and why it isn't your bill.

If you want a month of your own tokens priced for you, cl_audit's usage history does the sum. It reads the session files Claude Code writes on your Mac, for 24 hours, 7 days or 30 days, and the totals include a cost estimate at API list prices, written like "≈ $123 at list prices". The README says it prices each model's tokens, with cache writes and cache reads priced apart, and that it isn't your bill. The **CSV** key saves the period with the token counts and the estimate. Only usage on that Mac is in it, not claude.ai chats, other computers or cloud sessions. [Claude Code usage history](/use-cases/claude-code-usage-history/) shows the charts.

## How to lower Claude Code cost

Anthropic's costs page has a long list. Four from it:

- **Keep context small.** Every request carries the whole conversation, so `/clear` between tasks and `/compact` when you need to continue. The page notes `/compact` is itself a large request on a big context.
- **Choose the model for the task.** The table above is the reason: a Sonnet 5.5 token costs half an Opus 5.5 token on input and output.
- **Check where usage goes.** On a paid plan, `/usage` lists what accounts for at least 10% of recent usage and recommends changes, and you can apply some of them with `f`.
- **Watch background requests.** Scheduled tasks and goal check-ins send your full context even while a session sits idle, and every subagent sends requests of its own.

[How to save Claude usage](/blog/how-to-save-claude-usage/) has the same habits for plan limits, which is the other way to run out. And [Claude Code usage limits](/blog/claude-code-usage-limits/) explains what counts toward the limit when the question isn't price but how long a plan lasts.

To see your own month, [download cl_audit](/install/); it's a free [Claude usage tracker](/) for macOS and needs Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
