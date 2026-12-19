---
title: "Claude Max vs Ultra: price, limits and which to choose"
description: "Claude Max vs Ultra, from Anthropic's own pages: $100 vs $200 a month, 5x vs 10x Pro's usage, the 5-hour limit and how to tell which one you need."
h1: "Claude Max vs Ultra: price, usage limits and how to choose"
mainKeyword: "claude max vs ultra"
kind: comparison
published: 2026-12-20
updated: 2026-12-20
draft: true
author: n-uf
takeaways:
  - "Anthropic's pricing page lists Max at $100 a month with 5x Pro usage every 5 hours and every week, and Ultra at $200 a month with 10x Pro usage every week."
  - "Verified Ultra accounts have no 5-hour limit; Max has one. Until Anthropic verifies an Ultra account, a temporary limit applies."
  - "Both plans have a weekly limit across all models and a separate weekly limit for Fable, which can use up to half of the weekly limit."
  - "Ultra is the renamed Max 20x plan. The monthly API credits on both plans can't be used in Claude Code or the Claude apps."
  - "Anthropic's only advice is that Max users who consistently hit limits should consider Ultra; Settings ▸ Usage shows whether you do."
faq:
  - q: "What is the difference between Claude Max and Ultra?"
    a: "Price, weekly usage and the 5-hour limit. Max is $100 a month with five times Pro's usage every five hours and every week. Ultra is $200 a month with ten times Pro's usage every week, and no five-hour limit once your account is verified. Both have a separate weekly Fable limit."
  - q: "Is Claude Ultra the same as Max 20x?"
    a: "Yes, per Anthropic. Its Ultra help page says the Max 20x plan is now called Ultra, and existing Max 20x subscribers moved to Ultra automatically with no change in price. Older guides that mention Max 5x and Max 20x are describing today's Max and Ultra."
  - q: "Does Claude Ultra have a 5-hour limit?"
    a: "Not once verified. Anthropic says verified Ultra accounts have no five-hour limit, while an unverified account has a temporary limit that is removed automatically after verification. To check, open Settings ▸ Usage: if there is no \"Current session\" bar, your account is verified."
  - q: "Can I upgrade from Claude Max to Ultra?"
    a: "Yes. Anthropic's Max page says that moving from Max to Ultra charges a prorated amount for the rest of your billing cycle. If you've claimed the monthly API credits, you get prorated credits right away and the higher amount from the next cycle. The page doesn't describe moving down from Ultra."
  - q: "How much more usage does Claude Ultra have than Max?"
    a: "Anthropic's pricing page gives five times Pro's usage for Max and ten times Pro's weekly usage for Ultra, so Ultra's weekly allowance is twice Max's. That is our arithmetic on Anthropic's multiples. Anthropic gives no message counts for either plan, because usage depends on length, model and features."
sources:
  - title: "Claude pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-12-19
    supports: "Max $100 per month, 5x Pro usage every 5 hours and every week, Fable included up to half your weekly limit, $100 a month in API credits for the Claude Platform; Ultra $200 per month, everything in Max plus no 5-hour limit for verified accounts, 10x Pro usage every week and $200 a month in API credits, up from $100 on Max; taglines For all-day work (Max) and For your longest tasks (Ultra); prices exclude tax and may change."
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-19
    supports: "Max is $100 per month, monthly only, for individuals; five times the Pro plan's usage every five hours and every week; five-hour limit, weekly limit across all models and a separate weekly limit for Fable; fixed weekly reset time; Max to Ultra is prorated, and claimed monthly API credits are prorated right away; benefits list includes priority access, Claude Code, longer tasks, monthly API credits and a Claude profile (beta)."
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-12-19
    supports: "Ultra is $200 per month, monthly only, for individuals; 10 times the Pro plan's usage every week; no five-hour limit for verified accounts, a temporary limit until then, automatic verification, no Current session bar in Settings > Usage means verified; weekly limit across all models and a separate weekly limit for Fable; Max 20x was renamed Ultra at no price change."
    quote: "No five-hour limit for verified accounts"
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-19
    supports: "On Max and Ultra, Fable models draw from the regular weekly limits and use them faster than other models; up to 50% of the weekly limit can go on Fable at no extra cost; at the Fable limit you can use usage credits or switch model."
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-12-19
    supports: "Monthly API credits included with Max and Ultra can't be used in Claude Code or the Claude apps; limits are shared across Claude and Claude Code; the wrap-up allowance applies on Max each time a 5-hour limit is reached, not on verified Ultra, which has no five-hour limit; with a temporary limit on Ultra, the wrap-up allowance works as on Max until the limit is removed; Max users who consistently hit limits are told to consider Ultra."
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-19
    supports: "Settings > Usage shows the current session with time remaining and the next weekly reset; the weekly reset is at a fixed time assigned to the account; the page gives no numeric allowances."
  - title: "cl_audit 26.12.1 README (n-uf): The dashboard, Fable's weekly limit"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md"
    checked: 2026-12-19
    supports: "A plan without a 5-hour limit (Ultra) shows the week alone on cl_audit's cards; Max and Ultra profiles show Fable's weekly limit as a third row."
related:
  - /blog/claude-max-vs-pro/
  - /blog/claude-usage-limits/
  - /blog/claude-limit-reset-time/
  - /blog/claude-fable-usage-limit/
---

Claude Max vs Ultra comes down to usage and one limit. Anthropic's pricing page lists Max at $100 a month, with five times the Pro plan's usage every five hours and every week. Ultra is $200 a month, with ten times Pro's usage every week and no five-hour limit once your account is verified. Everything about the plans below comes from Anthropic's own pages, read on 19 December 2026; where we do the arithmetic, we say so. Prices exclude tax and can change.

## Claude Max vs Ultra at a glance

| | Max | Ultra |
|---|---|---|
| Price | $100 a month; monthly only | $200 a month; monthly only |
| Usage | 5x Pro, every 5 hours and every week | 10x Pro, every week |
| 5-hour limit | Yes | None once verified; a temporary limit until then |
| Weekly limit | Yes, across all models | Yes, across all models |
| Fable | A separate weekly limit; up to half your weekly limit | A separate weekly limit; up to half your weekly limit |
| Monthly API credits | $100 | $200 |
| Claude Code | Included | Included |
| Pricing page tagline | "For all-day work" | "For your longest tasks" |
| Everything else | Everything in Pro | Everything in Max |

The prices are for web subscriptions; Anthropic says mobile pricing may differ by app platform. Both plans are for individuals. Anthropic's help pages send organisations to Team and Enterprise.

## What Ultra adds to Max

Anthropic's pricing page puts Ultra as "everything in Max, plus" three things: no 5-hour limit for verified accounts, ten times Pro's usage every week, and $200 a month in API credits, up from $100 on Max. Nothing else is listed as different there. The help pages name the same benefits for both plans: priority access to new models, features and products, Claude Code under one subscription, longer background tasks, and a Claude profile (beta).

## Claude Ultra vs Max usage: five times or ten times Pro

Both plans are sized as multiples of Pro, and Anthropic gives no message or token counts for either. Its usage-limits page says what a message costs depends on conversation length and complexity, the features you use, the model and the effort level.

So the multiples are all there is to compare, whether you're weighing Max vs Ultra or Pro vs Max vs Ultra. Max: five times Pro's usage every five hours and every week. Ultra: ten times Pro's usage every week. That makes Ultra's weekly allowance twice Max's, for twice the price. Both come to $20 for each Pro's worth of weekly usage ($100 for five, $200 for ten). That's our arithmetic on Anthropic's figures, not a claim from its pages, and it leaves out what the extras are worth to you.

Both plans keep a weekly limit across all models, and both reset it at a fixed time assigned to your account. Anthropic says your reset day and time don't change with when you start using Claude or when your subscription began. Settings ▸ Usage shows your next reset; [when Claude's limits reset](/blog/claude-limit-reset-time/) shows how to read it.

## The 5-hour limit: what Ultra drops

On Max, the 5-hour limit is a session limit: the period starts with your first message and the limit resets in full five hours later. Anthropic's Ultra page says verified Ultra accounts have no five-hour limit. Until verification, a temporary limit applies, and Anthropic removes it once the account is verified.

Verification is automatic. The Ultra page says it's based on account and payment history, and that verifying a phone number at checkout doesn't remove the limit. To check yours, open Settings ▸ Usage. If there's no "Current session" bar, your account is verified.

One consequence in Claude Code. If you reach the 5-hour limit while Claude Code is partway through a response, a wrap-up allowance may let it finish the step in progress; it shows "Usage limit reached · wrapping up". Anthropic's plan page says on Max this can apply each time you reach a 5-hour limit, within your weekly limit, and that on a verified Ultra account it doesn't apply, because there's no five-hour limit to reach. While an Ultra account still has its temporary limit, the allowance works as on Max. The allowance counts toward the weekly limit, and Anthropic says it's rolling out gradually.

The weekly limit is still there on Ultra. What goes is the stop in the middle of an afternoon, not the cap on the week.

## Fable on Max and Ultra

Max and Ultra treat Fable the same way. Anthropic's Fable page says the models draw from your plan's regular weekly limits, "use them faster than other Claude models", and that you can use up to 50% of your weekly usage limits on them at no extra cost. When you reach the Fable limit, you can keep using Fable with usage credits or switch to another model. On Pro, Fable isn't in the plan's limits at all and runs on usage credits.

Because the Fable limit is a share of the weekly limit, a bigger weekly limit means more room for Fable in absolute terms: half of ten times Pro against half of five times. That's our arithmetic again; Anthropic's page gives no Fable figure. The Fable limit has its own article: [Claude Fable usage limit](/blog/claude-fable-usage-limit/).

## API credits and Claude Code

Max includes $100 a month in API credits for the Claude Platform, and Ultra $200. Read the small print before counting them as extra usage. Anthropic's Claude Code plan page says the monthly API credits included with Max and Ultra can't be used in Claude Code or the Claude apps, including for usage credits. They're for building on the Claude Platform. If you mostly use Claude and Claude Code, those credits don't change your limits.

What does work past a limit is usage credits, which are separate: [Claude usage credits](/blog/claude-usage-credits/) explains them. Claude and Claude Code share one set of limits on both plans, so a long chat and a long coding session spend from the same allowance.

## Switching from Max to Ultra

Anthropic's Max page says that moving from Max to Ultra charges a prorated amount for the rest of your billing cycle. If you've claimed the monthly API credits, you get prorated credits right away, then the higher amount each cycle after. The page doesn't describe moving back down, so check that before you upgrade if you might want to.

If an older guide compares Max 5x vs 20x, it means today's Max and Ultra. Anthropic's Ultra page says the Max 20x plan was renamed Ultra, and existing subscribers moved over automatically at no price change. The old name's 20x isn't today's figure: the pricing page gives Ultra ten times Pro's weekly usage, and Max five times Pro's usage.

## Claude Max vs Ultra: which one do you need?

Anthropic's guidance is short. The pricing page calls Max "For all-day work" and Ultra "For your longest tasks", and its Claude Code plan page tells Max users to consider Ultra if they consistently hit limits. Beyond that, the question is what actually stops you now. Look at your own numbers for a week or two, in Settings ▸ Usage, or with `/usage` in Claude Code, and write down two things.

- **How often the 5-hour limit fills.** On Max that's a wait. Ultra, once verified, has no such limit, and that's something Max can't give you at any usage.
- **How much of the week is left at the reset.** If you reach the weekly limit well before the reset, ten times Pro's weekly usage is a different amount of room than five times. If you finish the week with a lot left, neither multiple is your problem.

If neither limit stops you on Max, Ultra's extra headroom is room you won't use. For the same question one step down, with the same method, see [Claude Max vs Pro](/blog/claude-max-vs-pro/).

## Seeing how much of your plan you use

Before you pay $100 more a month, it helps to see the numbers over time rather than on the day you hit a limit. cl_audit is our free Mac app for that: it reads the same 5-hour and weekly figures from Anthropic for each profile, using that profile's Claude Code sign-in, and shows them in the Dock and on a card per profile. On Max and Ultra, the cards and menus add a third row for Fable's weekly limit, unless you hide it, and an Ultra profile's card shows the week alone, since there's no 5-hour limit to draw. Its usage history adds tokens per day, split by project, model and surface, read from Claude Code's session files on your Mac. That history leaves out claude.ai chats and other computers; the limit bars come from Anthropic and don't.

cl_audit is an independent tool, not affiliated with Anthropic. The [Claude usage limits](/blog/claude-usage-limits/) article has every plan's limits side by side, and [how to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares ways to watch them.
