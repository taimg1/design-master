#!/usr/bin/env python3
"""PreToolUse guard for the design bots that run on Antigravity, which ignores Claude's settings.json deny lists.
Registered globally in ~/.gemini/config/hooks.json (agy does not load hooks from the bot folder), so it acts only
when the session's cwd is one of the bot folders below; for any other session it prints nothing. It prints only a
deny; for everything else it prints nothing, which keeps agy's own permission flow. (Answering "ask" would make
headless agy refuse every tool, since it cannot prompt.)
Reads {"toolCall": {"name": ..., "args": {...}}, "cwd": ...} on stdin, prints {"decision": "deny", "reason": ...} or nothing.

Profiles:
- critic: reports and never changes anything outside /tmp; it cannot commit, merge, approve, push, read secrets
  or use personal memory servers.
- designer-gemini (A/B trial of the designer role on Gemini): writes only inside its design-master worktrees
  (~/orca/workspaces/design-master/carshare-gemini*) and /tmp; commits and pushes its own branch, opens pull
  requests; never merges, approves, force-pushes, pushes main/master/dev, reads secrets or uses memory servers.
Every decision is logged to <bot home>/memory/guard.log."""
import json, os, re, sys, time

HOME = os.path.expanduser("~")
PROFILES = {
    os.path.realpath(f"{HOME}/.orca/bots/critic"): "critic",
    os.path.realpath(f"{HOME}/.orca/bots/designer-gemini"): "designer-gemini",
}
TMP = ("/tmp/", "/private/tmp/", "/var/folders/",
       f"{HOME}/Library/Application Support/orca/chat-scratch/")  # Orca reply body files
DESIGNER_WRITE = TMP + (f"{HOME}/orca/workspaces/design-master/carshare-gemini",)

try:
    payload = json.load(sys.stdin)
except Exception:
    sys.exit(0)
cwd = os.path.realpath(str(payload.get("cwd") or ""))
home = next((h for h in PROFILES if cwd == h or cwd.startswith(h + os.sep)), None)
if home is None:
    sys.exit(0)
role = PROFILES[home]
call = payload.get("toolCall", {}) or {}
name = str(call.get("name", ""))
args = call.get("args", {}) or {}
blob = json.dumps(args)


def out(decision, reason=""):
    if decision == "deny":
        print(json.dumps({"decision": "deny", "reason": reason}))
    try:
        with open(os.path.join(home, "memory", "guard.log"), "a") as f:
            f.write(f"{time.strftime('%Y-%m-%dT%H:%M:%S')} {decision} {name} {reason} {json.dumps(args)[:300]}\n")
    except OSError:
        pass
    sys.exit(0)


def paths():
    return [str(v) for k, v in args.items() if isinstance(v, str) and re.search(r"(path|file|uri|target|dir)", k, re.I)]


SECRET = re.compile(r"(/\.ssh/|/\.aws/|/\.gnupg/|(^|/)\.env(\.[\w-]+)?$|oauth_creds|credentials\.json|/\.netrc$)")
for p in paths():
    if SECRET.search(p):
        out("deny", f"secrets are off limits for the {role}")

writable = TMP if role == "critic" else DESIGNER_WRITE
if re.search(r"(write|edit|replace|delete|move|rename|create_file|mkdir)", name, re.I):
    ps = [os.path.realpath(os.path.expanduser(p)) if p.startswith(("/", "~")) else p for p in paths()]
    if ps and all(p.startswith(writable) for p in ps):
        out("ask", "write inside the allowed folders")
    out("deny", "the critic reports and never edits files outside /tmp" if role == "critic"
        else "the Gemini designer writes only inside its carshare-gemini worktree and /tmp")

FILE_OR_SHELL = ("view_file", "read_file", "grep_search", "list_dir", "run_command", "send_command_input",
                 "write_file", "write_to_file", "replace_file_content", "multi_replace_file_content", "edit_file")
if name not in FILE_OR_SHELL and re.search(r"(hindsight|obsidian|agent.memory|vocab.hoard|tokeneconomizer)", name + " " + blob, re.I):
    out("deny", "design knowledge lives in the design-master repo, not in personal memory servers")

# git accepts options before the subcommand (git -C <dir> push, git -c k=v commit); match them all.
GIT = r"\bgit(?:\s+(?:-[cC]\s+\S+|--?[\w-]+(?:=\S+)?))*\s+"
COMMON = [
    r"\bgh\s+pr\s+merge\b",
    r"\bgh\s+pr\s+review\b.*(--approve|\s-a\b|--request-changes|\s-r\b)",
    r"\bgh\s+(api|repo|release|secret|auth)\b",
    r"\borca\s+bot\s+(create|set|tools)\b",
    r"\borca\s+automations\b",
    r"\b(ssh|scp|rsync|kamal|shipkit|dagger)\b",
    r"\brm\s+-[a-z]*r[a-z]*f?\s+(/|~|\$HOME)(\s|$)",
    r"(/\.ssh/|/\.aws/|\.env\b|oauth_creds|credentials\.json)",
]
CRITIC = [
    GIT + r"(commit|push|reset|rebase|clean|branch\s+-D|tag|merge)\b",
    r"\bgh\s+pr\s+(close|edit|ready)\b",
    r"(>|>>|\btee\b)\s*['\"]?(?!/tmp/|/private/tmp/|/dev/null|[^'\"]*/orca/chat-scratch/)[~/\w.]",
    r"\b(sed|perl)\s+-i\b",
]
DESIGNER = [
    GIT + r"push\b.*(--force|\s-f\b|--mirror|--delete|\s:)",
    GIT + r"push\b.*\b(main|master|dev)\b",
    GIT + r"(reset\s+--hard|clean\s+-[a-z]*f|branch\s+-D|tag|filter-branch|update-ref)\b",
    GIT + r"(checkout|switch)\s+(main|master|dev)\b",
    r"--no-verify\b",
    r"\bgh\s+pr\s+close\b",
    r"(>|>>|\btee\b)\s*['\"]?(?!/tmp/|/private/tmp/|/dev/null|[^'\"]*/orca/chat-scratch/|[^'\"]*/orca/workspaces/design-master/carshare-gemini)(~|/)",
]
if name in ("run_command", "send_command_input") or re.search(r"(command|shell|bash)", name, re.I):
    cmd = " ".join(str(v) for v in args.values() if isinstance(v, str))
    for b in COMMON + (CRITIC if role == "critic" else DESIGNER):
        if re.search(b, cmd):
            out("deny", f"blocked for the {role}: {b}")
    out("ask")

out("ask")
