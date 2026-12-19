---
title: "Back up Claude Code sessions before the clean-up"
description: "How to back up Claude Code sessions on a Mac: what cleanupPeriodDays deletes and when, where transcripts live, and how to copy and restore them."
h1: "How to back up Claude Code sessions on a Mac and keep them past 30 days"
mainKeyword: "back up claude code sessions"
kind: how-to
published: 2026-11-27
updated: 2026-12-19
author: n-uf
draft: false
takeaways:
  - "Claude Code deletes session transcripts once they are older than cleanupPeriodDays: the default is 30 days, the minimum is 1, and 0 is rejected. The sweep runs in the background after a session starts and shows no message. From v2.1.248, sessions from Claude Desktop or Cowork are kept at any age unless a setting says otherwise."
  - "Transcripts are plain files at ~/.claude/projects/<project>/<session-id>.jsonl (under your CLAUDE_CONFIG_DIR folder if you set one), so a copy of that folder is a working backup."
  - "Raising cleanupPeriodDays keeps sessions longer, but it can't bring back a session the sweep has already deleted."
  - "A copy of the transcripts doesn't include the Claude app's Code-tab list, its groups and pins, or any sign-in."
  - "cl_audit 26.11.1 backs up a profile's sessions before every switch that moves them and with Back up now in its Sessions card, which also has Keep for. Restore, export, import and switching are experimental and can lose data; Restore shows a preview first and is built not to overwrite anything."
faq:
  - q: "Where does Claude Code store sessions?"
    a: "As JSONL files at ~/.claude/projects/<project>/<session-id>.jsonl, where <project> is the working directory's path with every non-alphanumeric character replaced by a dash. If you set CLAUDE_CONFIG_DIR, everything lives under that folder instead. Anthropic's docs say the entry format is internal and changes between versions."
  - q: "Does the Claude Code clean-up delete my prompt history and memory?"
    a: "No, with one exception. Anthropic's .claude directory page says the clean-up leaves auto memory (projects/<project>/memory/), settings.json and history.jsonl, the log of prompts you typed, alone. Under the HIPAA configuration, each sweep also removes history.jsonl entries older than cleanupPeriodDays. It does delete transcripts with their subagent files, file-history snapshots, plans and task lists."
  - q: "Can I stop Claude Code deleting old sessions?"
    a: "Not with an off switch: Anthropic's page says setting cleanupPeriodDays to 0 fails validation and suggests a large value such as 3650 for long retention. An organisation's managed settings can set the value too, and then yours doesn't apply. Run /status to see which settings sources are active."
  - q: "Does copying ~/.claude/projects bring back my Code tab list?"
    a: "No. Copying ~/.claude/projects saves the transcripts only, not the list you see in the Code tab. cl_audit's README describes the Code tab's list, with its scheduled tasks, and the sidebar records as separate records in the Claude app's own folder, which is why cl_audit's backups take those too."
  - q: "How do I search Claude Code session history?"
    a: "Open the picker with /resume and type to filter the list of sessions. To search the text of conversations, run grep -l -F with a phrase over ~/.claude/projects/*/*.jsonl, then claude --resume with the session ID, which is the file name without .jsonl. Search a word, not a whole sentence, because quotes inside the JSON are escaped."
sources:
  - title: "Commands, /resume and /export (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-19
    supports: "/resume switches to a different session from inside a running one or opens the session picker; /export writes the current conversation as plain text."
    quote: "Resume a conversation by ID or name, or open the session picker."
  - title: "Interactive mode, Reverse search with Ctrl+R (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-30
  - title: "Fullscreen rendering, Search and review the conversation (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/fullscreen"
    checked: 2026-11-30
  - title: "Use Claude Code on the desktop, Organize and find sessions (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-11-30
  - title: "Use Claude Code in VS Code, Resume past conversations (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-11-30
  - title: "Claude Code docs: All settings (cleanupPeriodDays)"
    url: "https://code.claude.com/docs/en/settings-reference#cleanupperioddays"
    checked: 2026-11-07
    supports: "cleanupPeriodDays: what it sets, whole number, minimum 1, default 30, 0 fails validation, 3650 as an example of long retention, background sweep after a session starts, no message, deleted sessions leave the /resume picker; desktopSessionCleanupPeriodDays gives Claude Desktop and Cowork transcripts a limit, deleting each once older than both keys (v2.1.248 or later)."
    quote: "Claude Code runs the deletion as a background sweep after a session starts"
  - title: "Claude Code docs: Explore the .claude directory (cleaned up automatically)"
    url: "https://code.claude.com/docs/en/claude-directory#cleaned-up-automatically"
    checked: 2026-11-09
    supports: "The paths under ~/.claude the sweep deletes (projects/ transcripts, subagents, tool-results, file-history, plans, tasks and others); that sessions/ and auto memory are not swept; the exemption for Claude Desktop and Cowork transcripts (v2.1.248 or later), and the two cases where Claude Code deletes them after cleanupPeriodDays instead: managed settings set cleanupPeriodDays, or the HIPAA configuration applies to your sessions; the cases where the sweep is skipped or paused."
    quote: "The default is 30 days and the minimum is 1"
  - title: "Claude Code docs: Explore the .claude directory (kept until you delete them)"
    url: "https://code.claude.com/docs/en/claude-directory#kept-until-you-delete-them"
    checked: 2026-11-09
    supports: "history.jsonl (prompts you typed) is not removed by the sweep, except that each sweep removes its entries older than cleanupPeriodDays when the HIPAA configuration applies to your sessions; .credentials.json holds login credentials."
    quote: "Prompts you've typed, with timestamp and project path."
  - title: "Claude Code docs: Explore the .claude directory (plaintext storage)"
    url: "https://code.claude.com/docs/en/claude-directory#plaintext-storage"
    checked: 2026-11-07
    supports: "Transcripts and history are plaintext and can hold what tools read or print; lowering cleanupPeriodDays shortens how long they stay."
    quote: "Transcripts and history are not encrypted at rest."
  - title: "Claude Code docs: Manage sessions"
    url: "https://code.claude.com/docs/en/sessions"
    checked: 2026-11-07
    supports: "Where transcripts are stored and how the <project> folder name is built; claude --continue, claude --resume, --resume with a name, an ID or a .jsonl path, /resume; resuming by ID from any directory; a hand-copied duplicate makes the cross-project ID search report not-found."
    quote: "a hand-copied duplicate makes Claude Code report not-found rather than resume an arbitrary copy"
  - title: "Claude Code docs: CLI reference"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-07
    supports: "The --continue and --resume flags and what each loads."
    quote: "Resume a specific session by ID or name"
  - title: "Claude Code docs: Settings files and precedence"
    url: "https://code.claude.com/docs/en/settings"
    checked: 2026-11-07
    supports: "~/.claude/settings.json is the user settings file; settings files are strict JSON; CLAUDE_CONFIG_DIR moves settings and session history; /status shows the settings sources, including a managed one; managed settings sit above user settings; ~/.claude.json holds account details."
    quote: "Claude Code then stores your settings, session history, and plugins there instead."
  - title: "Claude Code docs: Data usage (data retention)"
    url: "https://code.claude.com/docs/en/data-usage#data-retention"
    checked: 2026-11-07
    supports: "Local transcripts are kept in plaintext for 30 days by default and cleanupPeriodDays adjusts it; Claude Desktop and Cowork transcripts are exempt by default."
    quote: "store session transcripts locally in plaintext under `~/.claude/projects/` for 30 days by default"
  - title: "Claude Code docs: Set up Claude Code (local mode) for a HIPAA-ready organization"
    url: "https://code.claude.com/docs/en/hipaa-setup"
    checked: 2026-11-09
    supports: "The HIPAA configuration is an organization setting on Claude Enterprise plans; it takes effect only in sessions signed in with a Claude Enterprise account and connected directly to the Claude API."
    quote: "The HIPAA configuration is an organization setting on Claude Enterprise plans"
  - title: "Claude Code docs: Advanced setup (uninstall, remove configuration files)"
    url: "https://code.claude.com/docs/en/setup#remove-configuration-files"
    checked: 2026-11-09
    supports: "Uninstalling the program (native, Homebrew, WinGet, apt, dnf, apk, npm) and removing configuration files (~/.claude, ~/.claude.json, and in a project .claude and .mcp.json) are separate sections; the second warns that it deletes settings, allowed tools, MCP server configurations and session history."
    quote: "will delete all your settings, allowed tools, MCP server configurations, and session history"
  - title: "Claude Code docs: Explore the .claude directory (personal configuration)"
    url: "https://code.claude.com/docs/en/claude-directory"
    checked: 2026-11-09
    supports: "Files in ~/.claude are personal configuration that applies across all projects: CLAUDE.md, settings.json, skills/, agents/, commands/, output-styles/ and keybindings.json; settings.json env sets environment variables; installed plugins sit in ~/.claude/plugins, managed by claude plugin commands; ~/.claude.json holds app state, account details and personal MCP servers; .credentials.json holds login credentials."
    quote: "files in `~/.claude` are personal configuration that applies across all your projects"
  - title: "Claude Code docs: MCP (installation scopes)"
    url: "https://code.claude.com/docs/en/mcp#mcp-installation-scopes"
    checked: 2026-11-09
    supports: "Local-scope servers are stored in ~/.claude.json under the project's path; user-scope servers are stored in ~/.claude.json; project-scope servers are in .mcp.json at the project root, which belongs in version control; claude mcp list lists the servers with a health status; claude mcp add adds one."
    quote: "User-scoped servers are stored in `~/.claude.json`"
  - title: "Claude-Session-Backup README (DazzleML)"
    url: "https://github.com/DazzleML/Claude-Session-Backup"
    checked: 2026-11-07
    supports: "One line on what the tool says it is: a git-backed session backup that can restore deleted sessions from git history; its platform badge lists macOS."
    quote: "Git-backed Claude Code session backup"
  - title: "claude-code-session-restorer README (sahol3)"
    url: "https://github.com/sahol3/claude-code-session-restorer"
    checked: 2026-11-07
    supports: "One line: a Windows PowerShell tool with a backup and restore script, and a script that rebuilds the Code tab's per-account session list."
    quote: "A safe, reversible Windows PowerShell tool"
  - title: "cl_audit README at tag v26.11.88 (Sessions card, Backups, Export and Import)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    supports: "The Sessions card (Kept here, Keep for and how it writes cleanupPeriodDays, Back up now, backups list, Export… and Import… with Undo last import), General > Backups, what a backup holds and never holds, APFS clones, the Restore preview, merge-only rules, the receipt, Undo this restore. Export…: a profile's sessions as one file, for another Mac or for keeping, saved where the Save panel says; None: a zip, or an AES-256 encrypted disk image with a password; sessions that hold keys are left out unless you choose Keep them: needs a password. Import…: a preview first, nothing is ever overwritten; Undo last import takes back what it added."
    quote: "Keep for: how long Claude Code keeps the transcripts of sessions you ran in the terminal"
  - title: "cl_audit README at tag v26.11.88 (Kept here, Keep for, Would be deleted)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    supports: "Kept here ends with when Claude Code deletes the profile's sessions; Kept here and the note under Keep for say which case applies (managed settings included); cl_audit reads managed settings and never writes them; a Claude window session you deleted or archived there is cleaned up like the others (an archived one after a grace period); Restore's Would be deleted row counts only the transcripts Claude Code's own clean-up would delete again, and Keep for 90 days is shown only when it would save some of them."
    quote: "only the restored transcripts Claude Code's own clean-up would delete again"
  - title: "cl_audit CHANGELOG, 26.11.1"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "Backups before a switch that moves sessions, Back up now, Keep for, Restore and Undo this restore; Export and Import exist in Sessions."
    quote: "Backups of a profile's sessions."
  - title: "cl_audit CHANGELOG, 26.11.8"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.8 (9 November 2026): Export, Import, Backup and Restore carry Claude Code's setup (CLAUDE.md and the files it includes, skills, agents, commands, output styles, keybindings, settings.json with the scripts its hooks run, the list of installed plugins); Import and Restore leave it out until you pick Add them and add only what is missing, replacing nothing; Undo takes it back; a backup made by this one isn't listed by an older cl_audit."
    quote: "Claude Code's setup travels: Export, Import, Backup and Restore carry it."
  - title: "cl_audit CHANGELOG, 26.11.9"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.9 (9 November 2026): backups keep each scheduled task's prompt; backups no longer keep settings.json's env values or the window's MCP settings, which travel only in the encrypted export, and a backup's settings.json keeps the names under env with blank values; a backup that holds a scheduled task's prompt can't be opened by 26.11.8 or older."
    quote: "The Claude window's MCP settings and scheduled tasks travel too."
  - title: "cl_audit README at tag v26.11.88 (Moving to another Mac)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    supports: "Moving to another Mac: a Move to another Mac key on the Export page sets All profiles, the encrypted disk image, Claude Code's setup, the window's MCP settings and scheduled tasks, and cl_audit's own profiles and settings; sign-ins don't travel; what never moves is sign-ins, the Keychain and settings.local.json; export the profiles as they are now, not from a backup, since backups keep neither the MCP settings nor settings.json's env values."
    quote: "Sign-ins don't travel. On the new Mac you sign in again to each account"
  - title: "cl_audit CHANGELOG, 26.11.10"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.10 (9 November 2026): the Move to another Mac key; a move is only ever the password-protected disk image, never a zip; cl_audit's own profiles and settings travel in the image only; sign-ins don't travel."
    quote: "a move is only ever the password-protected disk image, never a zip"
  - title: "cl_audit CHANGELOG, 26.11.11"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.11: before a backup writes Claude Code's setup, cl_audit runs the Export page's key check over settings.json, the scripts its hooks run (with the skills holding them) and the plugin marketplaces file; a hook or permission rule holding a key is left out whole, another value that looks like a key is blanked and its name kept, and a script, a skill whose script holds a key or a marketplaces file holding one is left out; Restore, and Export from a backup, say which; it finds only the Export page's key shapes (GitHub, AWS, sk-, JWTs and the like) and doesn't check CLAUDE.md or skills no hook runs."
    quote: "Backups leave out the keys they find in your Claude Code settings and scripts."
  - title: "cl_audit 26.11.18 release notes"
    url: "https://github.com/n-uf/cl_audit/releases/tag/v26.11.18"
    checked: 2026-11-11
    supports: "Release 26.11.18 was checked with Claude Code 2.1.318 and the Claude app 5.1231.2; a switch makes a backup before the Claude window's sessions move, and Undo the move puts them back until Claude Code is on the new account; switches' backups stay listed and restorable."
    quote: "Checked with Claude Code 2.1.318 and the Claude app 5.1231.2."
  - title: "cl_audit README at tag v26.11.88 (Backups of a profile's sessions; General settings, Backups)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    supports: "General settings ▸ Backups: Keep the last (3) and And any under (30 days) say what stays, the last N of each profile plus any made under D days ago. A backup is made by Back up now and by every switch that moves the window's sessions, before anything moves; those stay listed and restorable; Restore… puts back what is missing, merged, and never overwrites anything; if the backup can't be made, a switch stops with nothing moved."
    quote: "by every switch that moves the window's sessions, before anything moves"
  - title: "cl_audit CHANGELOG, 26.11.12"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.12: a move brings a checklist of your code (the Export page's Code row, read with read-only git, travelling in the encrypted disk image only), and Import lists each session whose folder isn't on this Mac (Folder not here) with Pick its folder on this Mac…, which points the session at the picked folder."
    quote: "A move brings a checklist of your code."
  - title: "cl_audit CHANGELOG, 26.11.13"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.13: a move brings each session's side files (task list, plan, typed prompts, the project folder's trust and allowed tools) in the encrypted disk image only; Rewind's copies of the files the sessions edited are their own Export row, left out unless included."
    quote: "A move brings each session's side files."
  - title: "cl_audit CHANGELOG, 26.11.18"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.18: a switch closes the profile's Claude window, makes a backup and moves its Code-tab sessions and scheduled tasks to the account switched to; no Move them? question."
    quote: "The switch moves the Claude window's sessions inside the one folder"
  - title: "cl_audit CHANGELOG, 26.11.22"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.22: account switching, import, export and Move to another Mac carry an Experimental warning (they can lose data, so use them for testing only); before account switching, import, restore, export or making the default profile runs, cl_audit asks you to confirm the risk of data loss."
    quote: "they can lose data, so use them for testing only"
  - title: "cl_audit CHANGELOG, 26.11.23"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/CHANGELOG.md"
    checked: 2026-11-23
    supports: "26.11.23: restore, import, the default profile and Undo no longer promise that nothing is ever overwritten or that Undo takes back exactly everything; the app's strings now say built not to overwrite and Undo is meant to take back what it added, and may not bring everything back."
    quote: "no longer promise that nothing is ever overwritten"
  - title: "cl_audit README at tag v26.11.88 (Backups of a profile's sessions)"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.88/README.md"
    checked: 2026-11-23
    supports: "26.11.24: Restore… on a backup puts back what is missing, merged, and is built not to overwrite anything; its preview reads \"Preview · nothing written yet · built not to overwrite\"; Undo this restore is meant to take back what it put back and may not bring everything back."
    quote: "puts back what is missing, merged, and is built not to overwrite anything"
  - title: "cl_audit 26.11.59 release notes"
    url: "https://github.com/n-uf/cl_audit/releases/tag/v26.11.59"
    checked: 2026-11-20
    supports: "Release 26.11.59: importing an export or restoring a backup no longer refuses the whole file when a project's folder is named like a sign-in (a repo called oauth-proxy); among the sessions the rule is the files' rule, so a file named like a sign-in still refuses the whole file, and so does a folder named like one outside the sessions; Claude Code's setup keeps its own rule (only the excluded names)."
    quote: "a file named like a sign-in still refuses the whole file"
related:
  - /use-cases/claude-code-usage-history/
  - /blog/claude-sessions-lost-switching-accounts/
  - /use-cases/switch-claude-accounts/
  - /install/
---

To back up Claude Code sessions, copy the `projects` folder inside `~/.claude` elsewhere before Claude Code deletes old transcripts. It deletes those older than `cleanupPeriodDays`, 30 days unless you change it, and doesn't tell you. Sessions from the Claude app are the exception: Claude Code 2.1.248 and later keep those. You can raise the number to keep sessions longer, and a plain copy of the folder is a real backup. What the copy leaves out is the Claude app's Code-tab list and sidebar.

If you only want to reopen an old conversation, you don't need a backup: skip to [resume, not restore](#do-you-mean-resume-not-restore).

cl_audit, our [Claude usage tracker for Mac](/), is independent and not affiliated with Anthropic. Since release 26.11.1 its Sessions card does this job with a button, Code-tab part included. Doing it by hand comes first, because you may not need more.

## What Claude Code deletes, and when

Anthropic's settings reference, read on 7 November 2026, says `cleanupPeriodDays` sets how many days Claude Code keeps session transcripts and other application data before deleting them: a whole number, 30 by default, minimum 1. Setting it to `0` fails validation, and the page suggests a large value such as `3650` for long retention.

The deletion is a background sweep after a session starts, with no message. A session you haven't used for longer than the period just stops appearing in the `/resume` picker.

The sweep takes more than transcripts. Anthropic's ".claude directory" page lists:

- the transcripts in `projects/`, with their subagent transcripts and spilled tool results;
- `file-history/`, the pre-edit snapshots that checkpoint restore uses;
- plan files, task lists, debug logs, the paste cache and a few smaller folders;
- the copies of `~/.claude.json` in `backups/`.

The exceptions:

- **Sessions from the Claude app.** The same page says Claude Code keeps the transcript of a session you started or most recently continued in Claude Desktop (the Claude app) or Cowork at any age, from Claude Code v2.1.248. A separate key, `desktopSessionCleanupPeriodDays`, gives them a limit; each goes once it's older than both keys. A session that only ever ran in Terminal is swept on the normal schedule.
- **Deleted or archived in the Claude app.** cl_audit's README adds that a Claude app session you deleted or archived there goes on the normal schedule, an archived one after a grace period.
- **Managed settings.** If your organisation sets `cleanupPeriodDays`, that value applies, to Claude app sessions too. `/status` lists your active settings sources.
- **The HIPAA configuration.** Where it applies to your sessions (it's an organisation setting on Claude Enterprise plans), `cleanupPeriodDays` applies to Claude app sessions too, and each sweep also removes `history.jsonl` entries older than that.
- **Skipped or paused sweeps.** It doesn't run in `claude -p --bare`, and it pauses if Claude Code can't safely work out the retention period, for example when a settings file can't be parsed.

## Where Claude Code sessions are stored

Anthropic's sessions page puts the transcripts at `~/.claude/projects/<project>/<session-id>.jsonl`. The `<project>` part is the working directory's path with every character that isn't a letter or digit replaced by `-`. Anthropic warns that the entry format inside is internal and changes between versions, so copy the files; don't build on their contents.

If you set `CLAUDE_CONFIG_DIR` ([one folder per account](/blog/claude-code-multiple-accounts/#one-folder-per-account-with-claude_config_dir) is how people run two), all of this lives under that folder instead, for example `~/.claude-work` (each cl_audit profile after the first has one). What follows applies to whichever folder you use.

| Under `~/.claude/` | What it holds | Swept after `cleanupPeriodDays`? |
|---|---|---|
| `projects/<project>/<session-id>.jsonl` | The conversation transcript | Yes |
| `projects/<project>/<session-id>/` | Subagent transcripts, large tool results | Yes, with the transcript |
| `projects/<project>/memory/` | Auto memory | No |
| `file-history/` | Snapshots for checkpoint restore | Yes |
| `history.jsonl` | Prompts you typed | No, except under the HIPAA configuration |
| `settings.json` | Your settings, including `cleanupPeriodDays` | No |

`~/.claude.json` is a separate file with your account details, MCP servers and per-project state, not sessions.

These files are plaintext. Anthropic's page says a `.env` file a tool read, or a credential a command printed, ends up in the transcript. A backup is as sensitive as the sessions.

## Keep sessions longer with cleanupPeriodDays

Add the key to `~/.claude/settings.json`, or to the `settings.json` in your `CLAUDE_CONFIG_DIR` folder:

```json
{
  "cleanupPeriodDays": 365
}
```

Settings files are strict JSON, so a comment or a trailing comma is an error. After you save, `/status` shows which settings files Claude Code loaded.

Two cautions. A longer period only helps sessions that haven't been swept yet; raising the number doesn't bring a deleted one back. And plaintext transcripts then stay on disk longer, the opposite of Anthropic's advice for reducing exposure.

## Back up Claude Code sessions by hand

A longer period leaves the sessions in one place; a copy puts them in two. Copy them before they age out, and again from time to time. Moving them to another Mac is a different job, covered in [moving Claude Code to a new computer](/blog/move-claude-code-to-new-computer/).

**Finder.** Choose Go ▸ Go to Folder (⇧⌘G) and type `~/.claude`. Select `projects`, choose Edit ▸ Copy (⌘C), then paste (⌘V) in your backup folder. Don't drag it to a folder on the same disk: that moves it out of Claude Code's reach. A synced folder works, but then the plaintext transcripts sit with that service too.

**A plain copy in Terminal.** `rsync` without `--delete` is a good fit, because a later run adds new sessions and never removes a copy of one that Claude Code has since deleted:

```bash
mkdir -p ~/Backups/claude-sessions
rsync -a ~/.claude/projects/ ~/Backups/claude-sessions/projects/
```

It only ever writes to the backup. Never run it the other way round: copying the backup back over `~/.claude/projects` would replace transcripts that have grown since with their older copies.

**Time Machine.** It backs up hidden folders too, so if you use it, `~/.claude` is probably covered already. To get a session back, copy its files out to another folder, then put them back by the steps below.

Copy `projects/`, and `file-history/` if you rewind a lot. Leave the rest of `~/.claude` alone: Anthropic's page lists `.credentials.json` there as login credentials, and you don't want a sign-in in a backup folder.

To put a session back by hand:

1. Raise `cleanupPeriodDays` first. Anthropic's page doesn't say which timestamp "older than" reads, so a restored old file may go in the next sweep.
2. Quit any Claude Code session in that project.
3. Copy its `.jsonl` file (and its same-named folder, if it has one) into the `projects/<project>/` folder it came from. If a file with that name is already there, leave it: that session wasn't deleted.
4. Keep one copy inside the Claude Code folder only. Anthropic's sessions page says a hand-copied duplicate in another project folder makes a resume by ID from elsewhere report not-found rather than pick one.

## What a copy of the transcripts doesn't cover

- **The Claude app's Code tab.** Per cl_audit's README, the app keeps the tab's list (with its scheduled tasks) and its sidebar records in its own folder, one folder per account and organisation. A restored transcript can be resumed with `claude --resume`; whether the tab lists it depends on those records.
- **Groups and pins.** cl_audit's README says claude.ai keeps the sidebar's groups, order and pins for each account, so copying files doesn't bring them back.
- **Chats and Projects on claude.ai,** and cloud sessions. They aren't files on your Mac.
- **A sign-in.** It belongs in neither a copy nor a backup.

![The Sessions card of a profile with its backups](/img/guides/sessions-card.webp "cl_audit's site demo: a profile's Sessions card, with Keep for and its backups. Sample data.")

## Before you reinstall Claude Code

Anthropic's uninstall steps remove the program. Removing the configuration files is a separate step, which the page warns will "delete all your settings, allowed tools, MCP server configurations, and session history". Before a fresh start without `~/.claude`, or on a new user account, copy what you'd miss:

- **Setup.** In `~/.claude`, which Anthropic's page calls personal configuration: `CLAUDE.md`, `settings.json`, the `skills/`, `agents/`, `commands/` and `output-styles/` folders, `keybindings.json`, and any script your hooks run. If a value under `env` in `settings.json` is a token, treat the copy like the sessions.
- **Plugins.** Note your plugins and marketplaces and install them again; `claude plugin` commands manage `~/.claude/plugins`.
- **MCP servers.** Local and user ones live in `~/.claude.json` with your account details, so don't copy it whole. Run `claude mcp list`, note each server, and add it again with `claude mcp add`. A project's `.mcp.json` sits in the project folder, not in `~/.claude`.
- **Sessions, not the sign-in.** Copy `projects/` [by hand, as above](#back-up-claude-code-sessions-by-hand). Leave out `.credentials.json` and the Keychain entry, and sign in again.

{{live:/blog/move-claude-code-to-new-computer/}}For a new Mac, see [how to move Claude Code to a new computer](/blog/move-claude-code-to-new-computer/).{{/live}}

## Do you mean resume, not restore?

"Restore a Claude Code session" often means "pick up where I left off". If the transcript is still on disk, that's resuming, per Anthropic's CLI reference and sessions page (read on 30 November 2026). If a session is missing, compare its age with `cleanupPeriodDays`; if it was swept, you need a copy.

### List and resume old Claude Code sessions

| Command | What it does |
|---|---|
| `claude --continue` | Reopens the most recent session in the current directory |
| `claude --resume` | Opens the session picker |
| `claude --resume <name>` | Resumes the named session directly |
| `claude --resume <session-id>` | Resumes the session with that ID, from any directory: Claude Code looks in the current project and its worktrees, then in every other project |
| `claude --resume <transcript-path>` | Resumes the session stored in that `.jsonl` file |
| `/resume` | Switches to a different session from inside a running one |

The picker shows sessions from the current worktree, plus any started elsewhere that added the current directory with `/add-dir`. Its keys: `Ctrl+A` lists sessions from every project on this machine (again to go back), `Ctrl+W` widens to all worktrees of the repository, `Ctrl+B` filters to the current git branch, `Space` previews a session, `Ctrl+R` renames it and `Enter` resumes it. Each row carries the first of these that exists: the name you set, the AI-generated title, a conversation summary, or one of your prompts, so naming pays off: `claude -n auth-refactor` names one at the start and `/rename auth-refactor` during the session. Sessions whose first prompt was a `/loop` command, and sessions made with `claude -p` or the Agent SDK, never appear in the picker, but their ID still opens them.

### Search Claude Code session history

Three ways, from quickest to most thorough. **The picker:** press `/`, or any printable character other than Space, `j` or `k`, and the list filters. Anthropic's page calls this filtering sessions and doesn't say it reads every message; paste a GitHub, GitLab or Bitbucket pull request URL and it finds the session that created it. **Inside one session:** in fullscreen rendering, press `Ctrl+O` for transcript mode, then `/` to search, with `n` and `N` to jump between matches; press `[` in transcript mode to write the whole conversation into your scrollback, where `Cmd+F` works. `Ctrl+R` searches the prompts you've typed, and in fullscreen `Ctrl+S` cycles its scope through this session, this project and all projects. **The files:** to find what Claude said, or a command that ran, list every transcript that contains a phrase, then resume it by ID (the file name without `.jsonl`):

```bash
grep -l -F "stripe webhook" ~/.claude/projects/*/*.jsonl
claude --resume <session-id>
```

Text sits inside JSON, so quotes and newlines are escaped: search a word or a short phrase without punctuation, not a whole sentence. The files also hold tool output and the system prompt Claude Code sent, so a common word matches a lot. Sort by date with `ls -t ~/.claude/projects/*/*.jsonl | head`.

The desktop app and the VS Code extension keep their own lists. In the desktop app you group, sort and find sessions from an icon in the sidebar's session list, with archived ones under **View all**, then the **Archived** tab; in VS Code, the **Session history** button at the top of the Claude Code panel searches by keyword or browses by time.

## Back up Claude Code sessions with cl_audit's Sessions card

Since 26.11.1 a cl_audit profile's settings have a **Sessions** card. The app is free and needs a Mac with Apple silicon and macOS 13 or later; the [install steps](/install/) are short.

{{experimental}}

**Keep for.** A pop-up with 30 days (Claude Code's default), 90 days or a year. It writes `cleanupPeriodDays` into that profile's Claude Code folder, in `settings.json`, changing only that number. If it can't safely edit the file, it refuses and says to set the key by hand. It matters most for Terminal sessions: Claude Code already keeps Claude app ones, bar the exceptions above. If your organisation's managed settings set the number, Keep for shows theirs and says that changing it here changes nothing; cl_audit never changes those settings. The "Kept here" line counts the profile's sessions, their size and since when, and ends by saying which ones Claude Code deletes and when.

**Back up now.** A backup is a copy of a profile's sessions on this Mac. It holds Claude Code's transcripts (on by default), the Claude window's Code-tab list with its scheduled tasks and their prompts, the sidebar records (since 26.11.9, never the app's MCP settings) and cl_audit's own records. Since 26.11.8 it also holds Claude Code's setup: `CLAUDE.md` and the files it includes, skills, agents, commands, output styles, keybindings, `settings.json` with the scripts its hooks run, and the plugin list. Since 26.11.9 a backup's `settings.json` keeps the names under `env` with blank values; the values, like the MCP settings, travel only in an encrypted export. Since 26.11.11 a backup also leaves out the keys it finds in `settings.json`, the scripts your hooks run and the plugin marketplaces file: a hook or permission rule found to hold a key stays out whole, another value that looks like a key is blanked with its name kept, and a script or skill holding one stays out. Restore says which. It knows common key shapes (GitHub, AWS, `sk-` keys, JWTs), not every token, and doesn't check `CLAUDE.md` or skills no hook runs. So before a reinstall a backup keeps your setup, but not those values or the parts that held a key. A backup made by 26.11.8 isn't listed by an older cl_audit, and 26.11.8 can't open one that holds a task's prompt. It never holds a sign-in. With the Claude window open, **Back up now** leaves out the Code-tab list and sidebar records and says to close the window first.

Backups are APFS clones, so they take seconds and share space with the originals. On the same disk that protects you from the sweep and from mistakes, not from a dead disk. **General ▸ Backups** sets where they go (**Change** picks a folder) and how many are kept (**Keep the last** and **And any under**): by default the last 3 of each profile, and any under 30 days. On another volume it's a full copy, and the list says so.

**A backup before every switch that moves sessions.** When you switch a profile to another of your own accounts, the Claude window's sessions move with it, so cl_audit closes that window and makes a backup first; if it can't, nothing moves. The [Claude account switcher](/use-cases/switch-claude-accounts/) page covers the switch, and [Claude Code sessions lost after switching accounts](/blog/claude-sessions-lost-switching-accounts/) covers signing in to another account by hand. Whether you may hold more than one Claude account is up to Anthropic's terms.

**Restore, with a preview.** **Restore** on a backup opens a page that says "Preview · nothing written yet · built not to overwrite". It counts what would happen, by session ID for the Code-tab list and by path for transcripts:

- back where it was, unchanged since;
- missing, restored;
- made after the backup, which stays;
- changed since, which stays as it is now, with the backup's copy only listed;
- in use, meaning a transcript a running Claude Code session holds, left alone;
- would be deleted, counting only the transcripts Claude Code's clean-up would delete again (by the exceptions above), with a **Keep for 90 days** button when that would save some;
- Claude Code's setup, which stays out until you pick **Add them**; then it is built to add only what's missing and replace nothing.

Then **Close and restore N** closes only that profile's Claude window and writes what is missing, keeping a receipt as it goes. **Stop, keep what's back** halts it.

**Merge-only, by design.** Restore is built to only create files, not to write over a name that already exists or through a link. A backup is refused whole if it holds anything other than plain files, a file named like a sign-in, or a folder named like one outside the sessions. Since 26.11.59 a folder among the sessions no longer counts: Claude Code names a project's folder after its path, so a repo called oauth-proxy used to stop every restore. Claude Code's setup keeps its own, narrower rule.

**Undo this restore** is meant to take back what the restore put back, and only files unchanged since. It may not bring everything back.

To keep a copy somewhere other than this Mac, **Export** writes a profile's sessions as one file, saved where you choose: a zip, or an encrypted disk image with a password. Sessions that hold keys stay out unless you keep them, which needs the password. **Import** adds such a file back after a preview and is built not to overwrite anything; **Undo last import** is meant to take back what it added. For a new Mac, 26.11.10 adds **Move to another Mac**, a key on the Export page that also takes cl_audit's own profiles and settings, always in a password-protected disk image. Sign-ins don't travel, and neither does your code. Since 26.11.12 a move brings a checklist of the projects to clone, and on the new Mac you can pick the folder for any moved session whose folder isn't there. Since 26.11.13 it also carries each session's task list, plan, typed prompts and its project folder's trust and allowed tools, and Rewind's copies of the files the sessions edited if you include them.

cl_audit relies on how Claude Code lays out its folder, and the 26.11.18 release notes say it was checked with Claude Code 2.1.318. If a newer Claude Code stops a backup or restore working, update cl_audit.

## Other tools, and when by hand is enough

From their READMEs, read on 7 November 2026: Claude-Session-Backup describes itself as a git-backed session backup that can restore deleted sessions from git history, and lists macOS among its platforms. claude-code-session-restorer is a Windows PowerShell tool with a backup and restore script, and a second script for sessions missing from the Code tab. We haven't tested either.

To back up Claude Code sessions on one Mac with one Claude Code folder, `rsync` and a longer `cleanupPeriodDays` do the job, and you don't need an app. cl_audit makes more sense if you use the Claude app's Code tab, if you keep several profiles, or if you switch accounts and want a backup made before sessions move. The same session files also feed cl_audit's charts; [Claude Code usage history](/use-cases/claude-code-usage-history/) covers that. Questions about the app are in [the FAQ](/faq/).
