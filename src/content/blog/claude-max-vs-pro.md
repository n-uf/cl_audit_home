---
title: "Claude Max vs Pro: price and usage limits compared"
description: "Claude Max vs Pro, from Anthropic's own pages: price, 5-hour and weekly limits, Claude Code, usage credits, and how to check which plan fits your use."
h1: "Claude Max vs Pro: price, usage limits and how to choose"
mainKeyword: "claude max vs pro"
kind: comparison
published: 2026-11-03
updated: 2026-12-19
author: n-uf
takeaways:
  - "Anthropic's Max page says Max gives five times the Pro plan's usage every five hours and every week, at $100 a month on the web."
  - "Pro is $20 a month in the US on Anthropic's Pro page; the pricing page also shows $17 a month on the yearly plan ($200 billed up front)."
  - "Both plans include Claude Code, and Claude and Claude Code share one set of limits."
  - "Anthropic gives no message counts for either plan, so your own Settings ▸ Usage screen is the best evidence."
  - "Ultra is $200 a month with ten times Pro's weekly usage and no 5-hour limit once verified; it's the renamed Max 20x plan."
faq:
  - q: "What is the difference between Claude Max and Pro?"
    a: "Usage and price. Anthropic's Max page says Max gives five times the Pro plan's usage every five hours and every week, for $100 a month on the web against Pro's $20. Max also has a separate weekly limit for Fable, and both plans include Claude Code."
  - q: "How much more usage does Claude Max have than Pro?"
    a: "Five times, per Anthropic: five times the Pro plan's usage every five hours and every week. Anthropic doesn't turn that into a message count, because the number of messages varies with message length, attached files, the length of the chat and the model or feature you use."
  - q: "How does the Claude Max vs Pro weekly limit compare?"
    a: "Max's weekly limit is five times Pro's, and both apply across all models. Max adds a separate weekly limit for Fable; on Pro, Fable runs on usage credits instead. Each weekly limit resets at a fixed time assigned to your account, shown in Settings ▸ Usage."
  - q: "What is the difference between Claude Max and Ultra?"
    a: "Price, weekly usage and the 5-hour limit. Max is $100 a month with five times Pro's usage every five hours and every week. Ultra is $200 a month with ten times Pro's usage every week, and no five-hour limit once your account is verified. Both have a separate weekly Fable limit."
  - q: "Can I switch from Claude Pro to Max?"
    a: "Yes, you can upgrade from Pro to Max. Anthropic's help page says that when you upgrade, the new plan's limits apply right away. The Max page also covers what happens to an annual Pro plan, so if you pay yearly, read that part of the page before you switch."
sources:
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-11-02
  - title: "What is the Pro plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"
    checked: 2026-11-02
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-11-02
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-02
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-11-05
  - title: "What is the Team plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    checked: 2026-11-20
  - title: "Claude pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-11-02
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-02
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-02
  - title: "Claude Code docs: Commands (/usage)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-02
  - title: "Claude Code docs: Model configuration (Fable and usage credits)"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-11-02
  - title: "Claude Code docs: Use Claude Code in VS Code (Check account and usage)"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-11-02
  - title: "cl_audit README (n-uf/cl_audit): usage figures, usage history"
    url: "https://github.com/n-uf/cl_audit"
    checked: 2026-11-02
  - title: "Claude pricing (claude.com), re-read for the Max vs Ultra section"
    url: "https://claude.com/pricing"
    checked: 2026-12-19
  - title: "What is the Max plan? (Claude Help Center), re-read for the Max vs Ultra section"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-19
  - title: "What is the Ultra plan? (Claude Help Center), re-read for the Max vs Ultra section"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-12-19
  - title: "Claude Fable models on your plan (Claude Help Center), re-read for the Max vs Ultra section"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-19
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center), re-read for the Max vs Ultra section"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-12-19
  - title: "cl_audit README at v26.12.1 (n-uf/cl_audit): Fable's weekly limit, the dashboard"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md"
    checked: 2026-12-19
related:
  - /blog/claude-usage-limits/
  - /blog/claude-limit-reset-time/
  - /use-cases/claude-code-usage-history/
  - /dashboard/
---

Claude Max vs Pro comes down to usage and price. Anthropic's Max page says Max gives five times the Pro plan's usage every five hours and every week, and costs $100 a month on the web. Pro is $20 a month in the US, or $17 a month on the yearly plan ($200 billed up front), per Anthropic's pricing page. Both include Claude Code, which draws on the same limits as chat. Anthropic gives no message counts, so the way to choose is to look at your own usage: how often you hit the 5-hour limit, and how close you get to the weekly one.

Every figure below comes from Anthropic's help pages, Claude Code docs and pricing page, read on 2 November 2026. The pricing page shows prices before tax, and they can change. If a page doesn't say something, we don't either. For how the limits work, plan by plan, see [Claude limits by plan](/blog/claude-usage-limits/#limits-by-plan); this page is only about choosing between the two. cl_audit is an independent tool, not affiliated with Anthropic.

## Claude Max vs Pro at a glance

| | Pro | Max |
|---|---|---|
| Price | $20 a month in the US, or $17 a month on the yearly plan ($200 billed up front) | $100 a month on the web; monthly only |
| Usage | More usage than Free | 5x Pro, every 5 hours and every week |
| 5-hour limit | Yes | Yes |
| Weekly limit | Yes, across all models | Yes, across all models, plus a separate weekly limit for Fable |
| Fable (pricing page wording) | "Fable, paid with usage credits" | "Fable included, up to half your weekly limit" |
| Claude Code | Included | Included |
| Claude Code wrap-up allowance | Up to once per weekly usage period | Can apply each time you reach a 5-hour limit, within your weekly limit |
| Usage credits | Can be turned on | Can be turned on |
| Monthly API credits | None | "$100 a month in API credits to build on the Claude Platform" |

The Max price is for web subscriptions; Anthropic says mobile pricing may vary. The wrap-up allowance is explained below.

Max is sold only as a monthly subscription. If you're on a yearly Pro plan and move to Max, the Max page says that when what's left on the Pro plan is worth more than the Max price, you get the rest as a credit toward future subscription costs. The billing address has to match your old subscription's.

## Claude Pro vs Max usage limits

For Max, five times is the only multiple Anthropic gives. Its Max page applies it to both limits: five times the Pro plan's usage every five hours and every week. The Pro page says Pro has a five-hour limit and a weekly limit across all models. Max has the same two, plus the separate weekly limit for Fable.

None of these pages turn the multiple into a count. The Pro page says the number of messages you can send varies with message length, attached files, the length of the conversation and the model or feature you use. The pricing page footnote says how fast you reach a limit depends on the model, the chat length and the file size. So "five times" is a ratio between two allowances. A message count from a forum post isn't Anthropic's.

Fable is where the two plans differ most. Anthropic's Claude Code docs call the Fable models the most capable in Claude Code. Its help page on Fable says that on Max you can spend up to 50% of your weekly limits on Fable at no extra cost; that comes out of the same weekly limit, not on top of it. On Pro, Fable isn't part of the plan's limits and runs on usage credits from the start. That's what the two pricing cards mean by "included, up to half your weekly limit" and "paid with usage credits".

Then there's the wrap-up allowance. If you reach the 5-hour limit while Claude Code is partway through a response, it may finish the current step, and you'll see "Usage limit reached · wrapping up". Anthropic's Claude Code plan page says Pro gets this up to once per weekly usage period, while on Max it can apply each time you reach a 5-hour limit, within your weekly limit. The allowance counts toward the weekly limit, and Anthropic says it's rolling out gradually, so your account may not have it yet.

Older guides talk about "Max 5x" and "Max 20x". Anthropic's Max page doesn't use those names; it says five times Pro. Its Ultra page says the Max 20x plan is now called Ultra.

## Claude Max vs Ultra

Ultra is the plan above Max, and the one question after Pro vs Max is whether the step up is worth $100 more a month. The figures in this section are from Anthropic's pricing page and help pages, read on 19 December 2026; prices exclude tax and can change, and where we do arithmetic, we say so.

| | Max | Ultra |
|---|---|---|
| Price | $100 a month; monthly only | $200 a month; monthly only |
| Usage | 5x Pro, every 5 hours and every week | 10x Pro, every week |
| 5-hour limit | Yes | None once verified; a temporary limit until then |
| Weekly limit | Yes, across all models | Yes, across all models |
| Fable | A separate weekly limit; up to half your weekly limit | A separate weekly limit; up to half your weekly limit |
| Monthly API credits | $100 | $200 |
| Claude Code | Included | Included |

Anthropic's pricing page puts Ultra as "everything in Max, plus" three things: no 5-hour limit for verified accounts, ten times Pro's usage every week, and $200 a month in API credits, up from $100. Ultra's weekly allowance is twice Max's for twice the price, which is our arithmetic on Anthropic's multiples and leaves out what the extras are worth to you. Both plans are for individuals.

**The 5-hour limit is what Ultra drops.** Anthropic's Ultra page says verified Ultra accounts have no five-hour limit, and that until verification a temporary limit applies and is removed automatically. Verification is automatic, based on account and payment history; verifying a phone number at checkout doesn't remove the limit. To check yours, open Settings ▸ Usage: no "Current session" bar means you're verified. In Claude Code the wrap-up allowance doesn't apply to a verified Ultra account, because there's no five-hour limit to reach. The weekly limit is still there: what goes is the stop in the middle of an afternoon, not the cap on the week.

**Fable works the same way on both.** The models draw from your plan's regular weekly limits and use them faster than other Claude models, and up to 50% of the weekly limit can go on them at no extra cost, so a bigger weekly limit means more room for Fable in absolute terms (our arithmetic; Anthropic gives no Fable figure). [Claude usage limits](/blog/claude-usage-limits/#fables-weekly-limit) has the Fable limit in full.

**Switching.** Anthropic's Max page says moving from Max to Ultra charges a prorated amount for the rest of your billing cycle. If you've claimed the monthly API credits, you get prorated credits right away and the higher amount each cycle after. The page doesn't describe moving back down. If an older guide compares Max 5x and Max 20x, it means today's Max and Ultra: Anthropic's Ultra page says the Max 20x plan was renamed Ultra, with no price change.

**Which one.** Anthropic's pricing page calls Max "For all-day work" and Ultra "For your longest tasks", and its Claude Code plan page tells Max users who consistently hit limits to consider Ultra. Beyond that, read your own numbers for a week or two, as in the next section: if the 5-hour limit fills often, that is a wait on Max and nothing on a verified Ultra. If you reach the weekly limit well before the reset, ten times Pro's weekly usage is a different amount of room than five times. If neither limit stops you on Max, Ultra's extra headroom is room you won't use.

## Is Claude Max worth it? Check your own usage

Anthropic's pages don't tell you which plan you need. They can't, since the answer depends on your model choice, how long your chats run and what you attach. What you can do is read your own numbers for a couple of weeks.

1. **Open Settings ▸ Usage in Claude.** It shows how much you've used and the time remaining under "Current session", and your next weekly reset. Look at it at the end of a heavy day.
2. **Run `/usage` in Claude Code.** Anthropic's commands page says it shows session cost, plan usage limits and activity stats, and on Pro and Max adds a breakdown of what counts against your plan limits. In the VS Code panel, the same command opens an Account & usage dialog with usage bars for the current session and the week.
3. **Write down two things.** How many days the 5-hour limit filled up, and how much of the weekly limit was left when it reset. [When your limits reset](/blog/claude-limit-reset-time/) explains how to read those times.

If the 5-hour limit fills often and the weekly limit stays far from full, the five-hour window is what stops you. If the weekly limit runs out first, that's the cap to compare. Max multiplies both. The monthly gap is $80 ($100 for Max against $20 for Pro billed monthly). What a full limit costs you in waiting is the other side, and only you know that number.

cl_audit can do the watching. It reads the same 5-hour and weekly figures from Anthropic for each profile, using that profile's Claude Code sign-in, and shows them in the Dock. It can notify you at a level you choose and again when a profile is back (Notify when back); [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) shows how. Its history panel adds tokens per day, split by project, model and surface, and [how the usage history works](/use-cases/claude-code-usage-history/) goes through it.

![cl_audit usage history: tokens per day by project](/img/guides/usage-history.webp "The history panel: tokens per day, and where they go by project, model and surface. Sample data.")

That history has one gap. It comes from Claude Code's session files on your Mac, so it leaves out claude.ai chats, other computers and cloud sessions. The limit bars don't have that gap, because they come from Anthropic.

## Is Claude Max worth it for coding?

Both plans include Claude Code, and the Claude Code plan page says all activity in Claude and Claude Code counts against the same limits. IDE usage counts too. A long coding session spends from the allowance you'd use for chat. The usage limits article linked above lists what costs more, such as long conversations and multi-step tasks.

The $100 a month in API credits on the Max card won't help here. Anthropic's Claude Code plan page says the monthly API credits included with Max and Ultra can't be used in Claude Code or the Claude apps, including for usage credits. The pricing card says what they're for: building on the Claude Platform.

Anthropic doesn't say how many Claude Code sessions either plan covers. Your `/usage` numbers are the closest you'll get.

## Usage credits: the other way past a limit

Usage credits let you keep working without changing plan. Anthropic's help page says they're for individuals on Pro, Max and Ultra. When you use up an included limit, your requests switch to pay-as-you-go pricing on usage credits. That usage is billed at standard API rates, separately from the subscription, until you reach your monthly spend limit or your balance runs out with auto-reload off.

To turn them on, open Settings ▸ Usage, find the Usage credits section and click **Enable**. You add a payment method, can set a monthly spend limit, and prepay with **Add funds**. Anthropic says usage credits apply to Claude conversations and to Claude Code terminal usage.

What you'd spend on credits depends on how far past the limits you go. Anthropic gives no figure to set against the $80 gap, so that number also has to come from your own usage. The API rates, the spend limit and where to see this month's spend are in [our usage credits article](/blog/claude-usage-credits/), and if a message says you've hit a spend limit, [raising a Claude spending limit](/blog/claude-usage-credits/#the-claude-spend-limit) starts with working out which one it is.

## Watching either plan

On Pro or Max, the 5-hour and weekly limits are the two numbers to watch, and the [Claude usage dashboard](/dashboard/) demo shows what cl_audit's cards for them look like. On Max and Ultra, cl_audit's cards and menus add a third row for Fable's weekly limit, unless you turn it off for the profile (Profile ▸ Fable's limit), and an Ultra profile's card shows the week alone, since there's no 5-hour limit to draw. It needs Claude Code signed in for each profile.

A Team seat from work is separate from either plan. Anthropic's Team page says its limits are per member and can't be shared or transferred, so a seat next to a personal Max plan is two accounts with two sets of limits; [a Team seat and a personal Claude account](/blog/claude-team-and-personal-account/) explains how they stay apart.
