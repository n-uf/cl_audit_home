---
title: "Claude Fable usage limit: the 50% weekly cap, plan by plan"
description: "Claude Fable usage limit by plan: up to half the weekly limit on Max, Ultra and premium seats, credits on Pro, and what happens when it runs out."
h1: "Claude Fable usage limit: how much Fable each plan includes"
mainKeyword: "claude fable usage limit"
kind: what-is
published: 2026-12-03
updated: 2026-12-03
draft: false
author: n-uf
takeaways:
  - "On Max, Ultra and premium Team seats, up to 50% of your weekly usage limits can go on Fable models at no extra cost. Anthropic says other models draw from the same limits, so the share isn't on top of your week."
  - "On Pro and standard Team seats, Fable isn't part of the plan's limits: it runs on usage credits from the first request."
  - "Fable uses your limits faster than other Claude models, so the same work fills the week sooner."
  - "When the Fable share is used up, you can keep using Fable on usage credits or switch to another model. Claude Code asks which; unanswered, the turn ends with “Fable limit reached”."
  - "Settings ▸ Usage shows your usage and next reset. A Fable limit reset, if Anthropic gave you one, gives back the weekly usage you spent on Fable."
faq:
  - q: "What is the Claude Fable usage limit?"
    a: "On Max, Ultra and premium Team seats, Anthropic says you can use up to 50% of your weekly usage limits on Fable models at no extra cost. Its Max and Ultra pages also list a separate weekly limit for Fable. On Pro and standard Team seats, Fable runs on usage credits instead."
  - q: "Is Fable included in Claude Max?"
    a: "Yes. Anthropic's pricing page says “Fable included, up to half your weekly limit” for Max. Fable draws from Max's regular weekly limits and uses them faster than other models. Past that half, you can continue on usage credits or switch model."
  - q: "Does Claude Pro include Fable?"
    a: "Not in the plan's limits. Anthropic's Fable page says that on Pro, Fable models run on pay-as-you-go usage credits, billed at standard API rates, rather than on the plan's own limits. In Claude Code, the /model picker shows “Requires usage credits” on the Fable row, so you see it before you choose."
  - q: "When does the Claude Fable limit reset?"
    a: "Anthropic says weekly limits reset at a fixed time each week that is assigned to your account, and Settings ▸ Usage shows your next reset. Its pages don't give the Fable limit a reset time of its own. A Fable limit reset, if you have one, gives back the Fable usage right away."
  - q: "What happens when I hit the Fable limit in Claude Code?"
    a: "Claude Code asks whether to continue on Fable using usage credits or switch to your default model. If the prompt goes unanswered, the turn ends with a message such as “Fable limit reached · continuing on Fable 5.2 uses usage credits”, and nothing is sent. Run /model to switch."
sources:
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-03
    supports: "Max, Ultra, premium Team and premium seat-based Enterprise seats can use up to 50% of weekly usage limits on Fable at no extra cost; Fable draws from the regular weekly limits and uses them faster; after that, continue on usage credits or switch model; Pro and standard seats run Fable on usage credits; billed at standard API rates; track both in usage settings."
    quote: "You can use up to 50% of your weekly usage limits on Fable models at no extra cost."
  - title: "Claude pricing (Anthropic)"
    url: "https://claude.com/pricing"
    checked: 2026-12-03
    supports: "Pro: “Fable, paid with usage credits”; Max: “Fable included, up to half your weekly limit”; comparison table: Free no, Pro usage credits, Max and Ultra 50% of weekly limits, Team 50% on premium seats."
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-03
    supports: "Max has a five-hour limit, a weekly limit across all models and a separate weekly limit for Fable; weekly limits reset at a fixed time assigned to the account."
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-12-03
    supports: "Ultra has a weekly limit across all models and a separate weekly limit for Fable; verified Ultra accounts have no five-hour limit."
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
    supports: "Some plans also have a separate weekly limit for Fable; weekly limits reset at a fixed time assigned to the account; the next reset time is in Settings ▸ Usage; claude.ai, Claude Code and Claude Desktop count toward the same limit."
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-03
    supports: "A Fable limit reset gives back the weekly usage spent on Fable models, other models' usage stays; a five-hour limit, if the account has one, is fully refilled; weekly limits still reset on their usual day and time; Reset for free isn't available in Claude Code in the terminal or IDE."
  - title: "Claude Fable 5.2 launch offers (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17506494"
    checked: 2026-12-03
    supports: "Plans and seats that include Fable got one to three Fable resets by subscription length, expiring March 8, 2027 at 11:59 pm PT, for accounts with paid billing before November 9, 2026, 10:00 am PT; Pro and standard Team seats had Fable included for one week to November 16, 2026; a reset doesn't raise your limits."
  - title: "Model configuration, Fable and usage credits (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-12-03
    supports: "Fable usage can bill to usage credits depending on plan and seat tier; /model shows “Requires usage credits” on the Fable row; the consent prompt lets you continue on Fable using usage credits or switch to your default model; in -p mode Claude Code bills credits without asking."
  - title: "Error reference, the prompt to confirm went unanswered (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-03
    supports: "“Fable limit reached · continuing on Fable 5.1 uses usage credits, and the prompt to confirm went unanswered · nothing was sent”; messages name the session's Fable model; fixes: answer the prompt when it reappears, /model to switch, a longer dialogExpiry; the session and weekly limits are shared across all models."
  - title: "Claude API pricing (Claude Platform Docs)"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    checked: 2026-12-03
    supports: "Claude Fable 5.2: $8 per million input tokens and $40 per million output tokens."
  - title: "cl_audit CHANGELOG at v26.12.0, entry 26.11.0 (Fable's weekly limit)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-03
    supports: "cl_audit reads Fable's weekly limit from Anthropic's reply and shows it as a third row; alerts “Fable weekly limit full · Back Thu 09:00” and “Fable is back”; Profile ▸ Fable's limit can leave it out."
  - title: "cl_audit README at v26.12.0 (Fable's weekly limit and usage credits)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/README.md"
    checked: 2026-12-03
    supports: "When Anthropic's reply has it, the cards, the panels and the menu bar icon's menu show a third row, “Fable”; full, the row turns crimson and says when it's back; Pro and standard seats have no such row."
related:
  - /blog/claude-usage-limits/
  - /blog/claude-max-vs-pro/
  - /blog/claude-usage-credits/
  - /use-cases/claude-usage-limit-alerts/
---

The Claude Fable usage limit is the share of your weekly limit that can go on Fable models. On Max, Ultra and premium Team seats, Anthropic says up to 50% of your weekly usage limits can be spent on Fable at no extra cost, from the same limits your other models use. On Pro and standard Team seats there's no such share: Fable runs on usage credits from the first request. This page goes plan by plan, then covers what happens when the Fable share runs out. The Claude facts come from Anthropic's help, pricing and docs pages, read on 3 December 2026; offers around Fable change, so check the date.

## Claude Fable usage limit by plan

| Plan or seat | Fable | Where it's paid from |
|---|---|---|
| Free | Not included | n/a |
| Pro | Available | Usage credits, from the first request |
| Max | Included | Up to half of the weekly limit, then usage credits or another model |
| Ultra | Included | Up to half of the weekly limit, then usage credits or another model |
| Team, standard seat | Available | Usage credits |
| Team, premium seat | Included | Up to half of the weekly limit, then usage credits or another model |

Anthropic's pricing page puts it in two lines: Pro has “Fable, paid with usage credits”, Max has “Fable included, up to half your weekly limit”. The Fable page adds premium seats on legacy seat-based Enterprise plans to the included group, and standard seats there to the credits group. Fable 5.2, Fable 5.1 and Fable 5 are all available on paid plans (on Enterprise, Fable 5.2 stays off until an admin turns it on).

## How the 50% share of the Claude Fable usage limit works

Anthropic's pages describe Fable's limit in two ways. The Max and Ultra pages say each plan has a weekly limit across all models and “a separate weekly limit for Fable”. The Fable page says Fable models draw from your plan's regular weekly usage limits, that up to 50% of those limits can go on Fable, and that your use of other models draws from the same limits.

So the half isn't extra usage on top of your week: if you spend half the week on Fable, the other half is left for every other model. Our reading of the two descriptions together, not Anthropic's wording: the “separate weekly limit for Fable” is that 50% cap, tracked on its own.

Two more things make the share go faster than it looks:

- **Fable uses limits faster.** Fable models use your limits faster than other Claude models, so the same task takes a bigger bite of the week on Fable.
- **The five-hour limit still applies.** Claude Code's error reference says the session and weekly limits are shared across all models. Our inference: on Max, Fable work counts toward the five-hour limit too. Verified Ultra accounts have no five-hour limit, so for them only the weekly limits apply.

## When the Fable usage limit is used up

On Max, Ultra and premium seats, Anthropic's Fable page gives two ways on: keep using Fable with usage credits, or switch to another model to stay within your plan's limits. As we read it, your other models keep working as long as the weekly limit across all models has room.

In Claude Code, an interactive session can ask first. The model docs say you can continue on Fable using usage credits or switch to your default model, or dismiss the prompt. If you dismiss it, or it closes unanswered (after five minutes by default in some sessions, such as background ones or with Remote Control connected), the turn ends without sending anything, with a message that names your session's Fable model, like:

“Fable limit reached · continuing on Fable 5.2 uses usage credits, and the prompt to confirm went unanswered · nothing was sent · answer it where this session is running, or /model to change”

Send another message and answer the prompt when it comes back, or run `/model` to pick a model that doesn't bill usage credits. In non-interactive mode (`claude -p`), Anthropic says Claude Code never asks and bills Fable to credits without asking. Our suggestion if you script Fable: set a monthly spend limit first. {{live:/blog/claude-spend-limit/}}How the monthly cap works is in [Claude spend limit](/blog/claude-spend-limit/).{{/live}}

## Fable on Pro: credits from the start

On Pro and standard Team seats, Fable isn't part of the plan's usage limits, so there's no Fable share to use up. Every Fable request is billed to usage credits at standard API rates. On Anthropic's API pricing page, Claude Fable 5.2 is $8 per million input tokens and $40 per million output tokens. In Claude Code, the `/model` picker shows “Requires usage credits” on the Fable row. [Claude usage credits](/blog/claude-usage-credits/) covers turning them on, the monthly spend limit and what they cost.

Pro and standard Team seats had a one-week exception after the Fable 5.2 launch: Fable was included, up to 50% of the weekly limits, from 9 to 16 November 2026. That week is over, and Fable is back on credits for them.

## When the Fable limit resets

Anthropic says weekly limits reset at a fixed time each week that is assigned to your account, and that Settings ▸ Usage shows your next reset. Its plan pages don't give the Fable limit a reset time of its own, so check Settings ▸ Usage for yours. [Claude limit reset time](/blog/claude-limit-reset-time/) explains how the weekly reset works.

Separate from the weekly reset, Anthropic sometimes gives a **Fable limit reset**. Using one gives back the weekly usage you've spent on Fable models, while usage on other models stays where it is; if your account has a five-hour limit, that's fully refilled too. With the Fable 5.2 launch, Max, Ultra and premium seats with paid billing before 9 November 2026 at 10:00 am PT got one to three of them by how long they'd subscribed, and those expire on 8 March 2027 at 11:59 pm PT. A reset doesn't raise your limits, and the **Reset for free** button isn't available in Claude Code in the terminal or an IDE. {{live:/blog/claude-limit-reset-for-free/}}More in [Claude limit reset for free](/blog/claude-limit-reset-for-free/).{{/live}}

## Where to see your Fable usage

Anthropic's Fable page says you can track your weekly usage and your Fable usage in your usage settings, in Claude at Settings ▸ Usage. In Claude Code, `/usage` shows your plan's windows and when each resets; the docs we read don't say whether the Fable share is one of them.

If you run several Claude setups on one Mac, cl_audit, our free app, shows Fable's weekly limit as a third row, “Fable”, on each profile's card, its panels and its menu bar icon's menu, where Anthropic's reply has one. When it's full, the row turns crimson and says when it's back, and it can [alert you](/use-cases/claude-usage-limit-alerts/) with “Fable weekly limit full” and “Fable is back”. Profile ▸ Fable's limit leaves the row out for a profile. cl_audit is an independent tool, not affiliated with Anthropic, and it doesn't change any limit or spend any credits.
