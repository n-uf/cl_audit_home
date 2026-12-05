---
title: "Claude Console vs Claude AI: how you pay and what you get"
description: "Claude Console vs Claude AI: the Console is for API keys and per-token billing, a Claude plan is a subscription. Accounts, costs and Claude Code."
h1: "Claude Console vs Claude AI: which account you need, and what each costs"
mainKeyword: "claude console vs claude ai"
kind: comparison
published: 2026-12-05
updated: 2026-12-05
draft: false
actions: false
author: n-uf
takeaways:
  - "The Claude Console is Anthropic's developer platform for API keys and billing; Claude AI (claude.ai) is the chat product, with a free plan and paid subscriptions. Anthropic's help pages call them separate products."
  - "A Pro plan doesn't include API usage. Max, Ultra and Team include monthly API credits that you claim by linking a Console organization, and those credits don't cover Claude Code."
  - "Console usage is paid per token, mostly from prepaid credits (or by invoice, by arrangement). New users get free credits to test the API, and Max, Ultra and Team add monthly API credits."
  - "One email can hold a Claude account and a Console account. Anthropic says the two operate independently."
  - "Claude Code signs in with either. A plan counts against plan limits; a Console sign-in is billed per token. /status shows which one is active."
faq:
  - q: "Is the Claude Console the same as claude.ai?"
    a: "No. Anthropic's help pages call Claude paid plans and the Claude Console separate products. claude.ai is the chat product on web, desktop and mobile, with a free plan and paid subscriptions. The Console is the developer platform for API keys, workspaces and billing, at platform.claude.com. The two accounts operate independently, even on one email."
  - q: "Does a Claude subscription include API access?"
    a: "Free, Pro and Enterprise plans don't. Max, Ultra and Team include monthly API credits: $100 on Max, $200 on Ultra, and $20 or $100 per Team seat, pooled up to $500. You claim them by linking a Console organization. They cover the API and the Agent SDK, not Claude Code, and they expire each billing cycle."
  - q: "Can I use one email for both a Console account and a Claude account?"
    a: "Yes. Anthropic's help center says you can hold a Claude account (Free, Pro, Max, Ultra, Team or Enterprise) and a Console account under the same email address, and that the two operate independently. Sign in to the Console with the email you use for Claude."
  - q: "Is the Claude Console free?"
    a: "No, apart from some credits. Anthropic's pricing page says new users receive free credits to test the API, and Max, Ultra and Team plans include monthly API credits. Beyond that you pay per token: most organizations pay with prepaid credits, and some are invoiced monthly by arrangement with Anthropic's sales team."
  - q: "Should Claude Code use a plan or a Console account?"
    a: "A plan if you want usage included in a monthly price, with 5-hour and weekly limits shared with claude.ai. A Console sign-in if you want API billing, where Claude Code charges by token consumption. Anthropic's docs say /login switches between them, and /status shows the method in use."
sources:
  - title: "Why is Claude API usage billed separately from my paid Claude plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/9876003-why-is-claude-api-usage-billed-separately-from-my-paid-claude-plan"
    checked: 2026-11-28
    supports: "Claude paid plans and the Claude Console are separate products; plans give Claude on web, desktop and mobile with higher usage; the Console is the developer platform with API keys and model access; to get both, subscribe and separately set up Console access; Max, Ultra and Team include a monthly allotment of API credits."
    quote: "Claude paid plans and the Claude Console are separate products"
  - title: "Can I have a Claude account and a Console account? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8987223-can-i-have-a-claude-ai-account-and-a-console-account"
    checked: 2026-11-28
    supports: "A Claude account (Free, Pro, Max, Ultra, Team or Enterprise) and a Console account can be held under one email address; they operate independently; sign in to the Console with the email used for Claude."
    quote: "These two accounts will operate independently."
  - title: "How can I access the Claude API? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8114521-how-can-i-access-the-claude-api"
    checked: 2026-11-28
    supports: "The Claude Console is where you create API keys, add users to your team and set up billing; organizations can create a Claude Console account."
    quote: "The Claude Console is where you can create API keys"
  - title: "How do I pay for my Claude API usage? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage"
    checked: 2026-11-28
    supports: "Most organizations buy prepaid credits; with none left you can't call the API until you add more; organizations with an invoicing arrangement through Anthropic's sales team are billed monthly in arrears; auto-reload; purchased credits expire a year after purchase and purchases are non-refundable; billing at platform.claude.com/settings/billing."
    quote: "can no longer call the API or use the playground until you add more"
  - title: "API credits for Max, Ultra, and Team plans (Claude Platform Docs)"
    url: "https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers"
    checked: 2026-11-28
    supports: "Max, Ultra and Team include monthly credits for the Claude API, claimed by linking a Console organization; $100 Max, $200 Ultra, $20 per Standard seat and $100 per Premium seat on Team, pooled and capped at $500; Free, Pro and Enterprise aren't eligible; they cover the API, Managed Agents, the Agent SDK and the playground, not Claude Code or extra usage in the Claude apps; unused credits expire each billing cycle; they don't change usage limits in Claude or Claude Code."
    quote: "Free, Pro, and Enterprise plans aren’t eligible."
  - title: "What is the Pro plan? (Claude Help Center)"
    url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"
    checked: 2026-11-28
    supports: "The Pro plan does not include API usage through the Claude Console; Claude Code access is a Pro benefit; Pro has a five-hour limit and a weekly limit across all models."
    quote: "The Pro plan does not include API usage through the Claude Console."
  - title: "Pricing (Claude Platform Docs)"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    checked: 2026-11-28
    supports: "API prices are per million tokens for each model; billing is based on actual monthly usage; new users receive free credits to test the API; major credit cards are accepted and credits are bought on the Billing page of the Claude Console."
    quote: "New users receive free credits to test the API."
  - title: "Claude pricing (claude.com)"
    url: "https://claude.com/pricing"
    checked: 2026-11-28
    supports: "Plans listed: Free, Pro, Max, Ultra, Team, Enterprise; Claude Code is included from Pro up; individual and Team plans are monthly subscriptions."
  - title: "Get started with Claude (Claude Platform Docs)"
    url: "https://platform.claude.com/docs/en/get-started"
    checked: 2026-11-28
    supports: "Sign up for a Claude Console account, then create an API key in the Console or sign in with the CLI."
    quote: "Sign up for a Claude Console account, or sign in to the one you have."
  - title: "Release notes (Claude Platform Docs)"
    url: "https://platform.claude.com/docs/en/release-notes/overview"
    checked: 2026-11-28
    supports: "The notes cover the Claude Platform, including the Claude API, client SDKs and the Claude Console; the Console is the web app."
    quote: "Updates to the Claude Platform, including the Claude API, client SDKs, and the Claude Console."
  - title: "Authentication (Claude Code docs)"
    url: "https://code.claude.com/docs/en/authentication"
    checked: 2026-11-28
    supports: "Claude Code accepts a Pro, Max or Ultra login, Claude for Teams or Enterprise, Claude Console credentials, or a cloud provider; Console sign-in with or without an API key; a keyless Console sign-in signs you out of any claude.ai login stored on the machine and /logout undoes it; separate configuration directories don't keep two keyless Console sign-ins apart; ANTHROPIC_API_KEY outranks a subscription login; /status shows the active method; a Console organization's ID is at platform.claude.com/settings/organization."
    quote: "Claude Code signs you out of any claude.ai login stored on the machine"
  - title: "CLI reference (Claude Code docs)"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-28
    supports: "claude auth login --console signs in with Anthropic Console for API usage billing instead of a Claude subscription."
    quote: "sign in with Anthropic Console for API usage billing instead of a Claude subscription"
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan"
    checked: 2026-11-28
    supports: "Log in with the same credentials you use for Claude; avoid adding Console credentials during login to keep usage on the plan; an ANTHROPIC_API_KEY makes Claude Code use API billing instead of the subscription; on a Console sign-in, run /login to switch to the plan; limits are shared across Claude and Claude Code; the Max plan's monthly API credits can't be used in Claude Code or the Claude apps."
    quote: "Avoid adding any Claude Console credentials during the login process."
  - title: "Manage costs effectively (Claude Code docs)"
    url: "https://code.claude.com/docs/en/costs"
    checked: 2026-11-28
    supports: "Claude Code charges by API token consumption; Pro, Max and Ultra subscribers have usage included; on the Console, usage is billed per token to the organization and spend is seen on the Console Cost page and capped with workspace spend limits; the first Console sign-in that creates an API key makes a workspace called Claude Code."
    quote: "Claude Code charges by API token consumption."
  - title: "Enforce network-level access control with Tenant Restrictions (Claude Help Center)"
    url: "https://support.claude.com/en/articles/13198485-enforce-network-level-access-control-with-tenant-restrictions"
    checked: 2026-11-28
    supports: "Where the Organization ID is: in Claude under Organization settings > Organization (and Settings > Account for Enterprise members); for Console organization members under Settings > Organization."
    quote: "Members of Console organizations can find this in Settings > Organization."
  - title: "Usage Policy (Anthropic), effective Nov 12, 2026"
    url: "https://www.anthropic.com/legal/aup"
    checked: 2026-11-28
    supports: "Among things not to do: creating multiple accounts to avoid detection or circumvent product guardrails."
    quote: "create multiple accounts, to avoid detection"
  - title: "cl_audit FAQ (cl-audit.n-uf.com)"
    url: "https://cl-audit.n-uf.com/faq/"
    checked: 2026-11-28
    supports: "cl_audit works with Claude plans that have usage limits (Pro, Max, Ultra, Team) signed in to Claude Code; a profile that uses an API key is billed per token instead and has no usage limits to show."
    quote: "has no usage limits to show"
related:
  - /blog/claude-team-and-personal-account/
  - /blog/claude-code-switch-account/
  - /blog/claude-usage-credits/
  - /blog/claude-spend-limit/
---

Claude Console vs Claude AI comes down to how you pay and what you use. Claude AI, the claude.ai chat product with its apps and Claude Code, is sold as plans: Free, Pro, Max, Ultra, Team or Enterprise, with the paid ones billed as a subscription. The Claude Console is Anthropic's developer platform, where you create API keys and pay per token. Anthropic's help pages call them separate products with separate billing. You can hold both on one email, and Claude Code can sign in with either.

## Claude Console vs Claude AI: what differs?

Anthropic's help pages, read on 28 November 2026, keep these apart.

| | Claude AI (a plan) | Claude Console |
|---|---|---|
| Who it's for | Anyone using Claude in the apps, on the web or in Claude Code | Developers and organizations building on the API |
| How you pay | A subscription (or the Free plan) | Per token, from prepaid credits or by invoice |
| What you get | Claude on web, desktop and mobile, within the plan's usage limits | API keys, workspaces, billing and usage reports |
| Sign-in | claude.ai | platform.claude.com |
| Organization | Team and Enterprise have one, with its own ID | Its own organization, with its own ID |
| Claude Code | Included from Pro up, drawing on plan limits | Billed per token to the Console organization |

*Source: Anthropic's Claude Help Center and Claude Platform docs listed under sources, checked 28 November 2026.*

## What is a Claude Console account?

Anthropic's help center says the Claude Console is where you create API keys, add people to your team and set up billing. The address is platform.claude.com; the old console.anthropic.com forwards there, which we checked on 28 November 2026. Anthropic's docs call the wider product the Claude Platform, with the API, the SDKs and the Console. An account there belongs to an organization, which holds the API keys, the members, the workspaces and the credit balance.

A Claude account is different. It's the login you use for claude.ai, the Claude app and Claude Code on a plan. Anthropic's page on why API usage is billed separately says plans give you Claude on the web, desktop and mobile, with higher usage, while the Console is the developer platform with API keys and model access. To get both, you subscribe and separately set up Console access.

## How much does a Claude Console account cost?

You pay for what the API uses. Billing is per token, with a price per million tokens for each model on Anthropic's pricing page, and it follows actual usage. Most organizations pay with prepaid credits, bought before they use the API. Anthropic's help page on paying for the API says that with none left you can't call the API or use the playground until you add more. Auto-reload tops the balance up when it drops below a threshold you set. Purchased credits expire a year after purchase, and purchases aren't refundable. Organizations with an invoicing arrangement through Anthropic's sales team are billed monthly instead.

Anthropic's pricing page says new users receive free credits to test the API, and some plans include monthly credits (below). Past those, you pay for every token.

If a bill worries you, set a limit first. The Console has monthly spend caps and workspace limits, covered in [what the Claude spend limit caps](/blog/claude-spend-limit/).

## Claude Console account vs subscription: does a plan include API credits?

A Pro plan doesn't. Anthropic's Pro page says it "does not include API usage through the Claude Console". Max, Ultra and Team do include a monthly credit for the API. As of 28 November 2026 that's $100 on Max, $200 on Ultra, and $20 per Standard seat or $100 per Premium seat on Team, pooled and capped at $500. To get it you link a Console organization to the plan in your billing settings, and Free, Pro and Enterprise aren't eligible.

These credits cover the API, the Agent SDK and the Console playground. They don't cover Claude Code or extra usage in the Claude apps, they expire at the end of each billing cycle, and they don't change your plan's limits.

Two details from the same page are easy to miss. New subscribers can claim the credits after 7 days on an eligible plan, and on Team only the Primary Owner or an Owner can link the organization. Each plan links to one Console organization and you can't change the link yourself, so link the one you build in. Included credits are spent before any you bought, and if they're all you have, API requests stop until next month's arrive; nothing is charged to your Claude plan.

Three things get called credits, so keep them apart:

- **Console credits** are bought in the Console and pay for API usage.
- **Monthly API credits** come with Max, Ultra and Team and land in the Console organization you linked.
- **Usage credits** are on a plan: pay-as-you-go spending after a plan limit is full, set in Settings ▸ Usage. See [Claude usage credits](/blog/claude-usage-credits/).

Credits on one side don't add to the other. API usage is its own meter, and your plan's 5-hour and weekly limits are explained in [Claude usage limits](/blog/claude-usage-limits/). Holding both accounts is allowed. Anthropic's Usage Policy, effective 12 November 2026, does list creating multiple accounts to circumvent product guardrails among the things not to do, so choose by how you want to pay, not as a way to get more usage.

## Can one email have a Claude account and a Console account?

Yes. Anthropic's help center says you can hold a Claude account and a Console account under the same email address, and that these two accounts operate independently. Sign in to the Console with the email you use for Claude.

Each has its own organization settings. In Claude, a Team or Enterprise plan's organization ID is under Organization settings ▸ Organization. In the Console it's under Settings ▸ Organization, at platform.claude.com/settings/organization. The page on a [Claude Team and personal account](/blog/claude-team-and-personal-account/) explains where to find the organization ID and what it identifies.

## Claude Console vs Claude AI vs Claude Code: which sign-in?

Claude Code accepts either. Anthropic's authentication page lists, among other options, a Pro, Max or Ultra login, Claude for Teams or Enterprise, Claude Console credentials and cloud providers. The choice sets the meter.

- **Signed in with a plan:** Claude Code usage counts against your plan's limits, shared with claude.ai. Anthropic's Claude Code docs say Pro, Max and Ultra subscribers have usage included.
- **Signed in with the Console:** Claude Code charges by API token consumption, billed to the Console organization. Anthropic's docs say the first time Claude Code creates an API key for a member, a workspace called "Claude Code" is created in the organization.

To use the Console from the shell, `claude auth login --console` signs in "for API usage billing instead of a Claude subscription". Inside Claude Code, the `/login` prompt offers the same choice. On a keyless Console sign-in, Anthropic's docs say Claude Code signs you out of any claude.ai login stored on the machine; `/logout` removes that Console sign-in, and `/login` signs you in to your plan again. They also say separate `CLAUDE_CONFIG_DIR` folders don't keep two keyless Console sign-ins apart, because Claude Code stores that kind of sign-in outside the folder.

Going back is one command. Anthropic's help page says that if you're logged in through the Console, run `/login` to switch to your plan. It also warns that an `ANTHROPIC_API_KEY` in your environment makes Claude Code use API billing instead of the subscription, and to keep usage on the plan, avoid adding Console credentials during login. `/status` shows the method in use. The steps are in the guide to [switching account in Claude Code](/blog/claude-code-switch-account/).

## Which one do you need, Claude Console or Claude AI?

Use a plan if you work in the Claude apps or Claude Code and want a fixed price with limits that reset. Use the Console if you build on the API or want Claude Code billed per token. You can hold both on one email: a plan for daily work and a Console organization for something you build.

cl_audit, our free Mac app, sits on the plan side. It shows the 5-hour and weekly limits of Claude plans signed in to Claude Code. A profile that uses an API key is billed per token and has no usage limits to show; for API spend, use the Console's Cost page. cl_audit is an independent tool, not affiliated with Anthropic. If you're on a plan, our [Claude usage tracker for Mac](/) keeps those limits in your Dock.
