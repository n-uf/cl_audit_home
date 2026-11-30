---
title: "Claude Code session history: where it is and how to search"
description: "Where Claude Code session history is kept on a Mac, how long it stays, and how to find, search and read a past session with /resume or by hand."
h1: "Claude Code session history: where it is and how to search"
mainKeyword: "claude code session history"
kind: how-to
published: 2026-12-09
updated: 2026-12-09
draft: true
author: n-uf
takeaways:
  - "Claude Code session history is one JSONL file per session at ~/.claude/projects/<project>/<session-id>.jsonl, where <project> is the working directory with every character other than a letter or digit turned into a dash."
  - "/resume, or claude --resume, opens a picker with search; claude --resume <name or id> goes straight to one session, and claude --continue reopens the latest in the current directory."
  - "Claude Code deletes terminal transcripts older than cleanupPeriodDays, 30 days by default, with no message. That is the usual reason old sessions are missing from the picker."
  - "Anthropic describes the picker as filtering the list of sessions. To find a phrase in what Claude said, grep the .jsonl files; the file name is the session ID."
  - "cl_audit doesn't list or search conversations. Its Sessions card shows what a profile keeps and sets how long, and its usage history never reads message text."
faq:
  - q: "Where is Claude Code session history stored?"
    a: "In ~/.claude/projects/<project>/<session-id>.jsonl, one file per session. <project> is your working directory path with every character other than letters and digits replaced by a dash, so /Users/you/my-project becomes -Users-you-my-project. If you set CLAUDE_CONFIG_DIR, the same layout lives under that folder instead."
  - q: "How do I search Claude Code session history?"
    a: "Open the picker with /resume and type to filter sessions by their label. To search the text of conversations, use grep -l -F with a phrase over ~/.claude/projects/*/*.jsonl; the matching file's name is the session ID. Then run claude --resume with that ID."
  - q: "How long does Claude Code keep session history?"
    a: "30 days by default. The cleanupPeriodDays setting in settings.json controls it: a whole number, minimum 1, and 0 is rejected. Claude Code deletes older transcripts in the background after a session starts and shows no message."
  - q: "Why did my Claude Code session history disappear?"
    a: "The usual causes are the retention sweep (the session is older than cleanupPeriodDays), a different project directory, or a different Claude Code folder, such as another CLAUDE_CONFIG_DIR. Press Ctrl+A in the picker to list every project in the folder you're in."
  - q: "Is there a command to view a past Claude Code session?"
    a: "/resume opens it, and Space in the picker previews it. /export saves the current conversation as plain text, either to the clipboard or to a file. The .jsonl files are for scripts, but Anthropic says their format is internal and changes between versions."
sources:
  - title: "Manage sessions (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/sessions"
    checked: 2026-11-30
  - title: "Explore the .claude directory, Cleaned up automatically (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/claude-directory"
    checked: 2026-11-30
  - title: "Settings reference, cleanupPeriodDays (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-11-30
  - title: "Commands (Claude Code Docs)"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-11-30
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
  - title: "cl_audit README, version 26.11.89 (n-uf/cl_audit): Sessions and Usage history"
    url: "https://github.com/n-uf/cl_audit/blob/v26.11.89/README.md"
    checked: 2026-11-30
related:
  - /blog/back-up-claude-code-sessions/
  - /blog/claude-sessions-lost-switching-accounts/
  - /use-cases/claude-code-usage-history/
  - /blog/claude-code-session-handoff/
---

Claude Code session history lives in plain files on your Mac: one JSONL transcript per session, at `~/.claude/projects/<project>/<session-id>.jsonl`. You reopen a session with `/resume` or `claude --resume`, which opens a picker you can filter by typing. Anthropic's docs describe that as filtering the list of sessions, not searching every message, so for a phrase deep in a conversation you search the files yourself. And unless you change a setting, Claude Code deletes terminal sessions after 30 days.

This page covers where the history is, how to list and search it, how long it stays and how to read a past session. Everything about Claude Code comes from Anthropic's docs, read on 30 November 2026 and listed at the end. cl_audit is our tool, independent of Anthropic, and the last section says what it does and doesn't do with sessions.

## Where is Claude Code session history stored?

Anthropic's sessions page says Claude Code saves a session continuously as you work, as a transcript at `~/.claude/projects/<project>/<session-id>.jsonl`. `<project>` is your working directory path with every character other than a letter or digit replaced by `-`. A session started in `/Users/you/my-project` is filed under `-Users-you-my-project`. For a path whose converted name is over 200 characters, Claude Code cuts it to 200 and adds a hash.

Each line of the file is a JSON object: a message, a tool use or result, a record of a request sent to the model, or a metadata entry. Two details matter before you build anything on these files:

- **The file name is the session ID.** That ID is what `claude --resume` takes, and you can run it from any directory. Claude Code looks in the current project and its worktrees first, then in every other project on the machine.
- **The format is internal.** Anthropic says the entry format changes between versions, so a script that parses these files can break on any release.

Two environment variables move things. `CLAUDE_CONFIG_DIR` puts the whole `.claude` layout somewhere else, and Anthropic's directory page says every `~/.claude` path then lives under that folder. `CLAUDE_CODE_PROJECT_DIR_NAME` lets a host name the `<project>` directory itself, but Claude Code ignores it unless `CLAUDE_CONFIG_DIR` is set too.

Prompts you typed are kept separately in `~/.claude/history.jsonl`, with a timestamp and the project path. That file feeds up-arrow recall and `Ctrl+R`, not `/resume`.

## How do you list and resume old sessions?

Anthropic's sessions page lists the entry points:

| Command | What it does |
|---|---|
| `claude --continue` | Reopens the most recent session in the current directory |
| `claude --resume` | Opens the session picker |
| `claude --resume <name>` | Resumes the named session directly |
| `claude --resume <session-id>` | Resumes the session with that ID |
| `claude --resume <transcript-path>` | Resumes the session stored in that `.jsonl` file |
| `/resume` | Switches to a different session from inside a running one |

Run `/resume` with no argument, or `claude --resume` alone, and you get the picker. By default it shows sessions from the current worktree, plus any started elsewhere that added the current directory with `/add-dir`. The keys that change what it shows:

- `Ctrl+A` lists sessions from every project on this machine, and again to go back.
- `Ctrl+W` widens to all worktrees of the repository.
- `Ctrl+B` filters to the current git branch.
- `Space` previews a session, `Ctrl+R` renames it and `Enter` resumes it.

Each row carries the first of these that exists: the name you set, the AI-generated title, a conversation summary, or one of your prompts. Naming sessions pays off here. `claude -n auth-refactor` names one at the start, `/rename auth-refactor` does it during the session, and either name works with `--resume`.

Some sessions never appear. Sessions whose first prompt was a `/loop` command are left out of the picker, and so are sessions made with `claude -p` or the Agent SDK. You can still resume one by passing its ID to `claude --resume`.

## How do you search Claude Code session history?

There are three levels, from the most convenient to the most thorough.

**The picker.** Press `/`, or any printable character other than Space, `j` or `k`, and the list filters. It matches the row's label, so a session you named is easy to find and one with a vague first prompt isn't. Paste a GitHub, GitLab or Bitbucket pull request URL and it finds the session that created it.

**Inside one session.** In fullscreen rendering, press `Ctrl+O` for transcript mode, then `/` to search; `n` and `N` jump between matches. Outside fullscreen your terminal's own search can't see the conversation, because it lives in the alternate screen buffer. Press `[` in transcript mode and Claude Code writes the whole conversation into your scrollback, where `Cmd+F` works. `Ctrl+R` is different: it searches the prompts you've typed, and in fullscreen `Ctrl+S` cycles its scope through this session, this project and all projects.

**The files.** For what Claude said, or a command that ran, search the transcripts. `grep` can list every file that contains a phrase:

```bash
grep -l -F "stripe webhook" ~/.claude/projects/*/*.jsonl
```

Each match is a path whose last part is the session ID, minus `.jsonl`. Sort by date with `ls -t ~/.claude/projects/*/*.jsonl | head`, or narrow to one project's folder. Then resume it:

```bash
claude --resume 00893aaf-19fa-41d2-8238-13269b9b3ca0
```

(That ID is the placeholder from Anthropic's hooks reference.) A few cautions. Text sits inside JSON, so quotes and newlines are escaped: search a word or a short phrase without punctuation, not a whole sentence. The files also hold tool output and the system prompt Claude Code sent, so a common word matches a lot. Transcripts can also be large, so a search across all projects may take a moment.

## How long does Claude Code session history stay?

Anthropic's docs give one number: 30 days. The `cleanupPeriodDays` setting in `settings.json` is how many days Claude Code keeps session transcripts and other application data before deleting them. It's a whole number, the minimum is 1, and `0` fails validation, so use something like `3650` for long retention.

The sweep runs in the background after a session starts and shows no message. The settings page says plainly that a session you haven't used for longer than the retention period no longer appears in `/resume`. The same cutoff covers subagent transcripts, large tool results and file-history snapshots for that session. Our article on [what Claude Code deletes, and when](/blog/back-up-claude-code-sessions/) walks through the list.

If your Claude Code session history seems to have disappeared, these are the causes worth checking, roughly by how often they explain it:

1. **It's older than `cleanupPeriodDays`.** The file is gone. Nothing in the docs describes a way to bring it back, so copy sessions out before they age out.
2. **You're in a different directory.** The picker is per project by default. Press `Ctrl+A` for every project, or resume by ID.
3. **You're in a different Claude Code folder.** A `CLAUDE_CONFIG_DIR` folder has its own `projects` directory. This is the usual story when you have a work folder and a personal one ([Claude Code multiple accounts](/blog/claude-code-multiple-accounts/) explains the setup), and [the guide to Claude Code sessions that look lost after switching accounts](/blog/claude-sessions-lost-switching-accounts/) goes through it.
4. **The session was hidden, not deleted.** In the VS Code extension, a session with no activity for 14 days moves to Archived sessions on its own (Claude Code v2.1.265 or later), and you can unarchive it there.
5. **It was `/clear`ed.** That doesn't delete it. Anthropic says Claude Code saves the previous session and `/resume` brings it back.

Sessions you started or last continued in Claude Desktop or Cowork follow another rule: Claude Code keeps their transcripts at any age (v2.1.248 or later) unless you set `desktopSessionCleanupPeriodDays`, or one of the cases Anthropic lists, such as managed settings that set `cleanupPeriodDays`, makes that setting apply to them.

## How do you read a past session?

Four ways, depending on what you want out of it.

- **Resume it.** `/resume`, pick it, and the conversation loads with its messages, tool calls and results. If it was compacted, it opens at a "Conversation compacted" row and Claude carries on from the last summary.
- **Preview it.** `Space` in the picker shows the content without resuming.
- **Export it.** `/export` opens a menu to copy the current conversation to the clipboard or save it as a plain-text file, and `/export notes.txt` writes straight to a file. From v2.1.327 the file can't already exist. `/export` works on the session you're in, so resume the old one first. {{live:/blog/export-claude-code-sessions/}}For moving whole sessions between Macs, which is another job, see [how to export Claude Code sessions](/blog/export-claude-code-sessions/).{{/live}}
- **Ask it.** For a script, Anthropic's example sends a prompt into an existing session and reads the reply: `claude -p --resume <session-id> --output-format json "summarize what we changed" | jq -r '.result'`. It's a real request, so it uses your plan like any other.

## Desktop and VS Code keep their own lists

The picker above is the terminal's. Anthropic's sessions page says the desktop app, claude.ai/code and the VS Code extension each keep their own session list, and the desktop app can also resume a CLI session.

In the desktop app, you group, sort and find sessions from an icon in the sidebar's session list; archived ones are under **View all**, then the **Archived** tab. In VS Code, the **Session history** button at the top of the Claude Code panel lets you search by keyword or browse by time. Neither list shows the other's sessions, apart from the desktop app's ability to resume a CLI session.

## What cl_audit does with session history

cl_audit is a free [Claude usage tracker for Mac](/) that keeps several Claude setups, each a profile with its own Claude Code folder. It doesn't list or search your conversations, and it doesn't read what's in them. Two parts of it touch the history.

The **Sessions** card in a profile's settings shows what the profile keeps, in the README's example, "310 in Claude Code · 84 in the Claude window (24 in the sidebar) · 5.6 GB · since 6 Oct", and notes that Claude Code deletes terminal sessions 30 days after their last use. **Keep for** sets how long: 30 days (the default), 90 days or a year. It writes `cleanupPeriodDays` in that folder's `settings.json`, changing only that number. The card also makes backups of a profile's sessions and exports them. [Back up Claude Code sessions](/blog/back-up-claude-code-sessions/) covers that side.

The usage history reads the session files for counts, not content. The README says it takes only the time, model, token counts, project folder and surface of each reply, and turns that into tokens per day and where they go. That's what the [Claude Code usage history](/use-cases/claude-code-usage-history/) page shows. If you want to know what a session was about, it can't tell you, and that's on purpose.

For a new Mac, the history question becomes a copying question: [a Claude Code session handoff](/blog/claude-code-session-handoff/) compares copying the history with starting fresh. To try cl_audit's Sessions card, [download cl_audit](/install/); it needs a Mac with Apple silicon, macOS 13 or later, and Claude Code signed in for each profile.
