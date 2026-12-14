---
title: "Why is my Claude usage so high? Find what used your week"
description: "Why is my Claude usage so high or going so fast? What counts toward your limit, what spikes it, and how to find the project or model behind a jump."
h1: "Why is my Claude usage so high? How to find what used your week"
mainKeyword: "why is my claude usage so high"
kind: how-to
published: 2026-12-22
updated: 2026-12-22
draft: true
author: n-uf
takeaways:
  - "Claude usage is high for a short list of reasons: long chats and long Claude Code sessions, a break that empties the cache, scheduled and background work, subagents, Fable, and other devices drawing on the same limit."
  - "claude.ai, Claude Code and Claude Desktop count toward one limit, so a heavy week on any of them shows in all of them."
  - "In Claude Code, /usage on a paid plan shows what counts against your limits: usage attributed to skills, subagents, plugins and MCP servers, with recommendations. d and w switch between 24 hours and 7 days."
  - "That breakdown comes from local session history on one machine, so usage from other devices or claude.ai isn't in it."
  - "To find a jump, work from the week down: which day, which project, which model, which surface."
faq:
  - q: "Why is my Claude usage so high?"
    a: "Usually a long conversation: Claude Code sends the whole history with every request, so a session left open for hours keeps paying for it. Other usual causes are a cache miss after a break, scheduled tasks, background check-ins, subagents and Fable. Claude Code's /usage breakdown names the biggest ones on your machine."
  - q: "Why is my Claude usage going so fast?"
    a: "On Max and Ultra, Anthropic says Fable draws from your regular weekly limits and uses them faster than other models. Long chats, tools, large attachments and a high effort level also use more per message. Check whether the same account is in use on another device or in claude.ai, since all of them share one limit."
  - q: "Why did my Claude usage suddenly jump?"
    a: "Look for something that started working without you: a scheduled task, a background command being checked on, a subagent or agent team, or a first message after a long break that reprocessed your full context. Anthropic also says it may adjust usage limits, so the same habits can use a different share."
  - q: "Does claude.ai use the same Claude Code limit?"
    a: "Yes. Anthropic's help pages say usage on claude.ai, Claude Code and Claude Desktop counts toward the same limit, and that IDE usage counts too. So a long chat on your phone and a long coding session on your Mac come out of one budget, and /usage in Claude Code won't show the chat."
  - q: "How do I see which project used my Claude usage?"
    a: "In Claude Code, run /usage on a paid plan for a breakdown of recent usage by skills, subagents, plugins and MCP servers, with recommendations. For tokens by project, model and surface over time, a tool that reads Claude Code's session files can chart it. Both only see what ran on that Mac."
sources:
  - title: "Manage costs effectively, Why usage climbs in a long session (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs#why-usage-climbs-in-a-long-session"
    checked: 2026-12-11
    supports: "Long context, cache misses after a break, session-scoped scheduled tasks, background command check-ins, cross-session messages, goal check-ins, subagents and workflows, agent teammates and compaction each add usage; /usage recommends a change for behaviours behind 10% or more of recent usage."
  - title: "Manage costs effectively, Plan usage breakdown (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs#plan-usage-breakdown"
    checked: 2026-12-11
    supports: "On Pro, Max, Ultra, Team and Enterprise plans /usage shows attribution to skills, subagents, plugins and MCP servers as percentages, recommendations, and loops; d and w switch between the last 24 hours and 7 days; figures are approximate and computed from local session history on this machine, so usage from other devices or claude.ai is not included."
    quote: "usage from other devices or claude.ai is not included"
  - title: "Manage costs effectively, Background token usage (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/costs#background-token-usage"
    checked: 2026-12-11
    supports: "Session recap and idle compaction can use tokens while you're idle; prompt suggestions send a short request after Claude responds."
  - title: "Run prompts on a schedule (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/scheduled-tasks"
    checked: 2026-12-11
    supports: "To stop a fixed-interval loop or a task scheduled by asking Claude, ask Claude to cancel it; Esc and Ctrl+C don't stop it."
  - title: "How do usage and length limits work? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-12-11
    supports: "Usage across claude.ai, Claude Code and Claude Desktop counts toward the same limit; consumption depends on conversation length and complexity, features, model and effort level; long chats with automatic context management use more; Anthropic may adjust usage limits at its discretion; Settings > Usage shows the session and next weekly reset."
  - title: "Usage limit best practices (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
    checked: 2026-12-11
    supports: "Message length, file attachment size, conversation length, tool use, model, effort level, artifacts and multi-step tasks affect how quickly you reach limits; project content counts less when reused, but caches expire after inactivity."
  - title: "Claude Fable models on your plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-12-11
    supports: "On Max and Ultra, Fable models draw from the regular weekly limits and use them faster than other models; up to 50% of the weekly limit can go on Fable; on Pro they run on usage credits."
    quote: "use them faster than other Claude models"
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-12-11
    supports: "Limits are shared across Claude and Claude Code, and IDE usage counts toward the same limits."
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-11
    supports: "/usage shows session cost, plan usage limits and activity stats, plus a breakdown of what counts against your plan limits on paid plans; /cost and /stats are aliases."
  - title: "cl_audit README at v26.12.0 (n-uf): Usage history"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/README.md"
    checked: 2026-12-11
    supports: "Usage history (24 h / 7 d / 30 d) is read from the session files Claude Code writes on the Mac; tokens per day per profile and where they go by project, model and surface; usage from claude.ai chats, other computers or cloud sessions isn't there."
related:
  - /blog/claude-usage-limits/
  - /blog/how-to-save-claude-usage/
  - /use-cases/claude-code-usage-history/
  - /blog/check-claude-usage-mac/
---

Why is my Claude usage so high? Usually because Claude is re-reading a lot of context on your behalf, in a long chat, a Claude Code session left open for hours or a task running while you're away. The other common cause is usage you didn't see: claude.ai and other devices draw on the same limit. The quickest way to find yours is to work down from the week to the day, the project and the model. Everything about Claude below comes from Anthropic's own pages, read on 11 December 2026.

## What counts toward your Claude usage

One budget covers every surface. Anthropic's help page says usage on claude.ai, Claude Code and Claude Desktop counts toward the same limit, and its Claude Code plan page adds that IDE usage does too. A chat on your phone and a coding session on your Mac come out of the same place. The [Claude usage limits](/blog/claude-usage-limits/) article has the limits themselves, plan by plan; this one is about where yours went.

How much a message costs isn't fixed. Anthropic's help pages name the length of your messages and the size of attached files, the length of the conversation, tool use such as Research and web search, the model, the effort level, artifacts, and multi-step tasks such as running code or browsing. Long chats cost more: with code execution on, Claude summarises earlier messages as a conversation nears the context window, and Anthropic says conversations that trigger this consume more of your limit.

## Why is my Claude usage so high in a long Claude Code session?

A session that has been open for hours can use far more than your activity suggests. Anthropic's costs page lists the reasons:

- **Long context.** Claude Code sends your full conversation with every request, and each tool call sends another request carrying the results. With prompt caching it re-reads that history at the cached rate, so a one-line question in a session open all day still draws usage for the whole conversation.
- **Cache misses.** Your first message after a break longer than the cache lifetime misses the cache and reprocesses your full context. Anthropic's best-practices page says the same for chats: caches expire after a period of inactivity.
- **Scheduled tasks.** A session-scoped scheduled task fires on its interval even while the session is idle, sending your full context each time.
- **Background command check-ins.** On some accounts, Claude checks on a background command that has stopped producing output while you're away. Each check-in is a turn that sends the full context.
- **Subagents and workflows.** Every subagent, and every agent a workflow spawns, sends its own requests on top of the main conversation's.
- **Agent teammates.** Each active teammate keeps consuming tokens until it exits.
- **Compaction.** `/compact` reads the conversation it summarises, so compacting a large context is itself a large request. `/clear`, per the page, costs nothing.

The page adds three smaller sources: cross-session messages delivered to an idle session, goal check-ins while background work keeps a goal waiting, and, under "Background token usage", session recap, idle compaction and prompt suggestions, which can all run while you're idle. {{live:/blog/claude-code-token-usage/}}[Claude Code token usage](/blog/claude-code-token-usage/) shows how to count what a prompt costs before you send it.{{/live}}

## Why is my Claude usage going so fast on Fable?

If you're on Max or Ultra, look at the model. Anthropic's Fable page says Fable models draw from your plan's regular weekly limits "and use them faster than other Claude models", with up to 50% of the weekly limit available for them at no extra cost. On Pro they aren't part of the plan's limits at all and run on usage credits. A week spent mostly on Fable can look very different from the same week on another model. Switching model with `/model` is the lever, where the work allows it.

## Why did my Claude usage suddenly jump?

A jump is usually one of three things. Something started working without you: a scheduled task, a background check-in, a subagent run. Or you hit a cache miss on a very large context, often the first message after lunch. Or the usage came from somewhere you weren't looking, such as claude.ai or a second computer on the same account.

There's a fourth we can't see from here. Anthropic's help page says it may adjust usage limits at its discretion to manage capacity. A week that looks different with the same habits may be a change on Anthropic's side, and its pages don't say when one happens.

## How to find what used your Claude usage

Work from the top down, and stop when you find something big.

1. **The week.** Settings ▸ Usage in Claude shows your current session with the time remaining and your next weekly reset. That tells you how much is gone and how long you have, not where it went. [When Claude's limits reset](/blog/claude-limit-reset-time/) shows how to read the reset time.
2. **The breakdown.** In Claude Code on a Pro, Max, Ultra, Team or Enterprise plan, `/usage` shows what counts against your plan limits. Anthropic's costs page says it attributes recent usage to skills, subagents, plugins and individual MCP servers as percentages of the total, and lists recommendations, each starting with a share of your recent usage of at least 10%. It also has rows for the heaviest `/loop` or other scheduled tasks. Press `d` or `w` for the last 24 hours or 7 days.
3. **What the breakdown misses.** The page says the figures are approximate and computed from local session history on this machine, so usage from other devices or claude.ai is not included. If the breakdown looks too small for the week, the rest is probably elsewhere.
4. **The fix shortcut.** When the footer says something like `f to fix 2 of 3`, `f` acts on the recommendations Claude Code can apply. It needs v2.1.305 or later.

## Seeing your week by project and model on a Mac

`/usage` gives each cause as a share of recent usage. For the same usage laid out day by day, cl_audit, our free Mac app, has a usage history: it reads the session files Claude Code writes on your Mac and charts, over 24 hours, 7 days or 30 days, the tokens per day for each profile and where they go by project, model and surface (Terminal, the desktop Code tab, VS Code, SDK apps). Only the time, model, token counts, project folder and surface of each reply are read, and nothing is uploaded.

It has the same blind spot as `/usage`, and for the same reason: usage from claude.ai chats, other computers and cloud sessions isn't there. The limit bars on its cards come from Anthropic, so those do include everything; the history explains only what happened in Claude Code on this Mac. [Claude Code usage history](/use-cases/claude-code-usage-history/) goes through it, and [how to check Claude usage on a Mac](/blog/check-claude-usage-mac/) compares it with the other ways. cl_audit is an independent tool, not affiliated with Anthropic. If a week keeps running hot, [Claude usage limit notifications](/use-cases/claude-usage-limit-alerts/) can tell you at a level you choose, before the limit is full.

## Cutting Claude usage once you've found it

Match the fix to the cause. For long contexts, Anthropic's costs page suggests `/clear` between unrelated tasks (after `/rename`, so you can find the session again) and custom compaction instructions. For idle work, ask Claude to cancel a scheduled task you no longer need, and stop a background command from `/tasks`. For heavy models and effort, it suggests starting with Opus for complex work and Sonnet for lighter tasks, and lowering the effort level, since extended thinking is on by default and thinking tokens are billed as output tokens. For chats, Anthropic's best-practices page says to plan first, batch similar requests, reuse context and put documents you reference repeatedly into a project. The habits are collected in [how to save Claude usage](/blog/how-to-save-claude-usage/).
