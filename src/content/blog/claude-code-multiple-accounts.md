---
title: "Claude Code multiple accounts with CLAUDE_CONFIG_DIR"
description: "Claude Code multiple accounts on a Mac: one CLAUDE_CONFIG_DIR folder per account, zsh aliases, where each login is stored, and cl_audit profiles."
h1: "Claude Code multiple accounts with CLAUDE_CONFIG_DIR"
mainKeyword: "claude code multiple accounts"
kind: how-to
published: 2026-11-02
updated: 2026-12-19
author: n-uf
takeaways:
  - "Anthropic's docs give one way to stay signed in to several Claude Code accounts: a separate configuration directory per account, chosen with CLAUDE_CONFIG_DIR."
  - "Each directory has its own settings, session history and login; on macOS Claude Code keys the Keychain entry to the directory."
  - "A zsh alias per account is the whole switch: claude-work and claude-personal can run in two Terminal windows at once."
  - "A new folder starts empty, so CLAUDE.md, agents and skills have to be copied or shared."
  - "cl_audit builds the folders for you as profiles and shows each profile's 5-hour and weekly limits; two profiles can share an account, and its Capacity card adds up what's left across your accounts."
faq:
  - q: "Can Claude Code use two accounts at the same time?"
    a: "Yes, with one configuration folder per account. Anthropic's authentication docs say to set CLAUDE_CONFIG_DIR to the directory of the account you want when you start claude. Each directory has its own settings, session history and login, so two Terminal windows can run two accounts."
  - q: "Why does Claude Code still use my old account after I sign in?"
    a: "Something outranks the sign-in. Anthropic's docs rank ANTHROPIC_AUTH_TOKEN, ANTHROPIC_API_KEY, an apiKeyHelper script and CLAUDE_CODE_OAUTH_TOKEN above the sign-in from /login. Run /status to see which one is active, unset the variable, relaunch claude and sign in again. A different CLAUDE_CONFIG_DIR is the other usual cause."
  - q: "How do I switch accounts in Claude Code?"
    a: "Run the alias for the account you want, such as claude-work. There is no switch command: the folder you start claude with decides the account. Without folders you can use /logout and /login, but that signs the first account out."
  - q: "Can I use two Claude accounts in VS Code?"
    a: "The simplest way is Sign out in the panel's Settings section, or /logout, then sign in with the other account. That works but repeats every time you switch. To skip it, give each account its own VS Code profile with its own CLAUDE_CONFIG_DIR folder, so each profile keeps its own sign-in."
  - q: "Why does Claude Code say my login expired?"
    a: "Anthropic's error reference gives the reason: the OAuth service rejected the stored refresh token, so Claude Code cleared the saved credentials. A claude.ai login has an end date, and using Claude Code doesn't extend it. Run /login inside Claude Code to sign in again."
sources:
  - title: "Claude Code docs: Authentication (Log in with multiple accounts, Credential management)"
    url: "https://code.claude.com/docs/en/authentication"
    checked: 2026-11-02
  - title: "Claude Code docs: Environment variables (CLAUDE_CONFIG_DIR, ANTHROPIC_API_KEY)"
    url: "https://code.claude.com/docs/en/env-vars"
    checked: 2026-11-02
  - title: "Claude Code docs: CLI reference (claude auth)"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-02
  - title: "Claude Code docs: Explore the .claude directory"
    url: "https://code.claude.com/docs/en/claude-directory"
    checked: 2026-11-02
  - title: "Claude Code docs: Commands"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-02
  - title: "Claude Code docs: Desktop (Environment variables in local sessions, CLAUDE_CONFIG_DIR)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-11-02
  - title: "anthropics/claude-code issue #20131: Multi-Account Profile Support (closed 17 Aug 2026)"
    url: "https://github.com/anthropics/claude-code/issues/20131"
    checked: 2026-11-02
  - title: "anthropics/claude-code issue #22872: Switching between personal and work Claude Code accounts"
    url: "https://github.com/anthropics/claude-code/issues/22872"
    checked: 2026-11-02
  - title: "anthropics/claude-code issue #20553: OAuth credentials shared across CLAUDE_CONFIG_DIR profiles"
    url: "https://github.com/anthropics/claude-code/issues/20553"
    checked: 2026-11-02
  - title: "anthropics/claude-code issue #18435: multiple accounts in the Claude Desktop app"
    url: "https://github.com/anthropics/claude-code/issues/18435"
    checked: 2026-11-02
  - title: "cl_audit README (n-uf/cl_audit): Adding a profile, How it works"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    quote: "The default profile is the one on `~/.claude` with the usual Claude app"
  - title: "cl_audit CHANGELOG, 26.11.88 (one account in several profiles)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.88: one account can be in several profiles, each with its own Claude Code folder; every profile on a shared account shows that account's numbers; New profile's Account pop-up lists the other profiles' accounts as choices, and picking one signs in to it in the new profile's own folder; a sign-in that lands on another profile's account is taken, no longer refused."
    quote: "A sign-in that lands on another profile's account is taken. It is no longer refused."
  - title: "cl_audit CHANGELOG, 26.11.18"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.18: before the sign-in a switch closes the profile's Claude window, makes a backup and moves its Code-tab sessions and scheduled tasks to the account switched to, each checked, with a receipt; a session a running Claude Code owns stays until a later switch."
    quote: "The switch moves the Claude window's sessions inside the one folder"
  - title: "cl_audit CHANGELOG, 26.11.22"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.22: account switching, import, export and Move to another Mac carry an Experimental warning (they can lose data, so use them for testing only); before account switching, import, restore, export or making the default profile runs, cl_audit asks you to confirm the risk of data loss."
    quote: "they can lose data, so use them for testing only"
  - title: "cl_audit CHANGELOG, 26.11.89 (New profile)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/CHANGELOG.md"
    checked: 2026-11-29
    supports: "26.11.89: New profile has one ON THIS MAC card with Claude window, Dock icon and Menu bar switches (Menu bar on to start); the steps are Sign in, Claude window, then the Dock icon; Sign in makes the Claude Code folder first and the Claude app may stay open; the Claude window step waits for the Claude app to close, with Quit, Check again and Continue anyway; the foot has Cancel and Create; until the profile has a name Sign in is off; the Account pop-up lists accounts in use, other profiles' standby accounts, accounts found on this Mac, then Sign in to another account."
    quote: "The Claude app may stay open: it never writes that folder."
  - title: "cl_audit README at v26.12.1 (n-uf/cl_audit): Old numbers, and when Claude has a problem; Profile settings, Alerts; Security"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/README.md"
    checked: 2026-12-19
  - title: "Claude Code docs: Error reference (Authentication, Remote Control and the signed-in account)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-03
  - title: "Claude Code docs: Troubleshoot installation and login (Reset your login, Not logged in or token expired)"
    url: "https://code.claude.com/docs/en/troubleshoot-install"
    checked: 2026-12-03
  - title: "Claude Code docs: Use Claude Code in VS Code (extension settings, sign-in and sign-out, /status, /usage, CLI on PATH)"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-11-02
  - title: "Claude Code extension manifest, version 2.1.317 (Open VSX): claudeCode.environmentVariables, type and machine scope"
    url: "https://open-vsx.org/api/Anthropic/claude-code/alpine-arm64/2.1.317/file/package.json"
    checked: 2026-11-02
  - title: "VS Code docs: Profiles (New Profile, Empty Profile, folder association, New Window with Profile)"
    url: "https://code.visualstudio.com/docs/configure/profiles"
    checked: 2026-11-02
  - title: "VS Code docs: Settings (user settings JSON, profile-scoped user settings)"
    url: "https://code.visualstudio.com/docs/configure/settings"
    checked: 2026-11-02
  - title: "anthropics/claude-code issue #30538: VS Code extension ignores CLAUDE_CONFIG_DIR environment variable"
    url: "https://github.com/anthropics/claude-code/issues/30538"
    checked: 2026-11-02
  - title: "Manage API key environment variables in Claude Code (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12304248-manage-api-key-environment-variables-in-claude-code"
    checked: 2026-12-03
  - title: "Use Claude Code with your Pro, Max, or Ultra plan (Claude Help Center)"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-12-19
    supports: "IDE usage counts toward the same usage limits shared across Claude and Claude Code; when the account you want isn't offered: /logout, claude update, restart the terminal completely, then run claude and select the account."
    quote: "IDE usage counts toward the same usage limits shared across Claude and Claude Code."
  - title: "VS Code docs: Workspace Trust (workspace settings in Restricted Mode, .vscode shared with the repository)"
    url: "https://code.visualstudio.com/docs/editing/workspaces/workspace-trust"
    checked: 2026-12-19
    supports: "Workspace settings are shared with anyone who clones the repository, and VS Code disables a set of workspace settings in Restricted Mode."
    quote: "VS Code disables a set of workspace settings when running in Restricted Mode."
  - title: "VS Code API docs: Contribution points, configuration scopes (machine)"
    url: "https://code.visualstudio.com/api/references/contribution-points#Configuration-property-schema"
    checked: 2026-12-19
    supports: "The machine scope is for settings that can be set only in user settings or only in remote settings."
    quote: "Machine specific settings that can be set only in user settings or only in remote settings."
  - title: "VS Code source: configurationRegistry.ts (machine scope; restricted settings not read from untrusted workspace settings)"
    url: "https://github.com/microsoft/vscode/blob/main/src/vs/platform/configuration/common/configurationRegistry.ts"
    checked: 2026-12-19
    supports: "The machine scope can be configured only in local and remote user settings; a restricted setting is read only from trusted sources."
    quote: "Machine specific configuration, which can be configured only in local and remote user settings."
  - title: "VS Code source: workbench configuration.ts (WORKSPACE_SCOPES leave out machine; PROFILE_SCOPES include it)"
    url: "https://github.com/microsoft/vscode/blob/main/src/vs/workbench/services/configuration/common/configuration.ts"
    checked: 2026-12-19
    supports: "The scopes read from workspace settings leave out ConfigurationScope.MACHINE; the scopes read for a profile start with it."
    quote: "export const WORKSPACE_SCOPES = [ConfigurationScope.WINDOW, ConfigurationScope.RESOURCE, ConfigurationScope.LANGUAGE_OVERRIDABLE, ConfigurationScope.MACHINE_OVERRIDABLE];"
  - title: "VS Code source: terminalConfiguration.ts (terminal.integrated.env.osx)"
    url: "https://github.com/microsoft/vscode/blob/main/src/vs/workbench/contrib/terminal/common/terminalConfiguration.ts"
    checked: 2026-12-19
    supports: "terminal.integrated.env.osx adds environment variables for terminals on macOS and is marked restricted, with no machine scope."
    quote: "Object with environment variables that will be added to the VS Code process to be used by the terminal on macOS."
  - title: "cl_audit CHANGELOG at v26.12.1, 26.12.1 entry (an alert when Terminal's sign-in is lost)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.1/CHANGELOG.md"
    checked: 2026-12-19
    supports: "A profile whose Terminal sign-in was working tells you once when it is lost, with an alert such as Claude Work's Terminal sign-in expired."
    quote: "An alert when Terminal's sign-in is lost"
related:
  - /use-cases/multiple-claude-accounts/
  - /use-cases/claude-code-usage-history/
  - /blog/claude-team-and-personal-account/
  - /
---

Claude Code multiple accounts come down to one folder per account. Give each account its own configuration folder and tell Claude Code which one to use with the `CLAUDE_CONFIG_DIR` environment variable. Anthropic's authentication docs describe this setup: each directory has its own settings, session history and claude.ai login or API key. Put one `CLAUDE_CONFIG_DIR=...` in front of `claude`, or wrap it in a shell alias, and a work account and a personal account stay signed in side by side.

Below are the steps, where macOS keeps each login, and the traps. Further down is [cl_audit](/), our free Mac app, which builds the same folders as profiles and works as a Claude usage tracker for each one. cl_audit is an independent tool, not affiliated with Anthropic. Everything about Claude Code here comes from Anthropic's docs, read on 2 November 2026, or from the GitHub issues named in the text.

## Why Claude Code keeps one login

By default Claude Code keeps its settings, session history and plugins in `~/.claude`. On macOS it saves your login in the encrypted Keychain, in an item called `Claude Code-credentials`. One folder, one login. To change account, you sign out and sign in again.

That is the friction people describe. The request for multi-account profiles in [anthropics/claude-code#20131](https://github.com/anthropics/claude-code/issues/20131) says users must "fully log out and re-authenticate" to switch. Issue #22872 is titled "Switching between personal and work Claude Code accounts is abysmal" and is still open. The `/login` and `/logout` commands exist, and `claude auth login` and `claude auth logout` do the same from the shell, but they replace the one login rather than add a second. If one folder is all you need, [switching with /logout and /login](#switch-account-in-claude-code-with-logout-and-login) below covers those commands, what a running session does, and what to check when the old account keeps showing up.

The reply that closed #20131 on 17 August 2026 points to the folder approach below: side-by-side accounts today, each with its own config directory, and a shell alias per account. The commands reference lists no profile or switch-account command, so the folder is the documented answer. (If the Claude app is what you need to run twice, the page on [using multiple Claude accounts on one Mac](/use-cases/multiple-claude-accounts/) covers that.) When people search for "Claude Code profiles", this is usually what they end up with.

## One folder per account with CLAUDE_CONFIG_DIR

The variable is documented in two places. The authentication docs have a section called "Log in with multiple accounts". The environment variables table describes it as overriding the configuration directory (default `~/.claude`), with all settings, session history and plugins stored under that path, and as "useful for running multiple accounts side by side".

The steps:

1. Pick a folder per account, for example `~/.claude-work` and `~/.claude-personal`. They don't need to exist yet.
2. Start Claude Code with the variable set:

   ```bash
   CLAUDE_CONFIG_DIR=~/.claude-work claude
   ```

3. The first time, Claude Code walks you through login and setup for the new directory, per the docs. Sign in with the account that belongs to that folder.
4. Next time you run the same line, you're already signed in.

To check which folder a session uses, run `claude auth status` with the same variable set. It prints JSON that includes a `configDirectory` field (Claude Code 2.1.268 or later) and exits with code 0 if you're signed in, 1 if not:

```bash
CLAUDE_CONFIG_DIR=~/.claude-work claude auth status
```

Two rules from the docs are easy to miss:

- **In a settings file, write the absolute path.** Claude Code copies `env` values as written, with no shell, so `~` and `$HOME` stay as typed. Write it in the form the docs show: `"CLAUDE_CONFIG_DIR": "/Users/you/.claude-work"`.
- **Project and local settings can't set it.** It is ignored in a project's `.claude/settings.json`, so you can't pin one repository to one account that way. Set it in your shell, user settings or managed settings.

Inside the folder you'll find what you'd find in `~/.claude`: the docs say every `~/.claude` path lives under the new directory, including `.claude.json`, which otherwise sits at `~/.claude.json`.

## Shell aliases for switching

Typing the variable every time gets old. Anthropic's docs suggest an alias in `~/.bashrc` or `~/.zshrc`; if your shell is zsh, add one per account to `~/.zshrc`:

```zsh
# ~/.zshrc
alias claude-work='CLAUDE_CONFIG_DIR=$HOME/.claude-work claude'
alias claude-personal='CLAUDE_CONFIG_DIR=$HOME/.claude-personal claude'
```

Open a new Terminal window, or run `source ~/.zshrc`, and use the names:

```bash
claude-work       # the work account
claude-personal   # the personal account
```

To switch account in Claude Code, you pick the alias: there is no switch step, and the folder you start with decides the account. That is how a Claude Code personal and work account run side by side: one Terminal window on each, each with its own `/usage`, its own history and its own settings. The article on a [Claude Team and personal account](/blog/claude-team-and-personal-account/) covers what differs between the two kinds of seat. The alias for `claude` itself can stay as it is, so plain `claude` keeps using `~/.claude`. Anthropic's own example works this way: `claude-work` uses the work account while `claude` keeps your personal one.

To see which account a session is on, type `/status` inside Claude Code. The commands reference says it shows version, model, account and connectivity. Check it before a long task.

## Where each login is stored

On macOS the login is in the Keychain. Anthropic's docs say that with `CLAUDE_CONFIG_DIR` set, Claude Code keeps credentials keyed to that directory, so a session with a different directory reads a different entry. If the Keychain rejects the write, for example when it's locked in an SSH session, Claude Code falls back to a `.credentials.json` file in the same directory, with mode `0600`.

The login is not part of what you copy when you [back up Claude Code sessions](/blog/back-up-claude-code-sessions/). cl_audit's README, in its "How it works" section, says how the item is named: `Claude Code-credentials` for the default `~/.claude`, and `Claude Code-credentials-<first 8 hex of SHA-256 of the folder path>` for a `CLAUDE_CONFIG_DIR` folder. So each folder you create gets its own Keychain item. The README also notes that any app running under your macOS user can read Claude Code's saved login the same way; that is how Claude Code stores it, so install only software you trust.

One history note. In January 2026 a bug report, [#20553](https://github.com/anthropics/claude-code/issues/20553), said Claude Code used the same Keychain item for every `CLAUDE_CONFIG_DIR` profile, so one account's tokens overwrote the other's. That issue is still open. Anthropic's current docs describe the per-directory key, and cl_audit's README describes the hashed name, so the behaviour has probably changed since. If two folders ever log each other out, update Claude Code first, and mention #20553 if you report it.

## Sharing CLAUDE.md, agents and skills

A fresh folder starts empty. The files that make Claude Code feel like yours live in the config directory: your global `CLAUDE.md`, agents, skills and commands, plus settings and memory. Anthropic's docs put these global files in `~/.claude`, so a second folder doesn't see them.

A commenter on #22872 summed up the gap in June 2026: what people want is "shared config, separate credentials", and giving each account its own directory "isolates everything". By hand, that means copying the files you want into each folder and keeping the copies in sync ([moving Claude Code to a new computer](/blog/move-claude-code-to-new-computer/) lists what is in the folder). Anthropic's docs don't describe a sharing option.

cl_audit handles this when it creates a profile. In **Settings ▸ ＋ (New profile)** you choose **Sign in to another account…**, which makes a new Claude Code folder (`~/.claude-<name>`), and you can share instructions, agents, skills, commands or memory from another Claude Code folder. Credentials stay separate, because the login is per folder. Your first folder, `~/.claude`, usually holds the files you've built up, so it's the natural source.

## Doing it with cl_audit profiles

A profile in cl_audit is one Claude setup: a Claude Code folder with its sign-in, and optionally a Claude window and a Dock icon. Each profile points at one Claude Code folder, so the folders you made above can become profiles.

![cl_audit launcher with three Claude profiles and limits](/img/guides/launcher-profiles.webp "The launcher: ⌘↩ opens Terminal with Claude Code set to that profile's folder. Sample data.")

On a Mac with no profile, cl_audit first opens **Set up cl_audit** and makes the default profile on `~/.claude`. **New profile** takes you through each profile after it, on one page:

1. The account. Name the profile first: until it has a name, Sign in is off. The pop-up in the **Account** card lists the accounts other profiles use, then their standby accounts, then accounts already signed in to a Claude Code folder no profile uses yet, such as the `~/.claude-work` you made by hand. Picking one of those connects that folder as it is: its sign-in, settings and history stay. Picking another profile's account signs in to it in the new profile's own folder. For a new account, choose **Sign in to another account…**, the last row: cl_audit makes the folder and opens Claude Code's own sign-in in Terminal with the address filled in. The address only fills in the sign-in; the account your browser is signed in to at claude.ai decides, so switch it there first.
2. The switches, in the **ON THIS MAC** card. **Claude window** gives the profile a Claude app window signed in to the same account. **Dock icon** gives it a Dock icon with its usage. **Menu bar**, on to start, gives it a menu bar icon too. With Claude window and Dock icon off, the profile is usage only: its limits show on the dashboard and in alerts, with nothing in the Dock.
3. Sign in. It makes the Claude Code folder first, and the Claude app may stay open, since it never writes that folder. Claude's own sign-in does the work, and cl_audit never sees the password. With a Claude window, the next step waits for the Claude app to close (it offers Quit, Check again and Continue anyway), then you sign that window in to the same account. Its Code sidebar starts empty. Last, add the Dock icon or choose Start reading usage, then **Create** at the foot of the page. A sign-in you skip can follow from Settings.

An account another profile already has is taken: each profile keeps its own folder, and both show that account's numbers. cl_audit tells accounts apart by account plus organisation, checked by their ids. A personal plan and a Team seat on one email are two accounts, so they can be two profiles. A profile only shows the limits its own accounts already have.

After setup, the pieces you'd otherwise script yourself are in the app (see [your Claude Code history by day](/use-cases/claude-code-usage-history/) for the numbers):

- Press ⌘↩ in cl_audit's launcher to open Terminal for the profile you've highlighted, with its Claude Code folder, so you don't have to remember which alias goes with which account.
- Each profile's Dock icon shows its 5-hour and weekly limits, which cl_audit's background agent reads from Anthropic with that profile's Claude Code sign-in. The agent also sends the alerts. The [demo dashboard](/dashboard/) shows what the cards and Dock icons look like, and the [FAQ](/faq/) covers what the agent reads and where it sends it.
- Usage history comes from the session files Claude Code writes in each folder: tokens per day, and where they go by project, model and surface. Nothing leaves your Mac.

The page on multiple Claude accounts on one Mac covers the Claude app side, where each extra account gets its own Claude window. cl_audit is free and source-available; if you want to try it you can [download cl_audit](/install/). It needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.

Anthropic doesn't pool limits: each account's [Claude usage limits](/blog/claude-usage-limits/) are its own. cl_audit shows what each seat has used, and its Capacity card totals what's left without changing any limit. It can switch a profile between your own accounts when you ask, and the switch is meant to move the Code sessions with it, after a backup ([sessions lost after switching accounts](/blog/claude-sessions-lost-switching-accounts/) covers what can go wrong). Whether someone may use more than one Claude account is set by Anthropic's terms.

{{experimental: switch}}

## Switch account in Claude Code with /logout and /login

If you only swap now and then, signing out and in is enough. From Anthropic's authentication, CLI and troubleshooting pages (read on 5 November 2026): type `/logout` at the Claude Code prompt, close Claude Code, start `claude` again, choose **Claude account with subscription**, sign in with the account you want in the browser (press `c` to copy the sign-in URL if it doesn't open), then type `/status` to see the version, model, account and connectivity. Signing out also resets the first-launch setup, and it removes all stored credentials, including saved MCP server sign-ins and plugin secrets, so you'll authorize those servers again. You don't have to sign out first: `/login` from within Claude Code moves a Console sign-in to your subscription. Which account you pick matters most when one email has both a personal plan and a Team seat; [Claude Team and personal account](/blog/claude-team-and-personal-account/) covers how those differ.

| Command | What Anthropic's CLI reference says | Worth knowing |
|---|---|---|
| `claude auth login` | Sign in to your Anthropic account | `--email` pre-fills your email address, `--sso` forces SSO; running it before your first session lets Claude Code skip the sign-in prompt |
| `claude auth logout` | Log out from your Anthropic account | Prints `Successfully logged out from your Anthropic account.` once the sign-out is saved |
| `claude auth status` | Show authentication status as JSON | `--text` for readable output; exit code 0 if signed in, 1 if not; the `configDirectory` field names the folder the CLI uses |

Either way you replace the one sign-in Claude Code keeps for that folder, and a second account isn't added.

**A session that's already running.** Anthropic's pages don't describe what a conversation in progress does when the account under it changes, so finish the task first. What they do say: transcripts are files in the configuration folder (`projects/<project>/`) and stay when you sign out, and `/resume` opens the session picker; windows on one folder share the saved sign-in, so a session showing `Not logged in · Please run /login` picks up a sign-in made in another window on the same folder without a restart (on macOS from v2.1.286); signing in to a different claude.ai account or organization while a Remote Control session runs ends that session, and your local session keeps running; and `CLAUDE_CONFIG_DIR` is set at launch, so changing folder means starting `claude` again.

**Switching and the old account keeps showing up?** Go down this list; `/status` is the tool for all of it.

1. **A credential that outranks your sign-in.** Anthropic's authentication page ranks cloud provider variables, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_API_KEY`, an `apiKeyHelper` script and `CLAUDE_CODE_OAUTH_TOKEN` above the subscription sign-in from `/login`, and the error reference is blunt that environment variables and `apiKeyHelper` take precedence over it. Run `env | grep ANTHROPIC` in the same shell; direnv, dotenv plugins and IDE terminals can load a stale key from a project's `.env` file. Unset the variable, remove it from your shell profile, relaunch `claude` and sign in again. A `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token` is a special case: `/login` switches the current session, but new sessions use the token again until you remove it.
2. **A different folder.** An alias, a line in `.zshrc` or a terminal profile that sets `CLAUDE_CONFIG_DIR` means you're looking at another sign-in. `claude auth status` names the folder.
3. **The Claude app or an IDE hosts the session.** The error reference says Claude Code then gets its sign-in token from that app rather than from `/login`. In the app's Code tab the message is `Authentication required · Sign in again to continue`, and Anthropic's desktop page says to sign out and back in from the app menu.
4. **The account you want isn't offered.** Anthropic's help page has steps: `/logout`, `claude update`, restart the terminal completely, then run `claude` and select the account.
5. **The sign-in won't stick.** Anthropic's troubleshooting page points to the system clock and, on macOS, the Keychain: `claude doctor` reports a warning starting `macOS Keychain is not writable`, and the unlock command is `security unlock-keychain ~/Library/Keychains/login.keychain-db`.
6. **An organization rule.** An administrator can require claude.ai sign-ins to belong to specific organizations, and Claude Code reports an error for a sign-in to any other. That's a managed setting, so ask your admin.

If you move between accounts several times a day, the folder-per-account setup above is less work than signing out each time.

## Claude Code in VS Code with multiple accounts

In the extension, sign out with **Sign out** in the panel's Settings section or with `/logout` (Claude Code v2.1.277 or later), then sign in with the other account. To skip that each time, give each account its own VS Code profile. From Anthropic's VS Code page, the extension's manifest and VS Code's own docs, read on 2 November 2026; we haven't run the whole setup end to end, it's those documented pieces put together. IDE usage counts toward the same limits shared across Claude and Claude Code, so whatever the panel is signed in to is whose limits you use.

| Way | What it switches | Where you set it | The catch |
|---|---|---|---|
| Sign out and sign in | The Claude Code panel, one account at a time | **Sign out** in the panel, or `/logout` | You repeat it every time you change account |
| One VS Code profile per account | The panel, through `CLAUDE_CONFIG_DIR` in the extension's environment | `claudeCode.environmentVariables` in that profile's user settings | Absolute path only; set up once per profile; an open bug report (below) |
| Per-project terminal setting | `claude` run in that project's integrated terminal | `terminal.integrated.env.osx` in the project's `.vscode/settings.json` | Doesn't touch the panel; needs the standalone CLI; the folder must be trusted |

The VS Code profile setup:

1. **Have a folder for the account,** a `CLAUDE_CONFIG_DIR` folder such as `~/.claude-work`, signed in once. Anthropic's page is explicit that the extension applies a `CLAUDE_CONFIG_DIR` entry only when its value is an absolute path, doesn't expand `~`, and ignores a relative value.
2. **Create a VS Code profile for the account.** In the Profiles editor choose **New Profile** and name it "Work". Keep settings in the new profile's own contents: a profile can take settings from the Default Profile instead, and then it wouldn't have settings of its own. An Empty Profile has no extensions, so install the Claude Code extension in it.
3. **Add the setting to that profile's user settings** (**Preferences: Open User Settings (JSON)** with the profile active):

   ```json
   {
     "claudeCode.environmentVariables": [
       { "name": "CLAUDE_CONFIG_DIR", "value": "/Users/you/.claude-work" }
     ]
   }
   ```

   The shape, an array of objects with `name` and `value`, is the one in the extension's manifest (version 2.1.317 on Open VSX). Do the same in a "Personal" profile with that account's folder.
4. **Open the project in that profile** with **File ▸ New Window with Profile**; VS Code associates the profile with the folder, so later you just open the folder.
5. **Open the panel and check the account.** The manifest says these variables are set when Claude is launched, so if the panel was already open, run **Developer: Reload Window**. Type `/status` in the panel (v2.1.280 or later) for the version, account and model. If you signed the folder in from Terminal already, the panel may not ask you again.

**Why not the project's settings?** The extension's manifest gives `claudeCode.environmentVariables` the `machine` scope, which VS Code configures "only in local and remote user settings", so a value in `.vscode/settings.json` is ignored, and a project's `.claude/settings.json` doesn't help either, because Claude Code ignores `CLAUDE_CONFIG_DIR` in project and local settings. The integrated terminal is different: `terminal.integrated.env.osx` has no `machine` scope, so a project's `.vscode/settings.json` can set `CLAUDE_CONFIG_DIR` there (trust the folder, since it's a restricted setting). After that `claude` started in that project's terminal uses the work folder, but it doesn't change the chat panel, and you need the standalone CLI, because the extension bundles a private copy and doesn't put `claude` on your PATH. If the file is committed, your home folder path goes with it.

**If the panel ignores the folder.** In March 2026 a bug report, [anthropics/claude-code#30538](https://github.com/anthropics/claude-code/issues/30538), said the extension ignored `CLAUDE_CONFIG_DIR` even when set through `claudeCode.environmentVariables`; it was still open on 2 November 2026. Commenters report that the setting reached the process the extension starts but the session list, `settings.json` and `.claude.json` still came from `~/.claude`, and one set the variable in a wrapper script launched through `claudeCode.claudeProcessWrapper`. No comment says how 2.1.317 behaves, so check your own setup once: run `/status` in the panel and read the account line, send one message and look for a new session file under `projects` in your folder, open the list of past conversations (if it shows your `~/.claude` sessions you've hit the part of the bug that's still reported), and make sure the path is absolute and spelled as the folder is on disk. An `ANTHROPIC_API_KEY` can still decide the sign-in whatever folder the panel uses; Anthropic's page says VS Code may not inherit your shell environment, and suggests starting it from a terminal with `code .` when you want it to.

A VS Code session counts for the profile whose folder it was written to in cl_audit's [usage history](/use-cases/claude-code-usage-history/), which counts VS Code as a surface next to Terminal; if the bug above sends files to `~/.claude`, they count for the profile that uses `~/.claude`. cl_audit doesn't change VS Code settings and has no VS Code button: you paste the folder path into the VS Code profile's settings yourself.

## Claude Code login expired

A Claude Code login expired message means Claude Code can no longer use the sign-in it saved, and it wants you to sign in again. Most of the time `/login` fixes it in a minute: run it at the prompt, or `claude auth login` from the shell, finish the sign-in in the browser, and press Enter at "Login successful". If that doesn't take, run `/logout`, close Claude Code, start `claude` again and sign in. In non-interactive mode there's no prompt, so run `claude` in the same environment, complete `/login`, then run your command again. These are from Anthropic's docs, read on 3 December 2026.

Anthropic's error reference lists several messages that look alike:

| Message | What it means |
|---|---|
| Login expired · Please run /login | The OAuth service rejected the stored refresh token, so Claude Code cleared the saved credentials |
| Login reached its time limit · Please run /login | The login reached its end date. From v2.1.318, this wording replaces "Login expired" in that case |
| Not logged in · Please run /login | No valid credential is available for this session |
| OAuth token revoked · Please run /login | You signed out everywhere, or an admin removed access |
| Please run /login · API Error: 401 OAuth access token has expired | The automatic refresh failed mid-session |
| Please run /login · API Error: 401 Invalid authentication credentials | The account or organization behind the credential was rejected; Anthropic says an expired token isn't the cause |

A claude.ai login has an end date, and using Claude Code doesn't extend it. On Claude Code v2.1.318 or later, `claude auth status --text` prints a line such as "Sign-in ends: between 2026-11-20 and 2026-11-23", and Anthropic says to sign in again before the earlier date. Claude Code also warns at startup ("Your login expires in 3 days · run /login to renew"), and `/status` shows a Login row reading "Expired — log in again" once it has run out. If Claude Code keeps logging you out, check, in this order: the system clock (token validation depends on correct timestamps); your version (before v2.1.211, waking the machine from sleep could make two sessions renew with the same token, which revoked the saved login); the macOS Keychain (when it refuses the write, Claude Code falls back to a plaintext `~/.claude/.credentials.json`; run `claude doctor`, unlock with `security unlock-keychain ~/Library/Keychains/login.keychain-db`, then `/logout` and `/login` to move the login back); and a credential that outranks your sign-in, as in the list above. A token from `claude setup-token` runs out after a year; generate a fresh one, or unset `CLAUDE_CODE_OAUTH_TOKEN` and run `/login`.

Each folder set with `CLAUDE_CONFIG_DIR` has its own claude.ai login, so each can expire on its own day; parallel sessions on one folder share a login and take turns renewing it. With a few folders, an expired login is easy to miss until a session refuses to start. In cl_audit a profile whose sign-in has expired says so in red on its card instead of showing old numbers (more on [usage that isn't updating](/blog/claude-usage-not-updating/)), with a **Sign in** key that opens Claude Code's own sign-in for that folder in Terminal; its opt-in **Renew sign-in by itself** only has Claude Code refresh its short-lived key, and cl_audit can't extend a login's end date or fix a sign-in Anthropic refuses. A signed-out profile's menu bar icon reads its label and "sign in" in amber ("WORK sign in"), and its menu says which case it is ("Terminal is signed out", "Terminal's sign-in has expired", "Terminal is signed in to another account"). A profile whose Terminal sign-in was working also tells you once when it is lost, with an alert such as "Claude Work's Terminal sign-in expired". [What the card says when it shows no numbers](/use-cases/switch-claude-accounts/#what-the-card-says-when-it-shows-no-numbers) lists each case.

## Gotchas with Claude Code multiple accounts

Each of these comes from Anthropic's docs, cl_audit's README or a linked issue.

- **`ANTHROPIC_API_KEY` beats your subscription.** Anthropic's environment variable docs say that when it is set, the key is used instead of your Pro, Max, Ultra, Team or Enterprise subscription, even if you're signed in. A key exported in your shell profile reaches every alias, so every folder's session would use that key instead of its login. In interactive mode Claude Code asks you to approve the key once before it overrides your subscription; with `-p` the key is always used when present. Run `unset ANTHROPIC_API_KEY` to go back to the subscription. A commenter on #22872 describes the same trap and asks for `/status` to show the auth source.
- **Console sign-ins aren't kept apart.** The authentication docs say separate directories don't keep two Claude Console sign-ins without an API key apart, because Claude Code stores that kind of sign-in outside the configuration directory.
- **The Claude app is separate.** `CLAUDE_CONFIG_DIR` is for Claude Code. The Claude app signs in to one account at a time, and a feature request for switching accounts in it, [#18435](https://github.com/anthropics/claude-code/issues/18435), was still open with nearly 1,000 thumbs-up when this was written. The Code tab inside the Claude app has its own instructions for setting `CLAUDE_CONFIG_DIR` in Anthropic's desktop docs: set it where they say, then quit and reopen the app. cl_audit's Claude windows handle the app side with a separate Claude window per profile, as described for [running several Claude accounts side by side](/use-cases/multiple-claude-accounts/).
- **VS Code doesn't use your aliases.** An alias only changes the `claude` you type in a terminal. The VS Code extension's panel can take the folder from its own `claudeCode.environmentVariables` setting instead, written as an absolute path, because the extension doesn't expand `~`. [Claude Code in VS Code with multiple accounts](#claude-code-in-vs-code-with-multiple-accounts) is covered above, with one VS Code profile per account.
- **Some files have lived outside the folder.** Commenters on #20131 pointed to issues about `~/.claude.json` and config temp files in `~/`; both are now closed as completed. If two accounts seem to share something, check both folders before assuming.
- **Updates can change things.** cl_audit relies on how Claude Code saves its login and on Anthropic's usage figures, which aren't public interfaces. Its README lists the Claude Code version each release was checked with, and says that if something stops working after a Claude update, you should update cl_audit.
- **Deleting a folder deletes that account's history and settings.** In cl_audit, **Remove profile** keeps the folder unless you choose **Delete its folders too**, which signs the folder out first (its Keychain login goes) and never touches `~/.claude`.

So for two accounts: two folders, two aliases, and, if you want both sets of limits in one place, a [Claude usage tracker](/).
