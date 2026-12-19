---
title: "Claude usage credits: what they are and what they cost"
description: "Claude usage credits keep a paid plan working past its limits at standard API rates. When they start, what they cost, and how to turn them on or off."
h1: "Claude usage credits explained: when they start and what they cost"
mainKeyword: "claude usage credits"
kind: what-is
published: 2026-11-10
updated: 2026-12-19
draft: false
author: n-uf
takeaways:
  - "Usage credits are a pay-as-you-go balance on a paid Claude plan. Once an included limit is used up, your requests go on at standard API rates, billed apart from the subscription."
  - "On Pro, Max and Ultra you turn them on yourself in Settings ▸ Usage, or with /usage-credits in Claude Code, and you can cap them with a monthly spend limit or switch them off at any time."
  - "Some models bill to usage credits from the first request: Fable on Pro and on standard Team seats, and, in Claude Code, Sonnet 4.6 with 1M context on every plan."
  - "On Team and seat-based Enterprise plans, an Owner or Primary Owner turns them on in Organization settings ▸ Usage. Members without billing access can request them with /usage-credits."
  - "A Claude spend limit is a monthly cap on usage credits only. The message names whose limit it is, and the API has its own monthly cap by usage tier."
faq:
  - q: "What are Claude usage credits, and do they expire?"
    a: "A pay-as-you-go option on Pro, Max, Ultra, Team and seat-based Enterprise plans: with them on, a full plan limit doesn't stop you, and requests are billed at standard API rates apart from your subscription. Credits bought on or after 7 December 2026 generally expire 12 months after purchase, and unused ones are removed. Earlier credits don't expire."
  - q: "How do I raise my spend limit in Claude?"
    a: "On Pro, Max and Ultra, open Settings ▸ Usage, find the Usage credits section and click Adjust limit, or run /usage-credits in Claude Code. On Team and Enterprise, an Owner changes it in Organization settings ▸ Usage. For the API, use Spend limits in the Claude Console."
  - q: "How much do Claude usage credits cost?"
    a: "There's no price per credit or per message. Usage is billed at standard API rates, which Anthropic's API pricing page lists per million tokens for each model, so the cost depends on the model and how much text goes through. Settings ▸ Usage shows your month-to-date spend, and so does /usage in Claude Code while credits are on."
  - q: "Why does Claude say usage credits are required for this model?"
    a: "On your plan, that model or feature is paid for with usage credits rather than your included limits. In Claude Code, \"Requires usage credits\" on the Fable row of /model means Fable bills to credits for you. \"Usage credits required for 1M context\" is what Anthropic calls an entitlement check, so it can appear while your limits still have room."
  - q: "What does MTD spend mean in Claude?"
    a: "MTD spend is month-to-date spend: on Team and seat-based Enterprise, what usage credits have cost so far this month. Anthropic's help pages use the term for admins, in the MTD Spend column under Spend limits by user and in the spend report's list of periods. It isn't your subscription fee."
sources:
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-12-04
  - title: "Manage usage credits for Team and seat-based Enterprise plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans"
    checked: 2026-12-04
  - title: "View usage analytics for Team and Enterprise plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans"
    checked: 2026-11-20
  - title: "Troubleshoot Claude error messages (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages"
    checked: 2026-12-03
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-04
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-05
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-03
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-03
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-12-03
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
  - title: "What is the Team plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    checked: 2026-11-05
  - title: "Manage costs effectively: add usage credits to your subscription (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-12-04
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-05
  - title: "Interactive mode: wait for a usage limit to reset (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-05
  - title: "Error reference: usage limits (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-04
  - title: "Model configuration: Fable and usage credits, extended context (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-12-04
  - title: "Claude pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-12-03
  - title: "Pricing (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    checked: 2026-12-03
  - title: "Rate limits, Spend limits (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/api/rate-limits"
    checked: 2026-11-16
  - title: "Workspaces (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/workspaces"
    checked: 2026-11-16
  - title: "cl_audit README, version 26.11.88 (n-uf/cl_audit): limits, alerts, usage credits"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
  - title: "cl_audit source at v26.11.88, Sources/DockMenu.swift (the Dock menus)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/Sources/DockMenu.swift#L1-L14"
    checked: 2026-11-23
    supports: "Both Dock menus (the Dock icon app's and the tile plug-in's) hold only the profile and its light, Claude window ▸, Quick chat, Refresh now, Dashboard and Profile settings…, since the Dock icon's panel shows the accounts, numbers and states; the credits line is not in them (cl_audit commit 3844813, 22 November 2026)."
    quote: "are short, since the Dock icon's own panel"
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Usage credits as a third bar"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-01
    supports: "26.12.0 (2026-12-01): while credits are on, a Credits bar under the 5-hour and week bars on the card and in the Dock panel, and a third row in the menu bar menu; the five cases (cap and spent, no cap, cap without amount, no amounts or currency); amber from 80% of the cap, crimson at the cap or when credits run out; grey when old; hidden while credits are off; the 'Using usage credits' line stays."
    quote: "a Credits bar shows under the 5-hour and week bars"
  - title: "cl_audit 26.12.1 CHANGELOG"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-15
    supports: "26.12.1 (2026-12-15): on the card and the Dock icon's panel Credits is a row drawn like the limits, grey while the plan pays, amber once a limit is used up, red from 80% of the cap; alerts at 50%, 80% and the cap; the menu bar menu keeps the bar and the line."
    quote: "Credits look like the limits"
related:
  - /blog/claude-usage-limit-reached/
  - /blog/claude-max-vs-pro/
  - /blog/claude-usage-limits/
  - /use-cases/claude-usage-limit-alerts/
---

Claude usage credits are a pay-as-you-go balance on a paid Claude plan. When you use up a limit your plan includes, or pick a model your plan only pays for through credits, your requests are billed to that balance at standard API rates instead of being refused. The charges come apart from your subscription. On Pro, Max and Ultra you turn credits on in Settings ▸ Usage, or with `/usage-credits` in Claude Code, and you can cap them with a monthly spend limit. On Team and Enterprise an Owner turns them on.

Everything about Claude below comes from Anthropic's help and docs pages, read on 5 November 2026 (buying, expiry and the Team steps again on 30 November, and the credits, Fable and Claude Code pages again on 4 December) and listed at the end. Where they give no number, we don't either. cl_audit is an independent tool, not affiliated with Anthropic.

## Is Claude extra usage the same as usage credits?

Yes. Extra usage is the older name. Anthropic's Claude Code commands page describes `/usage-credits` and adds "Previously `/extra-usage`". Its docs still link to the help article at an address ending in `extra-usage-for-paid-claude-plans`, and that address opens "Manage usage credits for paid Claude plans". The old wording survives in one place we found: the limit reset page says a reset doesn't refund "extra usage you've already been billed for". In Settings and in the docs, look for usage credits.

They're also not the monthly API credits that come with Max, Ultra and Team. The pricing page says those are for building on the Claude Platform, and the help page says they don't apply to usage credits in Claude, Claude Code or Claude Cowork.

## When Claude usage credits kick in

| Trigger | What happens | Anthropic's page |
|---|---|---|
| A limit your plan includes is full: a five-hour session limit, the weekly limit, or the separate weekly Fable limit on Max and Ultra | If credits are on and funded, requests switch to them and keep working | Usage credits for paid plans |
| A model or feature your plan only covers through credits | Billed to credits from the first request, with your limits still open | Fable help page, Claude Code docs |

The first row is the usual case. The second catches people out, because nothing looks full.

Fable is the main example. On Pro, and on standard seats on Team and seat-based Enterprise plans, Fable models "run on pay-as-you-go usage credits from the start". On Max, Ultra and premium seats, Fable can use up to 50% of your weekly limits; after that you either continue on credits or switch to another model.

Claude Code has a few more. Sonnet 4.6 with 1M context requires usage credits on every subscription plan, Max and Ultra included, and Opus 4.6 with 1M context requires them on Pro. Newer models, Sonnet 5 and later and Opus 4.7 and later among them, run with the 1M window by default and have no `[1m]` variant to pick. `/ultrareview` includes three free runs on Pro, Max and Ultra, then needs credits.

Your limits keep their schedule. Anthropic says session limits still reset every five hours and weekly limits once a week, credits or not ([when each one resets](/blog/claude-limit-reset-time/)). [How the 5-hour and weekly limits work](/blog/claude-usage-limits/) is a separate article.

## Why was I charged for extra usage?

A charge for usage credits (extra usage, as Anthropic's commands page shows they used to be called) comes from one of a few things, and only the first needs a full limit:

- **A limit was full and credits were on.** Your requests switched to credits at standard API rates and kept going, up to your monthly spend limit.
- **Fable on Pro or a standard Team seat.** Fable isn't part of those plans' limits, so it bills to credits from the first request, even with your bars nearly empty.
- **1M context in Claude Code.** With credits on, these bill to them: Sonnet 4.6 with 1M context on every subscription plan, and Opus 4.6 with 1M context on Pro. Anthropic calls it an entitlement check, not a used-up allowance, so it applies even while your session and weekly limits have room.
- **Scripts.** In non-interactive mode (`claude -p`), and in Agent SDK apps that don't show Claude Code's prompt, a Fable request that would bill to credits is billed without asking.
- **Auto-reload.** If it's on, a purchase is made automatically whenever your balance falls below the threshold you set.

Where to check: Anthropic's Claude Code costs page says Settings ▸ Usage, which `/usage-credits` opens, is where you check your credit balance, this month's spend and your monthly spend limit. Its help page adds that you can monitor month-to-date costs and past use, and that credits appear on your bill as additional charges, separate from the subscription. In Claude Code, `/usage` shows a usage-credits row with this month's spend while credits are on; Anthropic's costs page says the session cost figure in `/usage` is an estimate for API users and not relevant for billing. On Team and Enterprise, admins see each member's spend in the MTD Spend column.

To stop it happening again, turn usage credits off in Settings ▸ Usage, or keep them on with a monthly spend limit. In Claude Code, `/model` switches away from a Fable or `[1m]` model, and `CLAUDE_CODE_DISABLE_1M_CONTEXT=1` removes the 1M variants from the picker. Anthropic's help page says purchases are non-refundable and credits already used are never refunded. What the spend limit caps, and [what resets it](#claude-spending-cap-reached-what-resets-it), is further down. [Claude Code's cost tracking](/blog/claude-code-cost-tracker/) covers the per-session numbers.

## What Claude usage credits cost

There's no price per credit and no price per message. Anthropic says usage on credits is billed at standard API rates, and that it shows up on your bill as additional charges, separate from the subscription.

Those rates are per million tokens and differ by model. On Anthropic's API pricing page on 3 December 2026, Claude Sonnet 5.5 was $2 per million input tokens and $10 per million output tokens, and Claude Fable 5.2 was $8 and $40. Cache writes and reads have their own prices. Anthropic adds that prices and plans can change.

So a long conversation, a large attachment or a Fable request costs more than a short Sonnet exchange. Anthropic's own tips for keeping the bill down: use Haiku or the latest Sonnet for most tasks, use up your plan's included usage first, start a new chat for a new topic, keep reference documents in project knowledge instead of uploading them again, and begin with a conservative spend cap.

On Pro, Max and Ultra you pay in advance with **Buy usage credits**, and auto-reload can top the balance up when it falls below a threshold you set.

Credits bought on or after 7 December 2026 expire. Anthropic's help page, checked on 3 December 2026, says they generally expire 12 months after the purchase date, whether they came from a one-time purchase, a usage bundle or auto-reload, and unused ones are then removed from your balance. Credits bought before 7 December 2026 don't expire. Expiry can differ in some countries, under Anthropic's Consumer Credit Terms. The expiration date is shown before you confirm a purchase and on the Usage page in Settings, and Anthropic emails you before purchased credits expire. On Team and seat-based Enterprise plans, the Team help page says purchased credits expire 12 months after purchase.

## How to buy more Claude usage

On Pro, Max or Ultra, buying more usage means one of two things.

- **Usage credits.** You buy them in Settings ▸ Usage with **Buy usage credits**, in the steps below, and auto-reload can top the balance up. They carry you past a full limit at standard API rates, up to the monthly spend limit you set.
- **A bigger plan.** It raises the included limits, and Anthropic's usage-limits page says a new plan's limits apply right away when you upgrade. [Claude Max vs Pro](/blog/claude-max-vs-pro/) compares the plans, and [usage credits vs Max](#claude-usage-credits-vs-max-credits-or-a-bigger-plan), below, weighs the two.

Anthropic's pages describe no way to buy more of the plan's own 5-hour or weekly limit; credits run alongside it. A limit reset, which puts a limit back to full, is something Anthropic offers to eligible plans for free, not something you buy.

## How to turn usage credits on and off

On Pro, Max and Ultra, Anthropic's help page gives these steps:

1. Open Settings ▸ Usage in Claude and find the Usage credits section.
2. Click the toggle to turn them on, and set up a payment method if you haven't.
3. Click **Adjust limit** to set a monthly spend limit, or **Set to unlimited**.
4. Click **Buy usage credits**, choose an amount and click **Continue**. The expiration date for the purchase is shown before you confirm. Turn on auto-reload if you want it.

If you subscribed through the Claude mobile app, you can buy usage credits and set a spend limit in the app where in-app purchases are available. Auto-reload is only on the web.

To switch them off, go back to Settings ▸ Usage. You can disable them at any time, and then you have only your plan's included usage. The same page shows your balance, this month's spend and past use, kept apart from the included limits.

## Claude Code usage credits

Credits cover Claude Code in the terminal as well as chats in Claude, and both draw on the same plan limits ([how those limits are set](/blog/claude-usage-limits/) is in its own article). In Claude Code, `/usage-credits` is the shortcut: on Pro, Max and Ultra it opens Settings ▸ Usage in your browser, or prints the address when no browser can open, over SSH for example. It only works when you're signed in with your claude.ai subscription, not with an API key.

How do you know Claude Code is now using usage credits? While credits are on, `/usage` shows a usage-credits row with this month's spend against your monthly spend limit, or "Unlimited" if you set none. When your plan bills Fable to credits, Claude Code asks whether to continue on Fable using usage credits or switch to your default model. If nobody answers that prompt, for example in a background session, the turn ends with a message that names your session's Fable model, such as "Fable 5.2 now uses usage credits", and nothing is sent.

When a limit stops Claude Code, `/rate-limit-options` offers adding usage credits next to waiting for the reset and upgrading. If Claude Code is already waiting for the reset, the waiting line can say "/usage-credits to continue now", and once you've added credits that way, it checks again and carries on right away if usage is available. What each limit message means is in [the guide to a reached usage limit](/blog/claude-usage-limit-reached/).

## Claude Team usage credits: who turns them on

On Team, credits are the organization's decision (a seat on a work account next to your own plan is covered in [a Claude Team account next to a personal one](/blog/claude-team-and-personal-account/)). An Owner or Primary Owner opens Organization settings ▸ Usage, switches on **Turn on usage credits**, pays for credits, can set auto-reload, sets a monthly spend limit for the whole organization and picks which members, or everyone, can use them. Anthropic's Team page says this works for members on all seat types.

Seat-based Enterprise differs in two ways. Credits are billed at the end of each month for what was used, not prepaid. And spend limits can be set for the organization, by seat tier (Standard or Premium), or per member. Usage-based Enterprise plans are billed at API rates from the first token, so usage credits don't apply to them.

A member without billing access who runs `/usage-credits` in Claude Code confirms, and a request goes to the admins. On seat-based Enterprise, members also get a "Request usage credits" link when they reach a limit; it asks for a Premium seat or credits and then reads "Request sent to admin". Owners can switch requests off with the Usage credit requests toggle.

A limit reset doesn't refund extra usage already billed or change your usage credit balance.

## The Claude spend limit

A Claude spend limit is a monthly cap on money, not on messages. On Pro, Max and Ultra it caps the usage credits that pay for requests after a plan limit is full, and nothing else: Anthropic says your plan limits keep resetting on their schedule while credits are on, so a spend limit never lowers what your plan includes. It only decides how far past those limits you're willing to go. Settings ▸ Usage also offers "Set to unlimited", and with no limit set `/usage` in Claude Code shows "Unlimited" and no spend figure. A limit can be passed slightly: Anthropic checks it before a request and counts the tokens after, so one request may go over and the next ones are blocked.

### Which Claude spend limit did you hit?

Claude Code and the API word each limit differently. Anthropic's error reference lists the Claude Code messages, and its rate-limits page the API ones:

| Message | Whose limit it is | Where it's changed |
|---|---|---|
| "You've hit your monthly spend limit" | Your own cap on usage credits (Pro, Max, Ultra) | Settings ▸ Usage, or `/usage-credits` |
| "You've hit your individual spend limit" | A limit your organization set for you | An admin, in Organization settings ▸ Usage |
| "You've hit your org's monthly spend limit" | The organization-wide cap | An Owner, in Organization settings ▸ Usage |
| "You've hit your team's shared budget" | A pooled budget an admin gave a group you're in | An admin, in Organization settings ▸ Usage |
| "You've hit your channel's monthly spend limit" | The budget of one Slack channel | An org owner or the channel's manager, in the channel's Claude settings |
| "spend limit reached", in lower case, through a Claude apps gateway | A cap set by whoever runs your gateway | The gateway's admin |
| "You have reached your specified API usage limits" (HTTP 400) | A limit you set in the Claude Console | Spend limits in the Console |
| "…crossed its monthly API usage threshold" (HTTP 429) | The API tier's own monthly cap | A higher tier, or a request for a higher limit |

On organizations billed by usage, the Claude Code message says "usage limit" where it would say "spend limit". And when one of your plan's windows is what ran out, the message also gives that window's reset time, and access returns then without anyone raising a limit.

### How to raise the Claude spend limit

On Pro, Max and Ultra, open Settings ▸ Usage, find the Usage credits section, click **Adjust limit** and enter a new monthly amount, or choose **Set to unlimited**. `/usage-credits` in Claude Code opens the same page. When you hit your limit with credits still in the balance, Claude Code offers to raise or remove the limit without leaving the terminal; if that fails, the error reference says a message with a reason names what to change, such as a lower amount, and the generic "Could not update your spend limit" can be retried or made in Settings ▸ Usage in the browser. Anthropic's tip for a first-time setup is to begin with a conservative cap and raise it once you've seen what your use costs.

On Team and seat-based Enterprise an Owner or Primary Owner does it in Organization settings ▸ Usage with **Adjust limit**. The organization-wide limit controls total credit spend whatever individual or seat limits say, and a change takes effect immediately. Seat-based Enterprise can also limit a whole seat tier and individual members, and Enterprise plans can set limits at group level. Team can set a limit per member where that's available: if usage credits are on and the page shows "Spend by org member" instead of "Spend limits by user", your organization doesn't have per-member limits, but the organization-wide limit still works. When a member reaches their own limit, Anthropic's help page says their credits pause until the end of the month.

### The spend limit on the API

The Claude Console has two kinds, and they behave differently. Anthropic's rate-limits page says the Start, Build and Scale tiers each carry a monthly spend cap, the most your organization can spend on the API in a calendar month: $500 USD on Start, $1,000 on Build and $200,000 on Scale. Custom-tier organizations have no cap. At the cap, API usage pauses until 00:00 UTC on the first day of the next month unless you ask for a higher limit sooner; requests return HTTP 429 with the error code `enforced_spend_limit_reached` and no `retry-after` header, so retrying fails until access resumes. Moving to a higher tier restores it.

You can set a limit of your own below the cap under Spend limits in the Console, with a value that doesn't exceed your tier's cap. When usage reaches a limit you set, requests return HTTP 400 with an `invalid_request_error` whose message starts "You have reached your specified API usage limits", or "…workspace API usage limits" for a workspace's limit, and says when access resumes. Workspaces carry their own limits: you can't set spend limits on the default workspace, and Claude Code requests over the Claude Code workspace's limit are checked separately and can come back as a 429 with a `retry-after` header.

### Claude spending cap reached: what resets it?

A Claude spending cap is the same thing as the spend limit. When it's reached, any of these brings you back:

- **Raising or removing it,** as above. Anthropic says an organization-wide change goes into effect immediately; for Pro, Max and Ultra the pages we read don't say how fast.
- **A new month.** The cap is monthly. For members of Team and seat-based Enterprise plans, Anthropic's help page says credits pause until the end of the month (its FAQ says until the next billing period). For Pro, Max and Ultra, the pages we read say only that the limit is monthly, not the day it starts over.
- **Your plan's window coming back.** When it's a 5-hour or weekly window that ran out, the error reference says the message also gives that window's reset time, and you can wait for it instead. `/usage` shows each window and when it resets.

A spend limit and a plan limit are different meters: a plan limit refills on a schedule ([when each one resets](/blog/claude-limit-reset-time/)), while a spend limit is a monthly ceiling on credits. If your message names a plan reset time, waiting for it is a valid answer; if it only mentions a spend limit, raising the limit is the quick way back.

## What is MTD spend in Claude?

MTD spend is month-to-date spend: what usage credits have cost so far this month, not your subscription fee. It's an admin's term. Anthropic's help pages use it in two places, both for Team and Enterprise organizations:

- **Spend limits by user.** Anthropic's help page on usage credits for Team and seat-based Enterprise plans says this section of Organization settings ▸ Usage has an "MTD Spend" column, so Owners can track members' usage patterns and adjust seat assignments. It's the table where per-member spend limits are set. Those limits aren't available to every Team organization: if usage credits are on and the page shows "Spend by org member" instead, yours doesn't have them.
- **The spend report.** The analytics help page lists "MTD" first among the periods you can pick when you export the spend report from Settings ▸ Analytics, under "How much is Claude costing?". Total spend and Spend by model on the same page also run month-to-date, quarter-to-date, year-to-date and over one year. The report gives estimated spend per person and per model, updated daily, with data up to yesterday.

On Team and seat-based Enterprise plans, both cover usage-credit spend only; on usage-based Enterprise the spend report covers the organization's full usage. On seat-based Enterprise, spend reports appear only once credits are enabled, and usage inside the seat allowances isn't counted. On Pro, Max and Ultra the label "MTD" doesn't appear on the pages we read. Anthropic's help page says Settings ▸ Usage shows your month-to-date usage credit costs, and `/usage` in Claude Code shows this month's spend against your limit.

## Messages you may see

| Where | Message | What it means |
|---|---|---|
| Claude | "5-hour limit resets [time] - continuing with usage credits" | A limit is full and your request went through on credits |
| Claude | "Now using credits. Your plan limit resets [day] at [time]" | The same; this replaces the limit error while credits are on |
| Claude Code, `/model` | "Requires usage credits" on the Fable row | On your plan, Fable bills to credits |
| Claude Code | "API Error: Usage credits required for 1M context · run /usage-credits to turn them on (they take effect after you restart Claude Code), or /model to switch to standard context" | An entitlement check, not a used-up allowance |
| Claude Code | "You've hit your monthly spend limit · raise it at https://claude.ai/settings/usage?from=cc_cli_limit_message" | Your credits reached the spend limit you set |
| Claude Code, Team or Enterprise | "You've hit your individual spend limit · ask your admin for a higher limit", or the org's or team's version | A limit your organization set has been reached |

On Pro, Max and Ultra, when you hit your spend limit with credits still in the balance, Claude Code offers to raise or remove the limit without leaving the CLI.

One thing looks worse than it is. The "approaching your limit" warning can still be on screen at the moment you switch to credits. You haven't been cut off; the message changes to "Now using credits" once the next request goes through.

So "Now using credits" after a full limit means three things at once: one of your plan's limits is full, your work goes on at standard API rates from your credit balance, and the time in the message is when that limit comes back. Each request on credits costs money until then, up to your monthly spend limit. If you'd rather wait for the reset, on Pro, Max or Ultra turn usage credits off in Settings ▸ Usage, which `/usage-credits` opens from Claude Code; on Team and Enterprise, an admin controls them.

## Claude usage credits vs Max: credits or a bigger plan?

Plan limits refill on their own, every five hours and every week. Credits are a balance you spend down, and every token on them costs money. They sit on top of the plan and never replace its included usage.

A bigger plan raises the included limits instead. Anthropic's Max page says Max gives five times the Pro plan's usage every five hours and every week; [Claude Max vs Pro](/blog/claude-max-vs-pro/) sets the two plans side by side. On Anthropic's pricing page, Pro is $20 a month billed monthly, Max $100 and Ultra $200, so Pro to Max is $80 a month more at monthly prices. Max's monthly API credits don't count here: as above, they don't apply to usage credits.

Which costs you less depends on your own usage, and Anthropic gives no rule for it. Your own numbers answer it:

- How often did a limit stop you last month, and how long did you wait?
- What does Settings ▸ Usage, or the `/usage` row, say you spent on credits this month and before?
- How does that compare with the price difference to the next plan?

A rule of thumb of ours, not Anthropic's: if your monthly credit spend stays well under the gap, credits are cheaper; if it comes close to the gap most months, the bigger plan probably costs less, provided its limits would cover the same work. If you use Fable on Pro, count that too: Fable bills to credits there, while Max includes up to half of its weekly limit on Fable.

## See the limit coming before credits start

Credits start when a limit is full, so the useful warning comes before that. Claude shows "Approaching session limit" or "Approaching weekly limit", and Settings ▸ Usage and `/usage` show how far along you are. [Checking Claude usage on a Mac](/blog/check-claude-usage-mac/) lists the other places to look, and [how to save Claude usage](/blog/how-to-save-claude-usage/) covers using less of it.

If you keep several Claude setups on one Mac, cl_audit, our free [Claude usage tracker](/) for macOS, shows each profile's 5-hour and weekly limits in the Dock. In a profile's settings, under Alerts, Notify at sends a Mac notification when a limit reaches a level you pick, and Notify when back, on by default, sends one when a full limit resets.

![cl_audit alert settings: Notify at and Notify when back](/img/guides/alert-settings.webp "cl_audit's Alerts: Notify at a level, and Notify when back for the reset. Sample data.")

cl_audit draws usage credits as a row like the limits: on the card and in the Dock icon's panel it reads “of $164” and this month's spend; the menu bar menu keeps a bar of its own (“$6.40 of $10 this month”). It's hidden while credits are off.

What the menu bar menu's bar says depends on what Anthropic's usage reply gives:

| The reply has | The bar says |
|---|---|
| A cap and the amount spent | "$6.40 of $10", the bar filled to the share spent, and "this month" under it |
| The amount spent, no cap | "$6.40 this month", with no bar |
| A cap, but not the amount spent | "Cap $10" |
| No amounts, or no currency | "On" |

With a cap, the bar turns amber from 80% of it, and crimson once the cap is reached or the credits run out. cl_audit never makes an amount up. Credits read a while ago (the usual three missed reads) are drawn grey, as old numbers are. The menu bar icon and the Dock icon don't change.

The card and the panel no longer carry a separate “Using usage credits” line; the menu bar menu still says “Using usage credits · $4.20 spent”. With alerts on, you also hear at 50% and 80% of the cap and at the cap, and when credits are spent while the plan has room, and cl_audit sends a notification when a profile starts spending credits ("Claude Work is using usage credits · The 5-hour limit is full · $0.40 spent so far") and another when they run out. Your balance and spend limit stay in Settings ▸ Usage and `/usage`.

[How the alerts work](/use-cases/claude-usage-limit-alerts/) covers both settings, and [the install steps](/install/) are short. The [cl_audit FAQ](/faq/) says what the Dock icon shows while a limit is full.
