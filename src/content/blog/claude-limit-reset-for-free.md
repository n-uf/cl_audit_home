---
title: "Claude limit reset for free: what it does, who gets it"
description: "Claude limit reset for free: what the \"Reset for free\" button does, which limit it refills, when it expires, and what Claude Code offers instead."
h1: "Claude limit reset for free: what the \"Reset for free\" button does"
mainKeyword: "claude limit reset for free"
kind: what-is
published: 2026-12-03
updated: 2026-12-03
draft: false
author: n-uf
takeaways:
  - "\"Reset for free\" is the label on a button in Settings ▸ Usage. It uses a limit reset that Anthropic has given your plan, and refills the limit that reset is for. It's not a setting you can switch on."
  - "Anthropic says limit resets are given occasionally to eligible plans. There are three kinds: a five-hour reset, a weekly reset and a Fable limit reset. Each refills a different thing."
  - "A reset can't be undone, doesn't move your usual weekly reset time, and doesn't refund extra usage you've been billed for or change your usage credit balance. An unused one expires on the date shown in Settings ▸ Usage."
  - "The button is in Claude on the web, in Claude Desktop and in the mobile apps, and on the limit message there. Anthropic's help page says it isn't available in Claude Code in a terminal or IDE."
  - "Your limits are shared across your account, so a reset used in a browser also applies in Claude Code. cl_audit shows the restored numbers on its next reading."
faq:
  - q: "What does \"Reset for free\" do in Claude?"
    a: "It uses a limit reset that Anthropic has given your plan. Depending on the reset shown, your five-hour limit or your weekly limit goes back to full right away, or, for a Fable limit reset, you get back the weekly usage you spent on Fable models. You confirm it in Settings ▸ Usage, and you can't undo it."
  - q: "Where is the Reset for free button?"
    a: "In Claude on the web, Claude Desktop or Claude Mobile, go to Settings ▸ Usage, find the Limit resets section and click Reset for free, then confirm. The same button also appears on the message you see when you reach a limit. It isn't in Claude Code in a terminal or IDE."
  - q: "How do I reset my Claude weekly limit early?"
    a: "The way Anthropic's pages describe is a weekly limit reset it has given you: Reset for free in Settings ▸ Usage puts the weekly limit back to full right away. Anthropic's help page says resets are given occasionally to eligible plans, and gives no way to ask for one. Without one, the weekly limit resets at its fixed time."
  - q: "Is there a limit reset button in Claude Code?"
    a: "Not today. Anthropic's help page says the Reset for free button isn't currently available in Claude Code in your terminal or IDE, so use Claude in a browser, the Desktop app or the mobile apps. Your limits are shared across your account, so what a reset restores also applies in Claude Code."
  - q: "Does a limit reset change when my weekly limit resets?"
    a: "No. Anthropic's help page says your weekly limits still reset on their usual day and time after you use one. Its Fable launch-offer page adds that a reset doesn't raise your limits either: it restores usage you've already spent, so you can keep working within the limits you have."
sources:
  - title: "What is a limit reset? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset"
    checked: 2026-12-03
  - title: "Claude Fable 5.2 launch offers (Claude Help Center)"
    url: "https://support.claude.com/en/articles/17506494"
    checked: 2026-11-30
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-30
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-30
  - title: "Interactive mode, Wait for a usage limit to reset (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-30
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): When a limit is full"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Use a week reset"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-03
  - title: "cl_audit source at v26.12.0 (week reset)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/Sources/WeekReset.swift"
    checked: 2026-12-03
related:
  - /blog/claude-limit-reset-time/
  - /blog/claude-usage-limit-reached/
  - /use-cases/claude-usage-limit-alerts/
---

A Claude limit reset for free is a limit reset that Anthropic has given your plan, used with the "Reset for free" button in Settings ▸ Usage. Using it puts the limit it was given for back to full right away. Anthropic's help page says limit resets are given occasionally to eligible plans, so whether you have one depends on what Anthropic has offered you. It isn't a setting you can turn on. It's also the only way Anthropic's pages describe to reset a Claude weekly limit early.

Everything below about Claude comes from Anthropic's help and docs pages, read on 30 November and 3 December 2026 and listed at the end. Where those pages don't say something, such as which plans get the next reset, we don't either. cl_audit is an independent tool, not affiliated with Anthropic.

## What is a Claude limit reset?

A limit reset is a one-time restore of usage. What it restores depends on its type, and Anthropic's help page names three:

| Type | What it does |
|---|---|
| Five-hour reset | Your five-hour session limit goes back to full right away |
| Weekly reset | Your weekly usage limit goes back to full right away |
| Fable limit reset | You get back the weekly usage you spent on Fable models. Usage on other models stays where it is. If your account has a five-hour limit, it's fully refilled, including usage spent on other models |

The same page lists what holds for all of them:

- You don't have to wait until you hit a limit to use one.
- Once you use it, you can't undo it.
- Your weekly limits still reset on their usual day and time.
- If a reset has an expiry, the date is shown in Settings ▸ Usage.
- If you downgrade or cancel before you use it, it's no longer available.

Anthropic's launch-offer page for Fable gives a worked example of the Fable type. Say you've used 80% of your weekly limit: 50% on Fable models and 30% on other models. After a Fable reset you're back at 30%. If your account has a five-hour limit, that one is fully refilled. And it adds that a reset doesn't raise your limits: it restores usage so you can keep working within the limits you have.

## Where is the "Reset for free" button?

Anthropic's help page gives the steps:

1. Go to Settings ▸ Usage in Claude on the web, in Claude Desktop or in Claude Mobile.
2. Click "Reset for free" in the Limit resets section.
3. Confirm by clicking "Reset for free" again.

The same button appears on the message you see when you reach a limit. Anthropic's pages don't say what your Usage page shows when you have no reset, so if you don't find a Limit resets section, that's the place Anthropic points to and nothing more.

## Which limit does it refill?

The one named on the reset itself. A five-hour reset doesn't touch the weekly limit, and a weekly reset doesn't change the five-hour one. They're two meters that run at once, and [how each one resets](/blog/claude-limit-reset-time/) in the ordinary way is a separate article. {{live:/blog/claude-session-limit/}}What the five-hour one is called and how it differs from the weekly one is in [the Claude session limit explained](/blog/claude-session-limit/).{{/live}} A full weekly limit isn't helped by waiting for the five-hour reset, so a weekly reset matters most there. The plan-by-plan picture is in [Claude usage limits](/blog/claude-usage-limits/).

Verified Ultra accounts have no five-hour limit, and Anthropic's Fable page says that for them a reset only affects the weekly limit.

## Who gets a limit reset, and when does it expire?

The help page doesn't list the plans. It says "eligible plans" and says an unused reset expires on the day and time listed on the offer. For a real example, we can go to the one offer the page links: the Claude Fable 5.2 launch offers, read on 30 November 2026.

- It was open to Pro, Max and Ultra plans, standard and premium seats on Team plans, and premium seats on legacy seat-based Enterprise plans. It wasn't open to the Free plan, standard seats on legacy seat-based Enterprise, self-serve Enterprise or usage-based Enterprise.
- Resets went only to accounts with paid billing in place before 9 November 2026 at 10:00 am PT, and for Team and Enterprise to organizations with billing in place by then and seat holders who had joined before it.
- On Max, Ultra and premium seats the number of Fable resets depended on how long the account had been a paid subscriber: one for under six months, two for six to twelve months, three beyond that.
- Those resets expire on 8 March 2027 at 11:59 pm PT. Pro plans and standard Team seats got one Fable reset that expired on 16 November 2026 at 11:59 pm PT.
- Resets have no cash value, can't be transferred, and may be removed for fraud, abuse or breaking Anthropic's terms.

That's the offer as the page describes it, not a rule for every future reset. Anthropic's help page says only that they're given occasionally. The expiry date for yours, if it has one, is next to it in Settings ▸ Usage.

## What a limit reset doesn't do

- **It doesn't refund usage credits.** Anthropic's help page says a reset doesn't refund extra usage you've already been billed for, and doesn't change your usage credit balance. [How usage credits work](/blog/claude-usage-credits/) has the other half of the story.
- **It doesn't move your normal reset.** The weekly limit still resets at the fixed time assigned to your account.
- **It doesn't come back.** Once used, it's gone. If you cancel or downgrade first, it's gone too.
- **You can't make one appear.** The Reset for free button is where a reset you've been given is used. Nothing on Anthropic's pages describes a way to ask for one, or to trigger one, and the button label doesn't change that.

## Does Claude Code have a limit reset button?

Not in the terminal or an IDE. Anthropic's help page says the "Reset for free" button isn't currently available in Claude Code, so use Claude in a browser, in Claude Desktop or in the mobile apps. {{live:/blog/claude-code-usage-limits/}}For what the terminal does at a limit, [Claude Code usage limits](/blog/claude-code-usage-limits/) goes plan by plan.{{/live}}

Your usage limits are shared across your Claude account, and the help page says the usage a reset restores also applies in Claude Code. So the practical order is: use the reset in a browser or an app, and carry on in Claude Code.

What Anthropic's Claude Code docs list for when a claude.ai usage limit stops you is `/rate-limit-options`. Anthropic's Commands page describes it as ways to keep working: wait and continue automatically when the limit resets, add usage credits, or upgrade your plan. Automatic continue is on by default in interactive sessions signed in with a subscription, from Claude Code v2.1.234. While it waits, the bottom of the session shows when the limit resets and when Claude will continue.

The docs list what makes a waiting session continue early: adding usage credits with `/usage-credits`, signing back in after `/upgrade`, or switching models with `/model`. They add that it doesn't check after an upgrade or purchase you make in a browser on your own. A reset isn't mentioned either way, so if you use one while a session waits, check the session before you count on it.

## What to do when you hit a limit and have no reset

A limit reset is a bonus, not a plan. The button above is the only thing Anthropic's pages describe by the name "Reset for free". Without a reset, the options they describe are the ordinary ones: wait for the reset time in the message, add usage credits if you want to carry on at API rates, or move to a bigger plan. [What to do when your Claude usage limit is reached](/blog/claude-usage-limit-reached/) goes through them. The limit message shows when your normal reset is, in Claude Code as well as in the apps.

## See the restored limit in the Dock

If you keep several Claude setups on one Mac, you may not know which of them has a reset waiting, and you'd have to open Settings ▸ Usage in each one. cl_audit, our free [Claude usage tracker](/) for macOS, doesn't read, count or use your resets itself. What it always shows is the effect: it reads each profile's 5-hour and weekly limits from Anthropic with that profile's Claude Code sign-in, so a limit that has been refilled shows up as lower numbers on its next reading. **Refresh now** in a Dock icon's menu reads at once. When a limit is full, the card says when it's back, such as "back at 15:28".

Since 26.12.0 it can also hand a weekly reset over to Claude Code. From 95% of the week the menu bar menu has **Use a week reset…**, and while the week is full the card has a green **USE RESET** key above Switch account. Either opens Terminal in that profile's own Claude Code folder and runs Claude Code's own `/limit-reset weekly` there. Claude Code shows the resets left and asks whether to use a weekly reset, and uses one only if you say yes; cl_audit never reads, counts or uses a reset itself. When Claude Code ends, cl_audit reads the profile's usage again.

The item shows only when Claude Code on that folder offers limit resets, and cl_audit's changelog says that, for most accounts, it doesn't show yet. Anthropic's help page doesn't describe this route, and Claude Code's command docs don't list `/limit-reset`. Anthropic's general rule stands: a Claude limit reset for free is used in Settings ▸ Usage, not in Claude Code. Don't take the item as a sign that every plan or terminal has it.

With alerts on, the background agent notifies you at a level you set and when a full limit resets; the page on [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) explains them. cl_audit needs Claude Code signed in for each profile.
