---
title: "Claude Code login expired: why it happens and how to fix it"
description: "Claude Code login expired or “Please run /login”? What each message means, how to sign in again, and what to check when the login keeps expiring."
h1: "Claude Code login expired? Why it happens and how to fix it"
mainKeyword: "claude code login expired"
kind: how-to
published: 2026-12-03
updated: 2026-12-03
draft: false
author: n-uf
takeaways:
  - "“Login expired · Please run /login” means Claude Code's saved sign-in could no longer be refreshed, so Claude Code cleared it. Run /login to sign in again."
  - "A claude.ai login has an end date, and using Claude Code doesn't extend it. On v2.1.318 or later, claude auth status --text shows when yours ends."
  - "If it keeps expiring, check the system clock, update Claude Code, and on a Mac check that the login Keychain is unlocked and in sync."
  - "A credential in your environment, such as ANTHROPIC_API_KEY or CLAUDE_CODE_OAUTH_TOKEN, outranks /login. A token from claude setup-token lasts a year and needs replacing by hand."
  - "/status and claude auth status show which account and sign-in Claude Code is using, and each CLAUDE_CONFIG_DIR folder has a sign-in of its own."
faq:
  - q: "Why does Claude Code say my login expired?"
    a: "Anthropic's error reference gives the reason: the OAuth service rejected the stored refresh token, so Claude Code cleared the saved credentials. A claude.ai login has an end date, and using Claude Code doesn't extend it. Run /login inside Claude Code to sign in again."
  - q: "How do I fix “Please run /login” in Claude Code?"
    a: "Run /login at the Claude Code prompt, or claude auth login from your shell, and finish the sign-in in the browser. If it still fails, run /logout, close Claude Code, start claude again and sign in. In non-interactive mode, sign in with claude first, then rerun your command."
  - q: "How do I check when my Claude Code login expires?"
    a: "Run claude auth status --text in your shell. On v2.1.318 or later, Anthropic says it prints a line such as “Sign-in ends: between 2026-11-20 and 2026-11-23”, and that you should sign in again before the earlier date. Claude Code also warns at startup, for example “Your login expires in 3 days · run /login to renew”."
  - q: "Why does Claude Code keep asking me to log in?"
    a: "Anthropic's troubleshooting page points to the system clock, because token validation depends on correct timestamps. Older versions before v2.1.211 could also revoke the login after the Mac woke from sleep. On macOS, a locked Keychain or one out of sync with your account password can stop the login from being saved."
  - q: "How do I see which account Claude Code is logged in to?"
    a: "Run /status inside Claude Code: it shows the account and a Login row. From the shell, claude auth status prints the status as JSON, with the sign-in method and, from v2.1.318, when the stored login is expected to end. Add --text for a readable version."
sources:
  - title: "Error reference, Authentication (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/errors"
    checked: 2026-12-03
    supports: "Messages “Not logged in · Please run /login”, “Login expired · Please run /login”, “Login reached its time limit · Please run /login” (v2.1.318 or later), “OAuth token revoked · Please run /login”, “Please run /login · API Error: 401 Invalid authentication credentials”, “Failed to authenticate: OAuth session expired and could not be refreshed”; their causes and fixes."
    quote: "the OAuth service rejected the stored refresh token, so Claude Code cleared the saved credentials."
  - title: "Authentication (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/authentication"
    checked: 2026-12-03
    supports: "Expired sign-in prompt; claude auth status --text shows when the login ends; using Claude Code doesn't extend the login; startup warning “Your login expires in 3 days · run /login to renew”; /status Login row “Expired — log in again”; credential precedence; claude setup-token makes a one-year token for CLAUDE_CODE_OAUTH_TOKEN; credential storage (macOS Keychain, ~/.claude/.credentials.json); each CLAUDE_CONFIG_DIR has its own login; Claude Desktop and cloud sessions use OAuth and don't read these variables."
    quote: "Using Claude Code doesn't extend the login."
  - title: "Troubleshoot installation and login (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/troubleshoot-install"
    checked: 2026-12-03
    supports: "System clock and token validation; before v2.1.211 waking from sleep could revoke the saved login; parallel sessions share a saved login; Reset your login with /logout, close, restart and sign in; logging out removes stored credentials, MCP server logins and plugin secrets; the macOS Keychain fallback and security unlock-keychain; /status confirms the authentication method."
    quote: "token validation depends on correct timestamps."
  - title: "CLI reference, claude auth (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-12-03
    supports: "claude auth login, claude auth logout, claude auth status (JSON, --text, exit code 0 if logged in and 1 if not, authMethod, configDirectory, loginExpiresAt from v2.1.318); claude setup-token."
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-03
    supports: "/login signs in to your Anthropic account, /logout signs out, /status shows version, model, account and connectivity."
  - title: "Manage API key environment variables in Claude Code (Claude Help Center)"
    url: "https://support.claude.com/en/articles/12304248-manage-api-key-environment-variables-in-claude-code"
    checked: 2026-12-03
    supports: "Claude Code prioritizes environment variable API keys over authenticated subscriptions; run /status to verify the authentication method; unset ANTHROPIC_API_KEY."
  - title: "cl_audit README at v26.12.0 (Renew sign-in)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/README.md"
    checked: 2026-12-03
    supports: "Renew sign-in, opt-in: when the saved access key has run out, cl_audit runs Claude Code once with a tiny prompt so Claude Code fetches a fresh one itself."
  - title: "cl_audit CHANGELOG, 26.11.16 and 26.11.33"
    url: "https://github.com/n-uf/cl_audit/blob/v26.12.0/CHANGELOG.md"
    checked: 2026-12-03
    supports: "26.11.16: with the sign-in expired, the screens show no bars and say so, instead of old numbers; 26.11.33: a card with no numbers says why in one heading and one sentence with one key; “Log in” is now “Sign in” across cl_audit, while Claude Code's own claude auth login and /login keep their names."
  - title: "cl_audit CHANGELOG, Unreleased: The menu bar says when a profile is signed out; An alert when Terminal's sign-in is lost (n-uf; pin to the release tag when it ships)"
    url: "https://github.com/n-uf/cl_audit/blob/main/CHANGELOG.md"
    checked: 2026-12-14
    supports: "A signed-out profile's menu bar icon reads its label and sign in in amber and its menu says why; a profile whose Terminal sign-in was working tells you once when it is lost (Claude Work's Terminal sign-in is gone, or expired); the everyday lapse of an unused profile's sign-in sends nothing; the alert comes under the profile's own alerts switch."
related:
  - /blog/claude-code-switch-account/
  - /blog/claude-code-multiple-accounts/
  - /use-cases/switch-claude-accounts/
---

A Claude Code login expired message means Claude Code can no longer use the sign-in it saved, and it wants you to sign in again. Most of the time, `/login` fixes it in a minute. When it keeps coming back, the cause can be something around the sign-in: the clock, the Keychain, or another credential that outranks it. This page goes through the messages, the fix, and the checks, from Anthropic's Claude Code docs read on 3 December 2026.

## What the messages mean

Anthropic's error reference lists several messages around an expired or missing sign-in. They look alike, but the cause differs:

| Message | What it means |
|---|---|
| Login expired · Please run /login | The OAuth service rejected the stored refresh token, so Claude Code cleared the saved credentials |
| Login reached its time limit · Please run /login | The login reached its end date (see below). From v2.1.318, this wording replaces “Login expired” in that case |
| Not logged in · Please run /login | No valid credential is available for this session |
| OAuth token revoked · Please run /login | The saved login is no longer valid: you signed out everywhere, or an admin removed access |
| Please run /login · API Error: 401 OAuth access token has expired | The automatic refresh failed mid-session |
| Please run /login · API Error: 401 Invalid authentication credentials | The account or organization behind the credential was rejected. Anthropic says an expired token isn't the cause |
| Failed to authenticate: OAuth session expired and could not be refreshed | The login-expired error in non-interactive mode (`claude -p`) and the Agent SDK |

## Why a Claude Code login expires

A claude.ai login has an end date. Anthropic's authentication page is plain about it: using Claude Code doesn't extend the login. To see when yours ends, run this in your shell:

```
claude auth status --text
```

On Claude Code v2.1.318 or later, it prints a line such as “Sign-in ends: between 2026-11-20 and 2026-11-23”, and Anthropic says to sign in again before the earlier date. If the line says “any day now” or “may have ended”, sign in now; for other kinds of credential, or when no date is known, there's no such line. Claude Code also warns at startup when the end is close, with “Your login expires in 3 days · run /login to renew”, and `/status` shows a Login row reading “Expired — log in again” once it has run out.

A login can also stop early. A revoked token means you signed out everywhere or an admin removed access. And on versions before v2.1.211, waking the machine from sleep could make two sessions renew with the same token, which revoked the saved login and asked every open session to log in again at once.

## Claude Code login expired? Sign in again

1. At the Claude Code prompt, run `/login`. From the shell, `claude auth login` does the same.
2. Finish the sign-in in the browser. If the browser doesn't open, press `c` to copy the login URL.
3. When the terminal shows “Login successful”, press Enter.

If that doesn't take, reset the sign-in: run `/logout`, close Claude Code, start `claude` again and sign in. Anthropic warns that logging out removes all stored credentials, including saved MCP server logins and plugin secrets, so expect to re-authorize those afterwards.

In non-interactive mode there's no prompt to sign in at. Anthropic's fix: run `claude` in the same environment, complete `/login`, then run your command again.

## Why does Claude Code keep logging out? What to check

If Claude Code keeps logging out, or keeps asking you to log in again, start with the end date above, then work down this list.

**The system clock.** Anthropic's troubleshooting page says that if this happens often, check that your system clock is accurate, as token validation depends on correct timestamps.

**Your Claude Code version.** The sleep problem above is fixed from v2.1.211. If you're on something older, update Claude Code.

**The macOS Keychain.** On a Mac, Claude Code saves the login to the login Keychain. When the Keychain refuses the write, for example when it's locked in an SSH session or its password is out of sync with your account password, Claude Code falls back to a plaintext `~/.claude/.credentials.json` file. The troubleshooting page's steps: run `claude doctor` and look for a warning that starts “macOS Keychain is not writable”; unlock it with `security unlock-keychain ~/Library/Keychains/login.keychain-db` and run `claude doctor` again; if needed, resync the Keychain's password in Keychain Access; then run `/logout` and `/login` to move the login back into the Keychain.

**A credential that outranks your sign-in.** Anthropic ranks credentials, and a `/login` sign-in comes last. Above it, among others: cloud provider settings, `ANTHROPIC_AUTH_TOKEN`, an approved `ANTHROPIC_API_KEY`, an `apiKeyHelper` script, and `CLAUDE_CODE_OAUTH_TOKEN`. Anthropic notes that an `ANTHROPIC_API_KEY` from a disabled or expired organization can cause authentication failures even with an active subscription. Run `unset ANTHROPIC_API_KEY` to fall back to your subscription, and check `/status`.

**A token from `claude setup-token`.** It makes a one-year OAuth token for `CLAUDE_CODE_OAUTH_TOKEN`, for CI and scripts, and doesn't save it anywhere. When it runs out, Anthropic says to generate a fresh token and restart with it, or unset the variable and run `/login`.

## Which account am I logged in to?

Two commands answer it:

- **`/status`** inside Claude Code shows the account and the Login row. When a login and an API key are both set, it marks the one that isn't in use.
- **`claude auth status`** in the shell prints the status as JSON, with the sign-in method, the configuration folder and, from v2.1.318, `loginExpiresAt`, the stored login's latest expected end. It exits with 0 if you're logged in and 1 if not, which a script can check.

If the account is the wrong one, [switching the account in Claude Code](/blog/claude-code-switch-account/) covers `/logout`, `/login` and what to check when the old account keeps showing up.

## Several folders, several logins

Each Claude Code folder set with `CLAUDE_CONFIG_DIR` has its own settings, session history and claude.ai login, so each one can expire on its own day. Parallel sessions on one machine share a saved login, and Anthropic says they take turns renewing it. The Claude desktop app and cloud sessions use OAuth: they don't call `apiKeyHelper` or read `ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN`. [Claude Code multiple accounts](/blog/claude-code-multiple-accounts/) shows how the folders are set up.

With a few of those folders, an expired login on one of them is easy to miss until a session refuses to start. cl_audit, our free Mac app, keeps each folder as a profile. When a profile's sign-in has expired, its card says so in red instead of showing old numbers, and its **Sign in** key opens Claude Code's own sign-in for that folder in Terminal. [What the card says when it shows no numbers](/use-cases/switch-claude-accounts/#what-the-card-says-when-it-shows-no-numbers) lists each case. Its opt-in **Renew sign-in by itself** only has Claude Code refresh its short-lived key; cl_audit can't extend a login's end date, and it can't fix a sign-in Anthropic refuses. It's an independent tool, not affiliated with Anthropic.

The menu bar can show a lost sign-in before a session refuses to start. A signed-out profile's icon reads its label and "sign in" in amber ("WORK sign in") instead of two empty bars, and its menu and the icon's tooltip say why: "Terminal is signed out", "Terminal's sign-in has expired", "Terminal is signed in to another account", "Can't read Terminal's sign-in yet" or "Can't read Terminal's sign-in". [The menu bar page](/use-cases/claude-usage-menu-bar-mac/) shows the icon. A profile whose Terminal sign-in was working also tells you once when it is lost, with an alert that reads "Claude Work's Terminal sign-in is gone" (a second read a minute later still finds none) or "Claude Work's Terminal sign-in expired" (it won't come back on its own). The everyday lapse of an unused profile's sign-in, which Claude Code renews the next time it runs, sends nothing. The alert comes under the profile's own alerts switch.
