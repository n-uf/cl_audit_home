---
title: "Claude Code budget: cap spending per run, month and team"
description: "Set a Claude Code budget: --max-budget-usd for a single run, the monthly spend limit on usage credits, team spend limits and Console workspace caps."
h1: "How to set a Claude Code budget: per run, per month and for a team"
mainKeyword: "claude code budget"
kind: how-to
published: 2027-01-02
updated: 2027-01-02
draft: true
author: n-uf
takeaways:
  - "There's no single Claude Code budget setting. What you can cap depends on how you sign in: one run with --max-budget-usd, usage-credit spending with a monthly spend limit, a team with spend limits in admin settings, or an API organization with workspace limits in the Claude Console."
  - "--max-budget-usd works in print mode only (claude -p), checks a client-side estimate that can differ from your bill, and can be passed by the cost of one response plus any subagents still running."
  - "On Pro, Max and Ultra a budget only applies to usage credits. The plan's own 5-hour and weekly limits aren't dollar amounts and a spend limit doesn't change them."
  - "On Team and Enterprise an Owner sets spend limits for the organization, and where available for seat tiers and members. A member who reaches theirs has credits paused until the end of the month."
  - "cl_audit doesn't enforce a budget. It shows when a profile is spending usage credits, and a cost estimate at API list prices that isn't your bill."
faq:
  - q: "Can I set a budget for Claude Code?"
    a: "Yes, but where depends on how you pay. For a single non-interactive run, use claude -p with --max-budget-usd. For usage credits on Pro, Max and Ultra, set a monthly spend limit in Settings ▸ Usage. Team and Enterprise admins set spend limits in Organization settings ▸ Usage, and API organizations set workspace spend limits in the Claude Console."
  - q: "What does --max-budget-usd do in Claude Code?"
    a: "It stops a print-mode run once its estimated spend on API calls reaches the amount you give, as in claude -p --max-budget-usd 5.00 \"query\". Subagent spend counts. The check uses Claude Code's own cost estimate, which can differ from your bill, and a run can pass the cap by the cost of the response that crosses it."
  - q: "What does \"Exceeded USD budget\" mean in Claude Code?"
    a: "A print-mode run reached its --max-budget-usd cap, and Claude Code stopped. On Claude Code 2.1.326 a cap of 0.0001 printed Error: Exceeded USD budget (0.0001) and exited with code 1. In the Agent SDK the same stop is a result with the subtype error_max_budget_usd. Raise the cap or split the task."
  - q: "Is there a budget limit in interactive Claude Code?"
    a: "Not as a flag: Anthropic's CLI reference marks --max-budget-usd as print mode only. In an interactive session on a paid plan, the limit that stops spending is the monthly spend limit on usage credits, and /usage shows your spend against it. Without usage credits, your plan's 5-hour and weekly limits stop the work."
  - q: "How do I limit what each member of my team spends on Claude Code?"
    a: "On Team and seat-based Enterprise plans, an Owner opens Organization settings ▸ Usage and sets an organization-wide limit, and where available a limit per member or seat tier. On the Claude Console, workspaces take monthly spend limits, and the Claude Code workspace is the only one that supports per-user monthly spend limits."
sources:
  - title: "CLI reference, --max-budget-usd (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-30
  - title: "Manage costs effectively (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-30
  - title: "Agent loop, Turns and budget (Claude Agent SDK Docs)"
    url: "https://code.claude.com/docs/en/agent-sdk/agent-loop"
    checked: 2026-11-30
  - title: "Track cost and usage (Claude Agent SDK Docs)"
    url: "https://code.claude.com/docs/en/agent-sdk/cost-tracking"
    checked: 2026-11-30
  - title: "Error reference, You've hit your monthly spend limit (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-11-30
  - title: "Manage usage credits for paid Claude plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans"
    checked: 2026-11-30
  - title: "Manage usage credits for Team and seat-based Enterprise plans (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans"
    checked: 2026-11-30
  - title: "Workspaces, workspace limits (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/manage-claude/workspaces"
    checked: 2026-11-30
  - title: "Rate limits, spend limits (Claude API Docs)"
    url: "https://platform.claude.com/docs/en/api/rate-limits"
    checked: 2026-11-30
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): usage credits and usage history"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
  - title: "cl_audit CHANGELOG, 26.12.0 (n-uf/cl_audit): Usage credits as a third bar"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-01
related:
  - /blog/claude-spend-limit/
  - /blog/claude-usage-credits/
  - /blog/claude-code-cost-tracker/
  - /use-cases/claude-usage-limit-alerts/
---

A Claude Code budget isn't one setting, because Claude Code has no single dollar cap. For one scripted run, use `claude -p` with `--max-budget-usd`. On Pro, Max or Ultra, a monthly spend limit caps the usage credits that carry you past your plan's limits. On Team and Enterprise, an Owner sets spend limits in admin settings, and on an API organization, spend limits belong to workspaces in the Claude Console.

Everything below about Claude Code comes from Anthropic's docs and help pages, read on 30 November 2026 and listed at the end. We ran the `--max-budget-usd` flag on Claude Code 2.1.326 to see what it prints. Where the pages give no figure, we don't give one. cl_audit is an independent tool, not affiliated with Anthropic.

## Which Claude Code budget applies to you?

It depends on how you pay for Claude Code. Anthropic's costs page sorts team spend by setup, and the same split works for a budget:

| How you use Claude Code | What you can cap | Where |
|---|---|---|
| A single non-interactive run | The run's estimated spend | `claude -p --max-budget-usd` |
| Pro, Max or Ultra plan | Usage-credit spending per month | Settings ▸ Usage, or `/usage-credits` |
| Team or seat-based Enterprise | Credit spend for the organization, and where available a seat tier or a member | Organization settings ▸ Usage |
| Claude Console (API) | Monthly spend per workspace and for the organization | Spend limits in the Claude Console |
| Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry | Your cloud account's spend | Your cloud provider's budget controls |

The rest of the article goes through them in that order, then looks at what stopped you if a budget message appears.

## Cap a single run with --max-budget-usd

This one is a flag, and only for print mode, the non-interactive `claude -p`. Anthropic's CLI reference gives the example:

```bash
claude -p --max-budget-usd 5.00 "query"
```

Claude Code stops the run once its estimated spend on API calls reaches the amount. The rules in the reference are worth knowing before you rely on it:

- **It's an estimate.** Claude Code checks the cap against its own client-side cost estimate, which can differ from your bill. The Agent SDK's cost-tracking page says the same, and tells you not to bill end users or take financial decisions from those fields.
- **It can be passed.** The check happens after each model response arrives, because the cost comes from the token usage that response returns. The response that reaches the cap still completes, so spend can pass the cap by up to that response's cost, plus whatever subagents still running spend before they stop. Anthropic's advice is to leave headroom.
- **Subagents count.** Their spend goes toward the cap. Once it's reached, spawning another subagent fails with `Budget limit reached`, and Claude Code stops background subagents that are still running. That behaviour needs Claude Code v2.1.217 or later.
- **Resumed sessions start from zero.** When you return with `--continue` or `--resume`, totals restored from earlier runs don't count toward the cap, and in the Agent SDK a `/clear` starts the budget over.
- **The 1.1× rate counts.** For a response billed at the data residency rate, Claude Code multiplies the list price by 1.1 in the session cost, and the multiplied figure counts toward the cap.

We tried it with a cap of `0.0001` on Claude Code 2.1.326. The run printed `Error: Exceeded USD budget (0.0001)` and exited with code 1. So when Claude Code says a budget has been exceeded, this is usually it: the run stopped on purpose, because of the cap you set, not because of a limit on your account. In the Agent SDK the same stop is a result with the subtype `error_max_budget_usd`, and the SDK option is `max_budget_usd` in Python or `maxBudgetUsd` in TypeScript.

An interactive session has no such flag. Anthropic marks `--max-budget-usd` as print mode only.

## Set a monthly budget on Pro, Max and Ultra

On a subscription, the plan itself isn't a dollar budget. The 5-hour and weekly limits are shares of an allowance, and Anthropic's costs page notes that for Pro, Max and Ultra subscribers the session cost shown in `/usage` isn't relevant for billing. [What the two limits are](/blog/claude-usage-limits/) is a separate question from what you spend, and [Claude Code usage limits](/blog/claude-code-usage-limits/) covers what happens at them.

Dollars come in when you turn on usage credits: once an included limit is full, requests switch to pay-as-you-go pricing at standard API rates and continue until you reach a monthly spend limit, or your balance runs out with auto-reload off. That limit is your budget. Anthropic's help page gives the steps:

1. Open Settings ▸ Usage and find the Usage credits section.
2. Click **Adjust limit**.
3. Enter a monthly amount, or choose **Set to unlimited**.

Anthropic's tip is to start with a conservative cap and adjust it once you've seen what your use costs. `/usage-credits` in Claude Code opens the same page in your browser, and it only works signed in with your subscription, not with an API key. The page shows your credit balance, this month's spend and your monthly limit.

In `/usage`, a usage-credits row appears once credits are on. It shows this month's spend against your limit, or `Unlimited` and no spend figure when you've set none. When you reach the limit with credits left, Claude Code offers to raise or remove it without leaving the CLI.

A spend limit can be passed slightly. Anthropic's Team help page explains why: the limit is checked before a request and the tokens are counted after it, so one request can go over and the next ones are blocked. [The Claude spend limit](/blog/claude-spend-limit/) explains each message and who can change it, and [how usage credits work](/blog/claude-usage-credits/) covers when they start.

## Set a budget for a team

On Team and seat-based Enterprise plans, an Owner or Primary Owner opens Organization settings ▸ Usage and turns on usage credits. Anthropic's help page then describes three levels of spend limit:

- **The whole organization.** One monthly limit that controls total credit spend across everyone, whatever the other limits say. A change takes effect immediately.
- **A seat tier or group.** Seat-based Enterprise can limit Standard or Premium seats, and Enterprise plans can also set limits at group level.
- **A member.** Spend limits by user, where your organization has them. If the page shows "Spend by org member" instead, it doesn't, and the organization-wide limit still works.

A member who reaches their own limit has their credits paused until the end of the month and has to wait for their plan limits to reset. The "MTD Spend" column in that section shows who is spending what so far this month. The costs page adds that on these plans the seat allowance is the default ceiling, that usage inside it isn't metered in dollars, and that the spend report in org analytics shows estimated spend per user and per model, with CSV export, updated daily.

## Set a budget on the Claude Console

API organizations manage Claude Code spend through workspaces. Anthropic's workspaces page says you can cap monthly spending per workspace under Spend limits in the Console, with email alerts when spending reaches an amount you choose, if Anthropic bills you directly. Workspace limits can keep a workspace below the organization's limits and can't raise them.

Claude Code gets a workspace of its own. When a member first signs in with a Console account, Anthropic creates a **Claude Code** workspace and adds the member. Its page says it's the only workspace that supports per-user monthly spend limits. A spend limit on the default workspace might not count or stop some usage there, including Claude Code or Claude Desktop use by a member who signs in with a Console account and uses the default workspace. The organization's own limit still applies to all of it.

Above that, each of the Start, Build and Scale tiers has a monthly spend cap, and you can set a lower limit of your own. When usage reaches a limit you set, requests return HTTP 400 and say when access resumes. The Claude Code workspace's limits are checked separately, and Claude Code requests over them can get a 429 with a `retry-after` header instead.

On Bedrock, Google Cloud's Agent Platform or Foundry, none of this applies. Claude Code is billed to your cloud account, and Anthropic's page says spend controls live in your cloud provider's billing console.

## When a budget message stops you

The messages differ, and each one points to a different place:

| You see | It means | Where to change it |
|---|---|---|
| `Error: Exceeded USD budget (…)` in a `claude -p` run | The run reached its `--max-budget-usd` cap | The flag in your command |
| `Budget limit reached` when a subagent is spawned | The same cap, hit before the subagent started | The flag in your command |
| "You've hit your monthly spend limit" | Your own cap on usage credits | Settings ▸ Usage |
| "…individual", "org's" or "team's shared budget" | A limit an admin set | Organization settings ▸ Usage |

Anthropic's error reference lists the spend-limit variants with their causes, and says that when one of your plan's windows is what ran out, the message names its reset time, and access returns then.

## See what you're spending

A budget is only as useful as the number next to it. In Claude Code, `/usage` shows plan limits, the session estimate and, with credits on, your month's spend. {{live:/blog/claude-code-cost-per-month/}}What each route costs per month is in [Claude Code cost per month](/blog/claude-code-cost-per-month/).{{/live}} For a running estimate by day and project from your own session files, [the Claude Code cost tracker article](/blog/claude-code-cost-tracker/) compares the options.

cl_audit, our free [Claude usage tracker](/) for macOS, covers two parts of this. While usage credits are on for an account, a Credits bar sits under the 5-hour and week bars on the profile's card, in the Dock icon's panel and in the menu bar menu (since 26.12.0). It shows the amount spent this month ("$6.40 this month") and, where Anthropic's usage reply includes a cap, "$6.40 of $10", amber from 80% of the cap and crimson at it; with no amounts it says only "On". While a profile is spending credits, its card and panels also say "Using usage credits · $4.20 spent", and with alerts on ([how those work](/use-cases/claude-usage-limit-alerts/)) you get a notification when credits start and when they run out. And its usage history, read from Claude Code's session files on your Mac, shows tokens by project and model with a cost estimate at API list prices, such as "≈ $123 at list prices". The README says it isn't your bill: use on a Pro, Max, Ultra or Team plan is paid for by the plan. The history is on the page about [Claude Code usage history](/use-cases/claude-code-usage-history/).

What cl_audit doesn't do is enforce anything. You set the spend limit and see your balance in Settings ▸ Usage and `/usage`, and cl_audit can't stop Claude Code spending. At version 26.12.0 its alerts are about limits and credits starting and running out, not about a figure you set. It needs Claude Code signed in for each profile.
