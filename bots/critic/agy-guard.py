#!/usr/bin/env python3
"""PreToolUse guard for the critic bot on Antigravity, which ignores Claude's settings.json deny lists.
Registered globally in ~/.gemini/config/hooks.json (agy does not load hooks from the bot folder), so it acts only
when the session's cwd is the critic's folder. It prints only a deny; for everything else it prints nothing, which
keeps agy's own permission flow. (Answering "ask" would make headless agy refuse every tool, since it cannot prompt.)
Reads {"toolCall": {"name": ..., "args": {...}}, "cwd": ...} on stdin, prints {"decision": "deny", "reason": ...} or nothing.
The critic reports and never changes anything outside /tmp; it cannot merge, approve, push, read secrets
or use personal memory servers. Every decision is logged to ~/.orca/bots/critic/memory/guard.log."""
import json, os, re, sys, time

CRITIC_HOME = os.path.realpath(os.path.expanduser("~/.orca/bots/critic"))


def out(decision, reason=""):
    if decision == "deny":
        print(json.dumps({"decision": "deny", "reason": reason}))
    try:
        with open(os.path.expanduser("~/.orca/bots/critic/memory/guard.log"), "a") as f:
            f.write(f"{time.strftime('%Y-%m-%dT%H:%M:%S')} {decision} {name} {reason} {json.dumps(args)[:300]}\n")
    except OSError:
        pass
    sys.exit(0)

try:
    payload = json.load(sys.stdin)
except Exception:
    sys.exit(0)
cwd = os.path.realpath(str(payload.get("cwd") or ""))
if not (cwd == CRITIC_HOME or cwd.startswith(CRITIC_HOME + os.sep)):
    sys.exit(0)
call = payload.get("toolCall", {}) or {}
name = str(call.get("name", ""))
args = call.get("args", {}) or {}
blob = json.dumps(args)
TMP = ("/tmp/", "/private/tmp/", "/var/folders/",
       os.path.expanduser("~/Library/Application Support/orca/chat-scratch/"))  # Orca reply body files

def paths():
    return [str(v) for k, v in args.items() if isinstance(v, str) and re.search(r"(path|file|uri|target|dir)", k, re.I)]

SECRET = re.compile(r"(/\.ssh/|/\.aws/|/\.gnupg/|(^|/)\.env(\.[\w-]+)?$|oauth_creds|credentials\.json|/\.netrc$)")
for p in paths():
    if SECRET.search(p):
        out("deny", "secrets are off limits for the critic")

if re.search(r"(write|edit|replace|delete|move|rename|create_file|mkdir)", name, re.I):
    ps = paths()
    if ps and all(p.startswith(TMP) for p in ps):
        out("ask", "scratch write under /tmp")
    out("deny", "the critic reports and never edits files outside /tmp")

FILE_OR_SHELL = ("view_file", "read_file", "grep_search", "list_dir", "run_command", "send_command_input",
                 "write_file", "write_to_file", "replace_file_content", "multi_replace_file_content", "edit_file")
if name not in FILE_OR_SHELL and re.search(r"(hindsight|obsidian|agent.memory|vocab.hoard|tokeneconomizer)", name + " " + blob, re.I):
    out("deny", "design knowledge lives in the design-master repo, not in personal memory servers")

if name in ("run_command", "send_command_input") or re.search(r"(command|shell|bash)", name, re.I):
    cmd = " ".join(str(v) for v in args.values() if isinstance(v, str))
    BLOCK = [
        r"\bgit\s+(commit|push|reset|rebase|clean|branch\s+-D|tag|merge)\b",
        r"\bgh\s+pr\s+(merge|close|edit|ready)\b",
        r"\bgh\s+pr\s+review\b.*(--approve|\s-a\b|--request-changes|\s-r\b)",
        r"\bgh\s+(api|repo|release|secret|auth)\b",
        r"\borca\s+bot\s+(create|set|tools)\b",
        r"\borca\s+automations\b",
        r"\b(ssh|scp|rsync|kamal|shipkit|dagger)\b",
        r"\brm\s+-[a-z]*r[a-z]*f?\s+(/|~|\$HOME)(\s|$)",
        r"(/\.ssh/|/\.aws/|\.env\b|oauth_creds|credentials\.json)",
        r"(>|>>|\btee\b)\s*['\"]?(?!/tmp/|/private/tmp/|/dev/null|[^'\"]*/orca/chat-scratch/)[~/\w.]",
        r"\b(sed|perl)\s+-i\b",
    ]
    for b in BLOCK:
        if re.search(b, cmd):
            out("deny", f"blocked for the critic: {b}")
    out("ask")

out("ask")
