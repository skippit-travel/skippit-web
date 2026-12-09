#!/usr/bin/env bash
# actions.sh: print every user action as <name><TAB><file>: each handle*/on* function a component or page declares, each
# function a hook in src/hooks declares and returns (also listed under every screen file that takes it from the hook),
# each hook that returns a single action function (useLogin), and each inline click, submit, select or confirm handler
# that does more than call one of those, named after its element's translated label or aria-label.
set -euo pipefail
cd "$(dirname "$0")/../../../.."
exec python3 - <<'PY'
import os, re

def files(top, exts=(".ts", ".tsx")):
    for folder, _, names in os.walk(top):
        for name in sorted(names):
            if name.endswith(exts):
                yield os.path.join(folder, name)

declaration = re.compile(r"^(\s+)(?:export\s+)?(?:async\s+)?function\s+([a-z]\w*)\s*\(|^(\s*)(?:export\s+)?const\s+([a-z]\w*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[a-z]\w*)\s*(?::[^=\n]+)?=>", re.M)
noise = re.compile(r"Hover|Scroll|Blur|Errors$|^set[A-Z]|^use[A-Z]|^is[A-Z]|^format|^transform|^notify|^confirm$|^cancel$")
writes = re.compile(r"\bapi\s*\.(?:post|put|del)\b")

def body_at(text, position):
    brace = text.find("{", position)
    line_end = text.find("\n", position)
    arrow = text.find("=>", position)
    if arrow != -1 and arrow < line_end and text[arrow + 2:line_end].strip() and not text[arrow + 2:line_end].strip().startswith("{"):
        end = text.find(";\n", arrow)
        return text[arrow:end if end != -1 else line_end]
    depth, end = 0, brace
    while end < len(text):
        depth += {"{": 1, "}": -1}.get(text[end], 0)
        end += 1
        if depth == 0:
            break
    return text[brace:end]

def functions(text):
    for match in declaration.finditer(text):
        name = match.group(2) or match.group(4)
        yield name, body_at(text, match.end())

out = []
hook_actions = {}
action_hooks = set()
for path in files("src/hooks"):
    text = open(path).read()
    declared = dict(functions(text))
    returns = " ".join(re.findall(r"\n  return ([\[{].*?[\]}])(?: as const)?;", text, re.S))
    returned = set(re.findall(r"\b([a-z]\w*)\b", returns))
    for key in re.findall(r"\b(on[A-Z]\w*)\s*:", returns):
        out.append((key, path))
        hook_actions[key] = path
    for name in sorted(n for n in declared if n in returned and not noise.search(n)):
        out.append((name, path))
        hook_actions[name] = path
    for hook in re.finditer(r"^export\s+(?:default\s+)?function\s+(use[A-Z]\w*)", text, re.M):
        if re.search(r"^  return (?:async\s*)?\([^)]*\)\s*=>", text[hook.end():text.find("\n}", hook.end())], re.M):
            out.append((hook.group(1), path))
            action_hooks.add(hook.group(1))

label = re.compile(r"aria-label=\{t\('([^']+)'\)\}|\bt\('([^']+)'\)")
inline = re.compile(r"\bon(?:Click|Submit|Select|Confirm|Delete)=\{(?:\([^)]*\)|\w+)\s*=>\s*(\{?)")
calls_handler = re.compile(r"\b(?:on|handle|do)[A-Z]\w*\s*\(")
for top in ("src/components", "src/pages"):
    for path in files(top, (".tsx",)):
        text = open(path).read()
        own = set()
        for name, body in functions(text):
            if (re.match(r"(?:handle|on|process)[A-Z]", name) or writes.search(body)) and not noise.search(name):
                own.add(name)
                out.append((name, path))
        for names, hook in re.findall(r"const\s+\{([^}]*)\}\s*=\s*(use[A-Z]\w*)\(", text):
            for name in re.findall(r"(?:^|,)\s*(\w+)", names):
                if name in hook_actions:
                    own.add(name)
                    out.append((name, path))
        for names, hook in re.findall(r"const\s+\[([^\]]*)\]\s*=\s*(use[A-Z]\w*)\(", text):
            for name in re.findall(r"\b((?:on|handle|do)[A-Z]\w*)", names):
                own.add(name)
                out.append((name, path))
        for name, hook in re.findall(r"const\s+(\w+)\s*=\s*(use[A-Z]\w*)\(", text):
            if hook in action_hooks:
                own.add(name)
                out.append((hook, path))
        for match in inline.finditer(text):
            start = match.end()
            if match.group(1):
                depth, end = 1, start
                while end < len(text) and depth:
                    depth += {"{": 1, "}": -1}.get(text[end], 0)
                    end += 1
                body = text[start:end]
            else:
                body = text[start:text.find("\n", start)]
            if calls_handler.search(body) or any(re.search(r"\b%s\b" % re.escape(name), body) for name in own):
                continue
            element_start = text.rfind("<", 0, match.start())
            found = label.search(text[element_start:element_start + 600])
            if found:
                out.append(("%s button" % (found.group(1) or found.group(2)).replace(".", " ").replace("-", " "), path))

seen = set()
for name, path in out:
    if (name, path) not in seen:
        seen.add((name, path))
        print("%s\t%s" % (name, path))
PY
