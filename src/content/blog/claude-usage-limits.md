---
title: "Claude usage limits 2026: every plan's 5-hour, weekly limits"
description: "Claude usage limits by plan, Free to Ultra: the 5-hour and weekly Claude limits, what counts toward them, and how to check what you have left."
h1: "Claude usage limits explained: the 5-hour and weekly limits"
mainKeyword: "claude usage limits"
kind: what-is
published: 2026-11-02
updated: 2026-12-19
author: n-uf
takeaways:
  - "Paid Claude plans have two usage limits: a session limit that resets every five hours and a weekly limit that resets once a week."
  - "The 5-hour period starts with your first message; the weekly reset happens at a fixed time assigned to your account."
  - "claude.ai, Claude Code and Claude Desktop all count toward the same limit."
  - "Anthropic gives plan sizes as multiples of Pro (Max five times, Ultra ten times a week), not as message counts. In May 2026 it doubled Claude Code's five-hour limits; the announcement doesn't mention weekly limits."
  - "Your exact figures and next reset are in Settings ▸ Usage, or in Claude Code with /usage."
faq:
  - q: "What is the Claude 5-hour limit?"
    a: "It's the session limit on paid plans: how much you can use Claude within a five-hour period. The period starts when you send your first message, and the limit resets in full five hours later. Settings ▸ Usage shows the time remaining under \"Current session\"."
  - q: "What is the Claude weekly limit?"
    a: "It's a second cap across all models that resets once a week, at a fixed time assigned to your account. Max and Ultra have a separate Fable weekly limit: up to half of the weekly limit can go on Fable models. Settings ▸ Usage shows your next reset, and starting late in the week doesn't move it."
  - q: "How do I know if I'll hit my Claude weekly limit?"
    a: "Compare two numbers: the share of the week used and the share of the week gone. Settings ▸ Usage shows your weekly progress bar and your next reset, and your week began seven days before that reset. If you've used a bigger share than has passed, you're ahead of the clock and likely to reach the limit before it resets."
  - q: "What is the difference between the Claude session limit and the weekly limit?"
    a: "The session limit resets in full five hours after your first message. The weekly limit applies across all models and resets at a fixed time each week assigned to your account, whatever day you start. A paid plan has both, and one burst of heavy use can empty the weekly one before the session window ends."
  - q: "Is the Claude Code limit per developer or shared by the team?"
    a: "Per developer. On Team and Enterprise seats, each member's Claude Code usage draws on their own seat allowance, with five-hour and weekly windows shared with Claude chat. On the Claude Console API, rate limits belong to the organization, so one developer can briefly use more than an even share; there, only the Claude Code workspace caps spend per user."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-11
  - title: "Usage limit best practices (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
    checked: 2026-12-11
  - title: "Customize your status line, Rate limit usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline#rate-limit-usage"
    checked: 2026-12-11
  - title: "Get started with Claude, Free plan limits (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8114491-get-started-with-claude"
    checked: 2026-12-04
  - title: "What is the Pro plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"
    checked: 2026-12-04
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-12-04
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-12-04
  - title: "What is the Team plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    checked: 2026-12-04
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-20
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-12-03
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-11
  - title: "Anthropic announcement of 6 May 2026: Claude Code limits and peak hours (Anthropic news)"
    url: "https://www.anthropic.com/news/higher-limits-spacex"
    checked: 2026-12-03
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-03
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-03
  - title: "Error reference, Usage limits (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-04
  - title: "Manage costs effectively, for Teams and Enterprise and the Claude Console (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-20
  - title: "Workspaces, the Claude Code workspace (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/workspaces"
    checked: 2026-11-20
  - title: "Models, usage, and limits in Claude Code (Claude Help Center)"
    url: "https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code"
    checked: 2026-11-20
  - title: "Claude Fable 5.2 launch offers (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17506494"
    checked: 2026-12-03
  - title: "Model configuration, Fable and usage credits (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-12-03
  - title: "cl_audit README at v26.12.1 (n-uf/cl_audit): Fable's weekly limit and usage credits"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md#fables-weekly-limit-and-usage-credits"
    checked: 2026-12-19
  - title: "cl_audit CHANGELOG at v26.12.1, entry 26.11.0 (Fable's weekly limit)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-19
related:
  - /blog/claude-limit-reset-time/
  - /blog/check-claude-usage-mac/
  - /use-cases/claude-usage-limit-alerts/
---

Claude usage limits cap how much you can use Claude in a given stretch of time. When people talk about Claude limits, they mostly mean the two on a paid plan: a session limit, the "5-hour limit", that resets five hours after your first message, and a weekly limit that resets once a week at a time fixed for your account. Anthropic's help page also says claude.ai, Claude Code and Claude Desktop draw on the same limit, so a long coding session and a long chat spend from one budget. How much each limit holds depends on your plan, from Free to Ultra.

Everything below about Claude comes from Anthropic's own help and docs pages, mostly as of December 2026, listed at the end. Where those pages give no figure, we don't give one either.

## Claude limits at a glance

What Anthropic's pages say, read on 4 December 2026. "Not stated" means they say nothing on that point.

| Plan | 5-hour limit | Weekly limit | What counts | How to check |
|---|---|---|---|---|
| Free | Yes, resets every five hours | Not stated | Your chats; how many messages varies with demand | Not stated; Claude tells you when you reach the limit |
| Pro | Yes | Yes, across all models | All models; Fable runs on usage credits instead | Settings ▸ Usage, or `/usage` in Claude Code |
| Max | Yes, 5x Pro's | Yes, 5x Pro's, plus a separate weekly limit for Fable | All models, with Fable also on its own limit | Settings ▸ Usage, or `/usage` |
| Ultra | None once verified; a temporary limit until then | Yes, 10x Pro's, plus a separate weekly limit for Fable | All models, with Fable also on its own limit | Settings ▸ Usage, or `/usage`; no Current session bar means you're verified |
| Team, Standard seat | A per-session allowance, 1.25x Pro's | Yes, across all models | Each member's own use; not a team pool | Settings ▸ Usage, or `/usage` |
| Team, Premium seat | A per-session allowance, 6.25x Pro's | Yes, across all models | Each member's own use; not a team pool | Settings ▸ Usage, or `/usage` |

On every plan, what a message costs depends on its length and attachments, the length of the conversation, the model, the features you use and the effort level. Anthropic gives no message or token counts, only these multiples of Pro.

## What changed in 2026

Anthropic's pages, read again on 3 December 2026, show four things that are new or changing.

- On 6 May 2026 Anthropic doubled Claude Code's five-hour limits for Pro, Max, Team and seat-based Enterprise plans, and removed the peak-hours limit reduction on Claude Code for Pro and Max. The announcement is about the five-hour limit in Claude Code and gives no end date.
- The Max 20x plan is now called Ultra.
- Fable is capped at half the weekly limit on Max, Ultra and premium Team seats. On Pro and standard Team seats it runs on usage credits.
- Usage credits will expire: those bought on or after 7 December 2026 generally expire 12 months after purchase.

## What are Claude's usage limits?

Anthropic's help page calls usage limits a kind of conversation budget. They control how much you can interact with Claude, or how long you can work with Claude Code, before you have to wait for a reset. Paid plans have a session limit that resets every five hours and weekly limits that reset once a week. The Free plan, per Anthropic's getting-started page, has a session-based limit that also resets every five hours. None of these pages describes a daily limit; [Claude daily limit reached](/blog/claude-usage-limit-reached/#claude-daily-limit-reached) covers what people usually mean by one.

Two details are easy to miss.

Usage limits are not length limits. A length limit is about the context window: how much text one chat can hold. You can hit a length limit with plenty of usage left, and the other way round. Anthropic treats them as separate things, and this article is only about usage.

The limits can also change. The help page says Anthropic may adjust usage limits at its discretion to manage capacity, for example with weekly and monthly caps or limits on certain models and features, and that it doesn't guarantee uninterrupted service. A number from a forum post last spring is a snapshot, nothing more.

Peak hours: we found no peak-hour times on Anthropic's pages. Its Pro page promises "Priority access to Claude during high-traffic periods" and says additional usage limits may apply to manage capacity. The 6 May change covers Claude Code only.

## The 5-hour limit: how long it lasts and when it resets

The 5-hour limit, also called the session limit, is how much you can use Claude within a five-hour period. In Anthropic's words, the period starts when you send your first message, and your limit resets in full five hours later. So a session lasts five hours on the clock from your first message, however much or little you use in it. Reach the limit sooner and you can use Claude again once it resets.

Say your first message goes out at 09:10. The window ends at 14:10. Use most of it by 11:00 and you wait until 14:10; use a little and you have room the whole time. (The times are our example, not Anthropic's.)

Settings ▸ Usage shows it under "Current session", with the time remaining.

Verified Ultra accounts don't have a five-hour limit at all. More on that under the plans.

For how to read the exact reset time, see [when Claude limits reset](/blog/claude-limit-reset-time/).

## The weekly limit

The weekly limit is the slower cap. It applies across all models, and Anthropic's Max and Ultra pages add a separate weekly limit for Fable: its Fable page says up to half of your weekly limit can go on Fable models. It resets at a fixed time each week that is assigned to your account.

Anthropic's help page says your reset day and time stay the same no matter when you start using Claude or when your subscription begins, and you get your full weekly allowance each cycle. So waiting a day to start doesn't move the reset. Settings ▸ Usage shows your next reset time.

Both limits run at once. Claude Code's error reference says usage counts against the session and weekly allowances at the same time, and that one burst of heavy activity, such as a large workflow fanout, can use up the weekly allowance before the session window resets. Roughly: the 5-hour limit stops you on a busy afternoon, the weekly one on a busy week.

### Session limit vs weekly limit

| | Session limit | Weekly limit |
|---|---|---|
| Also called | The 5-hour limit | The weekly usage limit |
| Window | Five hours, starting at your first message | One week |
| Resets | In full, five hours after that first message | At a fixed time each week assigned to your account |
| Clock starts | At your first message | It doesn't: your reset day and time stay the same, whenever you start using Claude |
| Applies to | All models | All models; Max and Ultra also have a separate weekly limit for Fable |
| What Claude Code shows | `You've hit your session limit · resets 3:45pm` | `You've hit your weekly limit · resets Mon 12:00am` |

A session limit isn't a length limit either: a long conversation can reach the context window with both limits nowhere near full. What Anthropic lists as driving either limit (message length and attachments, conversation length, tools, the model, the effort level) is under [what counts toward the limits](#what-counts-toward-claude-usage-limits).

### Fable's weekly limit

The Fable limit is the share of the weekly limit that can go on Fable models. On Max, Ultra and premium Team seats, Anthropic says up to 50% of your weekly usage limits can go on Fable at no extra cost, from the same limits your other models use. On Pro and standard Team seats there's no such share: Fable runs on usage credits from the first request, and Fable isn't available on Free. Anthropic's Fable page adds premium seats on legacy seat-based Enterprise plans to the included group, and standard seats there to the credits group.

Anthropic's pages describe it in two ways. The Max and Ultra pages say each plan has a weekly limit across all models "and a separate weekly limit for Fable". The Fable page says Fable models draw from your plan's regular weekly limits, up to 50% of them, and that your other models draw from the same limits. The half isn't extra usage on top of your week: spend half the week on Fable and the other half is left for every other model. Our reading of the two together, not Anthropic's wording: the separate Fable limit is that 50% cap, tracked on its own. Anthropic also says Fable uses your limits faster than other Claude models, so the same task takes a bigger bite of the week. Our inference: Fable work counts toward the five-hour limit too, since Claude Code's error reference says session and weekly limits are shared across all models.

When the Fable share is used up, you can keep using Fable on usage credits or switch to another model, and your other models keep working while the weekly limit across all models has room (our reading). In Claude Code, an interactive session can ask first: continue on Fable with usage credits, or switch to your default model. If you dismiss the prompt, or it goes unanswered (after five minutes by default in some sessions, such as background ones or with Remote Control connected), the turn ends with nothing sent and a message such as "Fable limit reached · continuing on Fable 5.2 uses usage credits, and the prompt to confirm went unanswered". Send another message and answer the prompt, or run `/model` to pick a model that doesn't bill credits. In non-interactive mode (`claude -p`) Anthropic says Claude Code never asks and bills Fable to credits. Our suggestion if you script Fable: set a monthly spend limit first, which [usage credits explained](/blog/claude-usage-credits/#the-claude-spend-limit) covers.

Anthropic sometimes gives a **Fable limit reset**. Using one gives back the weekly usage you spent on Fable models while usage on other models stays where it is, and if your account has a five-hour limit, that's refilled in full too. For the Fable 5.2 launch, Max, Ultra and premium seats with paid billing before 9 November 2026 at 10:00 am PT got one to three of them, depending on how long they'd subscribed, and those expire on 8 March 2027 at 11:59 pm PT. A reset doesn't raise any limit, and the "Reset for free" button isn't available in Claude Code in the terminal or an IDE; [how to get a Claude limit reset](/blog/claude-limit-reset-time/#claude-limit-reset-for-free) goes through it.

How cl_audit shows it, from its README at v26.12.1: where Anthropic's reply has a Fable limit, each profile's card, its panels and the menu bar icon's menu get a third row, "Fable" ("Fable · week" in the large panel). Full, the row turns crimson and says when it's back ("full · back Thu 09:00"). It doesn't take the full-limit box or the countdown face, because the profile can still work with other models, and the Dock icon keeps its two bars. It can alert you with "Fable weekly limit full" and "Fable is back", and Profile ▸ Fable's limit leaves the row out for a profile. [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) has the settings.

## Limits by plan

Anthropic doesn't publish message counts or token figures. Its plan pages say which kinds of limit each plan has and, for some plans, give a multiple of Pro; [the table at the top](#claude-limits-at-a-glance) has them side by side, and a "Pro gets N messages" or "N tokens per five hours" figure you see elsewhere isn't Anthropic's. For prices and how to tell which plan your own usage needs, see [Claude Max vs Pro](/blog/claude-max-vs-pro/).

Three things the table can't say:

- **Free** has a session-based limit that resets every five hours, and Anthropic's getting-started page gives no message count, only that it varies with demand. It doesn't mention a weekly limit, which is why the table says "not stated". The page adds that Anthropic may apply other kinds of limits to keep access fair.
- **The names changed.** Anthropic's Ultra page says the Max 20x plan is now called Ultra, and existing Max 20x subscribers moved to it automatically with no price change. An older guide that talks about "Max 5x and Max 20x" means today's Max and Ultra.
- **Ultra has no five-hour limit once verified.** Anthropic verifies Ultra accounts automatically, and until then a temporary limit applies. To check yours, open Settings ▸ Usage: no "Current session" bar means you're verified.

Enterprise isn't in the table. Anthropic's usage page splits it in two: seat-based Enterprise plans can buy usage credits like other paid plans, and usage-based Enterprise plans are billed by consumption.

### Claude Team: the 5-hour and weekly limits, per member

On Team plans, limits are per member, not shared by the team. Anthropic's Claude Code costs page says each member draws on their own seat allowance, which resets on a rolling five-hour window and a weekly window, is shared with chat and Cowork, and is sized by seat tier, Standard or Premium. One person reaching their limit doesn't affect anyone else, and usage can't be moved between members, because each seat is for one named person. A Team seat and a personal plan on one email are two separate accounts with their own limits; [Claude team and personal account on one Mac](/blog/claude-team-and-personal-account/) shows how to keep them apart.

### Claude Code limits per developer, on Team and the API

Which Claude Code limit a developer meets depends on how they sign in. This is from Anthropic's Claude Code costs page, read again on 20 November 2026.

- **On a Pro, Max or Ultra plan,** Claude Code has no allowance of its own: it counts toward the same limits as claude.ai and Claude Desktop, and so does Claude Code in an IDE. The table above has the plan multiples.
- **On a Team or Enterprise seat,** each member's Claude Code usage draws from their own seat allowance: the five-hour and weekly windows, shared with Claude chat and Cowork and sized by seat tier, Standard or Premium. It isn't a team pool. Past it, [usage credits](/blog/claude-usage-credits/) carry on if an admin turned them on, with spend limits for the organization, a group or one member.
- **On the Claude Console (API),** there's no seat allowance. Usage is billed per token to the organization, and an admin can set spend limits per workspace. Rate limits belong to the organization, so, Anthropic says, one developer can briefly use more than an even share while the others are idle. Anthropic's workspaces page says the automatically created Claude Code workspace is the only one that supports per-user monthly spend limits.

One catch: if an `ANTHROPIC_API_KEY` environment variable is set, Anthropic's help page says Claude Code uses that key instead of your subscription. Usage is then charged at API rates and the plan's included usage isn't touched, so a profile that signs in with a key has no plan limits for any tool to read.

A developer who sees "You've hit your session limit" or "You've hit your weekly limit" has reached a seat window. It covers all models, so switching with `/model` doesn't help.

## What counts toward Claude usage limits

Anthropic's help page names the length and complexity of your conversations, the features you use, the model you're chatting with and the effort level you've selected. Its best-practices page breaks that down:

- message length and the size of attached files
- the length of the current conversation
- tool use, such as Research and web search
- model choice and effort level
- creating artifacts
- multi-step tasks, like running code, creating files or browsing websites

Some things cost less. Anthropic says content in projects is cached and counts less against your limits when reused, and that Claude remembers context from earlier in the conversation, so you don't need to repeat it.

Long chats cost more. With code execution on, Claude summarizes earlier messages as a conversation nears the context window, and the help page says conversations that trigger this automatic context management consume more of your usage limit. Its advice: start a new conversation if you're close to a limit in a long one. {{live:/blog/how-to-save-claude-usage/}}The habits that follow from all this, in claude.ai, Claude Desktop and Claude Code, are in [how to save Claude usage](/blog/how-to-save-claude-usage/).{{/live}}

The budget is shared across surfaces. Usage on claude.ai, Claude Code and Claude Desktop counts toward the same limit, and Anthropic's Claude Code plan page says IDE usage does too. On a Pro or Max plan, your terminal sessions and your chats come out of one allowance. Seeing where those tokens go is a different job from reading the limit bars; [checking Claude usage on a Mac](/blog/check-claude-usage-mac/) goes through the options.

Claude Code can also stop you on one model family ("You've hit your Opus limit"), where switching models with `/model` keeps you working; the session and weekly limits are shared across all models, and switching doesn't help there.

## How to see your usage

**In Claude, on the web or in Desktop.** Open Settings ▸ Usage. It shows "Current session" for the 5-hour limit with the time remaining, and your next weekly reset. Claude Code's docs add that in the Desktop app you can click the usage ring to watch what's left.

**In Claude Code.** Run `/usage`. Anthropic's commands page says it shows session cost, plan usage limits and activity stats; on Pro, Max, Ultra, Team and Enterprise plans it adds a breakdown of what counts against your plan limits, by skill, subagent, plugin and MCP server, with suggested changes. `/cost` and `/stats` are aliases. The Session block's dollar figure is for API users and isn't your bill on a subscription. The breakdown can be switched between the last 24 hours and the last 7 days with `d` and `w`, and it's computed from this machine's session history, so use from other devices or claude.ai isn't in it. A message such as "rate limited until 3:14am" in `/usage` means Claude Code can't fetch your limits until then, not that your work is limited. For a constant readout, the error reference says you can add the `rate_limits` fields to a custom status line.

**Warnings.** Claude Code can warn you before a window runs out, with a message such as "You've used 85% of your session limit" and the reset time. Anthropic's Claude Code plan page says you'll see warnings as you approach any limit. To get them as macOS alerts instead, see [how cl_audit's alerts work](/use-cases/claude-usage-limit-alerts/).

**With more than one Claude setup on a Mac,** opening Settings ▸ Usage in each one gets old fast; [how to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares the ways, cl_audit among them.

## Is your week on pace?

The weekly limit is the one that tends to arrive as a surprise: it moves slowly all week, then runs out. You can see it coming with two percentages and a clock. Anthropic's pages don't describe a pace check, so what follows is our method, built on the figures they say Settings ▸ Usage shows.

1. **Find your reset.** Settings ▸ Usage shows your next weekly reset. Anthropic says it falls at a fixed time assigned to your account, so your week began seven days before it.
2. **Work out how much of the week has gone.** Say your reset is Thursday at 09:00 and it's now Monday at 09:00. Four of the seven days are gone, about 57%.
3. **Compare it with how much you've used.** Anthropic's best-practices page says Settings ▸ Usage shows progress bars for your session and weekly limits. At 40% used with 57% of the week gone, you're behind the clock. At 80% used, you're ahead of it: the same pace would use about 1.4 times what the week allows, so the limit would arrive before the reset.

Used above gone means you're running ahead. The reading isn't a forecast, since a week isn't even: weekends are quiet, and a long Claude Code session or a day on Fable can use a lot at once. Treat an early lead as a prompt to look, not a verdict. In Claude Code, `/usage` shows the same plan limits, and a custom status line can read `rate_limits.seven_day.used_percentage` and `resets_at`, which is everything the check needs.

If you're ahead, the choices are the ones in this article: slow down until the reset, switch model, or turn on usage credits to keep going past a full limit. A long session, a scheduled task, a subagent or Fable are the usual causes, so find what used the week first: [how to save Claude usage](/blog/how-to-save-claude-usage/) traces a jump to a project or model. If you're ahead week after week, that's the signal to compare plans; [Claude Max vs Pro](/blog/claude-max-vs-pro/) shows how, with Ultra a step above.

With more than one profile, each cl_audit card shows its own 5-hour and weekly bars and when they reset, so the two percentages are side by side without opening Settings ▸ Usage per account. The [Claude usage dashboard](/dashboard/) demo shows the cards with sample data.

## What happens when you hit the limit

Anthropic's help page gives two choices: wait for the reset, or upgrade. If you upgrade, the new plan's limits apply right away. If you're stuck at the limit right now, [Claude usage limit reached](/blog/claude-usage-limit-reached/) goes through what each message means and what you can do until the reset.

![Dashboard card with a full 5-hour Claude limit](/img/guides/card-limit-full.webp "In cl_audit, a full 5-hour limit shows how long until it's back, and at what time. Sample data.")

Paid plans have a third. With usage credits enabled, your requests switch to pay-as-you-go pricing when you use up a limit, and your work continues. Anthropic says that usage is billed at standard API pricing rates, separately from your subscription, until you reach your monthly spend limit or your balance runs out. Session limits still reset every five hours and weekly limits once a week. You turn credits on in Settings ▸ Usage. Credits bought on or after 7 December 2026 generally expire 12 months after purchase. Some models, such as Fable on Pro, bill to credits from the first request; [usage credits explained](/blog/claude-usage-credits/) has the details. A monthly spend limit caps what credits can bill, and [the Claude spend limit](/blog/claude-usage-credits/#the-claude-spend-limit) explains the messages and how to raise it.

### MTD spend: your usage credits this month

MTD spend is month-to-date spend: what usage credits have cost so far this month, not your subscription fee. Anthropic's usage-credits help page says Settings ▸ Usage shows current spending as month-to-date usage credit costs. Team admins meet the same term in their spend limits and spend report; [what MTD spend means in Claude](/blog/claude-usage-credits/#what-is-mtd-spend-in-claude) goes through both.

### At the limit in Claude Code

In Claude Code, the message says when to come back: "You've hit your session limit · resets 3:45pm", for example. The error reference says Claude Code blocks further requests until then. A few more details from Anthropic's pages:

- If you reach your session limit while Claude Code is partway through a response, it may keep working briefly to finish the step in progress, and you'll see "Usage limit reached · wrapping up". That allowance is small and capped, counts toward your weekly limit, and is rolling out gradually, so your account may not have it yet.
- In an interactive session signed in with a claude.ai subscription, Claude Code can wait in the open session and continue the interrupted task shortly after the reset. In the Desktop app's Code tab, the session-limit card has an "Auto-continue when limits reset" checkbox; in the terminal the setting is "Continue automatically at usage limit" in `/config`. `/rate-limit-options` lists the ways to keep working: wait, add usage credits or upgrade, and `/usage-credits` manages the credits.
- Now and then Anthropic gives eligible plans a limit reset, which puts your session or weekly limit back to full, or gives back weekly usage spent on Fable, when you choose to use it. That's not the same as a window's [reset time](/blog/claude-limit-reset-time/); weekly limits still reset on their usual day and time. The button is "Reset for free" in Settings ▸ Usage; it isn't available in Claude Code in the terminal or an IDE.

Not every "limiting" message is your quota. "Server is temporarily limiting requests (not your usage limit)" is a server-side throttle that Claude Code retries by itself, and a "Request rejected (429)" is the rate limit set for your API key or cloud project, not your subscription. A context or auto-compact warning isn't a usage limit either: it means the conversation is close to the context window. [Claude usage limit reached](/blog/claude-usage-limit-reached/) goes through each message.

If you'd rather not watch the clock, cl_audit can notify you at a level you choose and again when a profile is back (Notify when back), and while a limit is full its Dock icon turns into the countdown. [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) shows how, and the [cl_audit](/) page covers the rest of the app.
