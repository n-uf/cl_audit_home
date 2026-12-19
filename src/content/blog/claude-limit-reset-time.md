---
title: "Claude limit reset time: 5-hour and weekly limits"
description: "Claude limit reset time: the 5-hour limit resets five hours after your first message, the weekly limit at a fixed time. Where to see your exact time."
h1: "Claude limit reset time for the 5-hour and weekly limits"
mainKeyword: "claude limit reset time"
kind: what-is
published: 2026-11-02
updated: 2026-12-19
author: n-uf
takeaways:
  - "The 5-hour limit resets in full five hours after you send the first message of its period."
  - "The weekly limit resets at a fixed day and time assigned to your account; starting late or subscribing late doesn't move it."
  - "Your exact times are in Settings ▸ Usage in Claude, with /usage in Claude Code, and in the message you see when you hit a limit."
  - "The 5-hour and weekly limits run at the same time, so waiting for the 5-hour reset doesn't help if the weekly limit is full."
  - "Anthropic doesn't publish a weekday for the weekly reset, so check your own Usage screen."
faq:
  - q: "When does the Claude 5-hour limit reset?"
    a: "Five hours after you send the first message of that period. Anthropic's help page says the period starts with your first message and the limit resets in full five hours later; the time left shows under Current session in Settings ▸ Usage."
  - q: "When does the Claude weekly limit reset?"
    a: "At a fixed time each week that is assigned to your account, so yours can differ from a friend's. The day and time stay the same whenever you start using Claude, and the weekly and 5-hour limits run at once, so a 5-hour reset doesn't free a full weekly limit. Your own next reset time is in Settings ▸ Usage."
  - q: "Why is my Claude weekly limit not resetting?"
    a: "Check first whether the time you expected is your reset time. Anthropic says weekly limits reset at a fixed time each week assigned to your account; Settings ▸ Usage shows yours. Other causes: another limit is full (the 5-hour limit, or Fable's weekly limit on Max and Ultra), or Claude Code is signed in to another account."
  - q: "Can I reset my Claude weekly limit myself?"
    a: "Not on demand. The weekly limit resets at a fixed time assigned to your account, and nothing in Settings ▸ Usage moves it. The exception is a weekly limit reset: when Anthropic gives you one, \"Reset for free\" in Settings ▸ Usage puts the weekly limit back to full right away."
  - q: "What does \"Reset for free\" do in Claude?"
    a: "It uses a limit reset that Anthropic has given your plan. Depending on the reset shown, your five-hour limit or your weekly limit goes back to full right away, or, for a Fable limit reset, you get back the weekly usage you spent on Fable models. You confirm it in Settings ▸ Usage, and you can't undo it."
sources:
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-03
  - title: "What is the Pro plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"
    checked: 2026-11-02
  - title: "What is the Max plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan"
    checked: 2026-11-02
  - title: "What is the Ultra plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"
    checked: 2026-11-02
  - title: "What is the Team plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9266767-what-is-the-team-plan"
    checked: 2026-11-02
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-01
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-02
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-02
  - title: "Error reference, Usage limits (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-03
  - title: "Manage costs effectively, the /usage command (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-02
  - title: "Troubleshoot Claude error messages (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages"
    checked: 2026-12-03
  - title: "Customize your status line (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/statusline"
    checked: 2026-12-03
  - title: "Claude Fable 5.2 launch offers (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17506494"
    checked: 2026-11-30
  - title: "Interactive mode, Wait for a usage limit to reset (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-30
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG at v26.12.1, entry 26.12.0 (n-uf/cl_audit): Use a week reset"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-19
  - title: "cl_audit 26.12.1 CHANGELOG"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-15
    supports: "The Capacity card has a timeline over the past two days and the next 7 days, with each reset marked by the account and what it brings back."
  - title: "cl_audit 26.12.1 README"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md"
    checked: 2026-12-15
    supports: "Capacity across accounts, the timeline: it draws the total from the past two days (or as many hours as the readings cover) to the next 7 days, with a mark at each reset naming the account and what it brings back; the solid line is drawn only where every counted account has readings, starts where they are complete, and is left out when they never are."
    quote: "draws the total from the past two days (or as many hours as the readings cover) to the next 7 days"
related:
  - /use-cases/claude-usage-limit-alerts/
  - /blog/claude-usage-limits/
---

The Claude limit reset time depends on which limit stopped you. The 5-hour limit resets five hours after you send the first message of its period. The weekly limit resets at a fixed day and time that Anthropic assigns to your account, and that time doesn't move if you start using Claude late in the week or if your subscription began on a different day. Your own exact times are in Settings ▸ Usage in Claude, and in Claude Code with `/usage`.

Everything below about how Claude behaves comes from Anthropic's help and docs pages, checked on 2 November 2026 (the limit-reset facts again on 1 December) and listed at the end. Where those pages don't say something, such as which weekday your weekly limit resets, we don't either. cl_audit is an independent tool, not affiliated with Anthropic.

## When does the Claude limit reset? It depends on the limit

| Limit | When it resets | Where to see it |
|---|---|---|
| 5-hour (session) limit | In full, five hours after the first message of its period | Settings ▸ Usage, "Current session" |
| Weekly limit | At a fixed time each week assigned to your account | Settings ▸ Usage, next reset time |
| In Claude Code | At the time shown in the limit message | `/usage`, or the "resets" time in the message |

If you're stopped right now, the message tells you which one it is. "You've hit your session limit" is the 5-hour limit, "You've hit your weekly limit" is the weekly one, and Claude Code's docs say both messages carry the reset time. [What to do when your Claude usage limit is reached](/blog/claude-usage-limit-reached/) covers the options until then. If you'd rather be told when it's over, see [a notification when the limit resets](/use-cases/claude-usage-limit-alerts/).

## How the Claude 5-hour limit resets

Anthropic's help page puts it simply: the period starts when you send your first message, and your limit resets in full five hours later. If you reach the limit before then, you can use Claude again once it resets.

So the start is your first message, not the top of the hour. An example of our own (the times are made up; the rule is Anthropic's): you send a first message at 09:10, so that period ends at 14:10, whether you used it heavily or barely touched it.

And the reset is a full one. No allowance trickles back early. In the same example, if you're blocked at 13:40, you wait until 14:10 and then have the whole allowance again.

What the page doesn't spell out is how the next period begins after a reset. For the new window, look at the "Current session" bar rather than assuming.

"Session limit", "five-hour limit" and "Current session" all name this one limit on Anthropic's pages, so the Claude session limit reset time is the same thing.

Verified Ultra accounts have no five-hour limit, and Claude Code may finish a step in progress when you reach it ("Usage limit reached · wrapping up"). What the limit is, those two exceptions and what counts toward it are in our explainer on [Claude usage limits](/blog/claude-usage-limits/).

## When does the Claude weekly limit reset?

The Claude weekly limit resets once a week, at a fixed time. Anthropic's help page says weekly limits reset at a fixed time each week that is assigned to your account. Your reset day and time stay the same regardless of when you start using Claude or when your subscription begins, and you get your full weekly allowance each cycle. Your next reset time is in Settings ▸ Usage.

In practice:

- You can't move it. Holding off for a day, or starting early in the week, doesn't change when the weekly limit comes back.
- Yours may not match anyone else's, because the time is assigned to your account. Anthropic's pages don't give a weekday for the Claude weekly limit reset time, so treat a "Claude resets on Monday" claim you read elsewhere as unconfirmed. Your own Usage screen is the only place that knows.
- It resets in full: the whole weekly allowance comes back each cycle.
- Several accounts means several weekly times, one per account. Keeping track of them is what a Claude usage tracker is for.
- On Team plans it's per member. Anthropic's Team page says weekly limits reset at a fixed time assigned to your account, and that limits are per member: one person reaching their limit doesn't affect the others.

The weekly limit is separate from the 5-hour one, and the two run at once; Claude Code's docs say usage counts against the session and weekly allowances at the same time. The plan-by-plan limits are in our other article. So when the weekly limit is the full one, the 5-hour reset doesn't help on its own: you wait for the weekly reset, or use a limit reset (below) if you have one.

Max and Ultra plans also have a separate weekly limit for Fable. Anthropic's plan pages don't say whether it resets at its own time, so check your Usage screen if you use that model a lot.

### What day does Claude usage reset?

It depends on your account. The 5-hour limit comes back five hours after the first message of its period. For the weekly limit, Anthropic assigns each account a fixed day and time, so there's no single day for everyone. To find your day, look at the next weekly reset time in Settings ▸ Usage, or run `/usage` in Claude Code. The reset repeats at that day and time every week.

### The Claude Code weekly limit reset

Claude Code has no weekly limit of its own: Anthropic's usage-limits page says claude.ai, Claude Code and Claude Desktop count toward the same limit, so the reset time is the same one. When Claude Code stops you, the message names it. Anthropic's error reference shows the format with "You've hit your weekly limit · resets Mon 12:00am"; that's an example of the message, not a day for everyone, since your time is assigned to your account. Claude Code blocks further requests until then, and the session and weekly limits are shared across all models, so switching models doesn't bring the week back. Run `/usage` to see your plan limits and when they reset.

## Can you reset the Claude weekly limit early?

Not on your own. The weekly limit has one reset time, fixed for your account, and no setting or command in Anthropic's help pages moves it. Only a weekly limit reset from Anthropic brings it back to full sooner. Two other things get you working again before the usual reset, and none of the three is a schedule you can plan around:

- **A limit reset from Anthropic.** When your plan has been given a weekly reset, using it puts the weekly limit back to full right away. It's covered in the next section.
- **Usage credits.** They don't reset anything, but they let your requests carry on past a full limit, billed at standard API rates. What they cost and how to turn them on is in [our usage credits article](/blog/claude-usage-credits/).
- **A bigger plan.** Anthropic's help page says that if you upgrade, the new plan's limits apply right away.

If your weekly limit seems to have reset early, check Settings ▸ Usage first. It shows your next reset time, and a limit reset you used would explain the difference, since Anthropic says your usual weekly reset day and time don't change. Anthropic's pages don't describe another way for the limit to come back sooner.

## Claude limit reset for free: the reset Anthropic hands out

Search for "Claude reset" and you may find something else: a limit reset, which Anthropic's help page says is given occasionally to eligible plans. It's used with the "Reset for free" button in Settings ▸ Usage, and it's the only way Anthropic's pages describe to reset a Claude weekly limit early. It's a bonus, not a schedule: you can't switch one on, you can't ask for one, and it doesn't change your normal Claude limit reset time. Your weekly limit still resets on its usual day and time.

A limit reset is a one-time restore of usage, and Anthropic's help page names three types:

| Type | What it does |
|---|---|
| Five-hour reset | Your five-hour session limit goes back to full right away |
| Weekly reset | Your weekly usage limit goes back to full right away |
| Fable limit reset | You get back the weekly usage you spent on Fable models. Usage on other models stays where it is. If your account has a five-hour limit, it's fully refilled, including usage spent on other models |

A five-hour reset doesn't touch the weekly limit, and a weekly reset doesn't change the five-hour one: they're two meters that run at once, so a full weekly limit isn't helped by a five-hour reset. Verified Ultra accounts have no five-hour limit, and Anthropic's Fable page says that for them a reset only affects the weekly limit.

The same help page lists what holds for all three:

- You don't have to wait until you hit a limit to use one.
- Once you use it, you can't undo it.
- If a reset has an expiry, the date is shown in Settings ▸ Usage.
- If you downgrade or cancel before you use it, it's no longer available.
- It doesn't refund extra usage you've already been billed for, and doesn't change your usage credit balance. [How usage credits work](/blog/claude-usage-credits/) has the other half of the story.

Anthropic's launch-offer page for Fable gives a worked example of the Fable type. Say you've used 80% of your weekly limit: 50% on Fable models and 30% on other models. After a Fable reset you're back at 30%, and a reset doesn't raise your limits: it restores usage so you can keep working within the limits you have.

**Where the button is.** In Claude on the web, Claude Desktop or Claude Mobile, go to Settings ▸ Usage, click "Reset for free" in the Limit resets section, and confirm by clicking it again. The same button appears on the message you see when you reach a limit. Anthropic's pages don't say what your Usage page shows when you have no reset.

**Who gets one.** The help page says "eligible plans" and doesn't list them. For a real example, the one offer it links, the Claude Fable 5.2 launch offers (read on 30 November 2026), was open to Pro, Max and Ultra plans, standard and premium seats on Team plans, and premium seats on legacy seat-based Enterprise plans. Resets went only to accounts with paid billing in place before 9 November 2026 at 10:00 am PT. On Max, Ultra and premium seats the number of Fable resets depended on how long the account had been a paid subscriber: one for under six months, two for six to twelve months, three beyond that. Those expire on 8 March 2027 at 11:59 pm PT, and Pro plans and standard Team seats got one that expired on 16 November 2026. That's the offer as the page describes it, not a rule for every future reset.

**In Claude Code.** The button isn't currently available in Claude Code in a terminal or IDE, so use Claude in a browser, Claude Desktop or the mobile apps. Your limits are shared across your account, so the usage a reset restores also applies in Claude Code. What Anthropic's Claude Code docs list for when a claude.ai usage limit stops you is `/rate-limit-options`: wait and continue automatically when the limit resets, add usage credits, or upgrade your plan. Automatic continue is on by default in interactive sessions signed in with a subscription, from Claude Code v2.1.234. Adding usage credits with `/usage-credits`, signing back in after `/upgrade`, or switching models with `/model` makes a waiting session continue early; the docs don't mention a reset either way, so if you use one while a session waits, check the session before you count on it.

Without a reset, the options are the ordinary ones: wait for the reset time in the message, add usage credits, or move to a bigger plan. [What to do when your Claude usage limit is reached](/blog/claude-usage-limit-reached/) goes through them.

Since 26.12.0 (1 December 2026), cl_audit can hand you over to Claude Code's week resets when your week runs low. The menu bar menu has **Use a week reset…** after the week line, from 95% of the week and while it's full. While the week is full, the profile's card has a green **USE RESET** key above Switch account, and the Dock panel has one in its keys row. Either opens Terminal in that profile's own Claude Code folder and runs Claude Code's own `/limit-reset weekly` there. Claude Code shows the resets left and asks before using one, and cl_audit never counts or uses a reset itself. When Claude Code ends, cl_audit reads the profile's usage again, so a refilled limit shows as lower numbers on the next reading.

You probably won't see the key yet. It shows only where Claude Code offers week resets on that folder, and cl_audit's changelog says Claude Code offers them only once Claude turns the feature on for the account. Anthropic's help page on limit resets, checked on 1 December 2026, doesn't describe this route, and Claude Code's command docs don't list `/limit-reset`. Anthropic's general rule stands: a limit reset for free is used in Settings ▸ Usage, not in Claude Code.

## Claude weekly limit not resetting?

If the weekly limit seems not to have reset, the usual causes are a different time, a different limit or a different account. Anthropic's pages give no troubleshooting steps for a reset that didn't happen, so what follows is the order we'd check, from the pages read on 3 December 2026.

1. **Is that time really yours?** Open Settings ▸ Usage, or run `/usage` in Claude Code. A reset time you read in a post, such as "Claude resets on Mondays", may not be yours. If the time shown hasn't come yet, the limit isn't failing to reset: it isn't due. It isn't five hours after anything either, and it doesn't move when you start late.
2. **Which limit is full?** A paid plan has more than one limit running at once, and they reset separately. If it's the session limit that's full, the weekly reset won't free you, because the session limit comes back five hours after its first message. Claude Code's error reference says the session and weekly limits are shared across all models, so switching models brings neither back. On Max and Ultra there's also the separate weekly limit for Fable, and Anthropic's plan pages don't say whether it resets at its own time, so if Fable is what stops you, check your Usage screen. A message can look like the weekly reset didn't happen when it did and the 5-hour limit filled up again: heavy work right after a reset can use up a session window quickly.
3. **Which account are you on?** Limits belong to an account, and so do reset times. Claude Code keeps its own sign-in: run `/status` in Claude Code to see the account it's using, and compare it with the account in Settings in the app. A personal plan and a Team seat on one email are two accounts with their own limits, each showing its own reset time, and on Team, Anthropic says limits are per member. If Claude Code is on a different account than the one whose Settings ▸ Usage you're reading, the two show different limits and different times, and both can be right.

Two things Anthropic says don't change the reset: using a limit reset, and turning on usage credits. With credits on, Claude keeps working past a full limit at standard API rates but the limit keeps its schedule, and the message says so: "Now using credits. Your plan limit resets [day] at [time]". Upgrading isn't documented either way: a new plan's limits apply right away, but Anthropic's pages don't say whether an upgrade changes the weekly reset time.

If the time in Settings ▸ Usage has clearly passed and the weekly limit is still full on the account you're using, look at Settings ▸ Usage again and run `/usage` again. If you use a custom status line, its `rate_limits.seven_day.resets_at` field holds the time the 7-day window resets, and Anthropic says Claude Code drops a window once that time passes. Our suggestion beyond that: contact Anthropic's support through the Claude Help Center, with the time Settings ▸ Usage showed and when you checked. Forum posts about resets that came early or late are reports, not documentation.

## How to see your exact Claude limit reset time

Three places show it. The first two are Anthropic's.

**Settings ▸ Usage, in the Claude app or on claude.ai.** Anthropic's help page says you can see how much you've used and the time remaining under "Current session", and your next weekly reset time in the same place.

**`/usage` in Claude Code.** Anthropic's docs describe the command as "Show session cost, plan usage limits, and activity stats", and the error reference tells you to run it to see your plan limits and when they reset. When you do hit a limit, the message gives the time, for example "You've hit your session limit · resets 3:45pm", and Claude Code blocks further requests until then. Before a window runs out it can warn you too: "You've used 85% of your session limit · resets 3:45pm".

One message is easy to misread. If `/usage` says something like "rate limited until 3:14am", Claude Code can't fetch your plan limits again until that time; your work with Claude isn't what's limited. When that fetch fails, `/usage` shows the last usage bars it loaded on this machine in the past 60 minutes, if it has any, with a "Showing last-known usage" note.

**A countdown in the Dock, with cl_audit.** If you keep several Claude setups on one Mac, opening Settings ▸ Usage in each one gets old fast. [cl_audit](/), our free Mac app, reads the same 5-hour and weekly figures from Anthropic for each profile, with their reset times, using that profile's Claude Code sign-in. When a limit is full, the profile's card says when it's back, as a countdown and as a time: "in 1h 42m", "back at 15:28". Resets further off read like "back Thu 09:00" or "back 11 Nov". The Dock icon turns into the countdown, with a crimson frame, and the launcher shows it too.

cl_audit shows this mainly in the Dock, and it needs Claude Code signed in for each profile. A menu bar icon per profile is optional and can show the countdown too. The "Claude usage" widget (macOS 14 or later) shows when a full limit is back, and the Capacity card on the Dashboard draws a timeline of the next 7 days and up to two days back, as far as the readings cover, with each reset marked by its account and what it brings back. cl_audit's figures come from an Anthropic endpoint that isn't a public interface, so a newer Claude version can change it; the cl_audit FAQ says to update the app if something stops working.

## Getting a notification at the reset

![cl_audit alert settings: Notify at and Notify when back](/img/guides/alert-settings.webp "cl_audit's Alerts card: Notify at a level, and Notify when back for the reset. Sample data.")

Most of waiting for a reset is remembering to come back. The pages we checked describe three things on Anthropic's side, and none of them tells you a limit is back:

- In an interactive Claude Code session signed in with a claude.ai subscription, Claude Code can wait in the open session and continue the interrupted task shortly after the reset.
- In the Code tab of the Claude Desktop app, the session-limit card has an "Auto-continue when limits reset" checkbox. The weekly-limit card doesn't.
- Claude Code can warn you when you've used most of a window.

Those carry on your work. They don't reach you while you're away from the screen.

For that, cl_audit's background agent sends macOS notifications. In each profile's settings, under Alerts, you pick a level to be notified at, and Notify when back (on by default) sends one more alert when a full limit resets, such as "Claude Work is back · The 5-hour limit reset at 15:28". If the other limit is still full, it waits for that one. You get one alert per limit and reset, and at the reset the agent reads the profile again at once, so the card and the Dock icon update straight away.

Setting those up is covered on the page about [getting an alert before a limit is full](/use-cases/claude-usage-limit-alerts/). They run for every profile, which matters if you switch between a [personal plan and a work seat](/blog/claude-team-and-personal-account/) during the day.

With one Claude account, Settings ▸ Usage may be all you need (background in [the 5-hour and weekly limits explained](/blog/claude-usage-limits/)). With several, you can [track Claude usage on your Mac](/) with every reset time in one place.
