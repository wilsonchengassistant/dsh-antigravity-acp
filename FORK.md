# Fork notes — v2.5.2 + system-login account

This fork is maintained at
<https://github.com/wilsonchengassistant/dsh-antigravity-acp>.
It is based on upstream tag `v2.5.2`
(`54f4dfb01a5826b2047073833a9587e3d8fc5551`).

## Why this fork exists

Upstream v2.6.0 removed the “主账号（系统登录）” account and moved to a
plugin-managed account model. That model stores the OAuth token as a file under
`~/.antigravity-acp-accounts/<id>/.gemini/antigravity-cli/antigravity-oauth-token`.
This fork keeps v2.5.2's system login: the plugin only starts the system `agy`
(which reads its own macOS Keychain entry) and never reads the token itself.

**Do not merge upstream `main` or accept the npm 2.6+/2.7+ update.** Upstream
2.6+ is a deliberate breaking account-model change. Keep `upstream` as a
remote and cherry-pick only compatible compatibility/security fixes.

## Build and release

Dist is committed because upstream tags omit it (`.gitignore` excludes `dist`, and
there is no `prepare` script), so a plain GitHub tag install would have no
`dist/index.js`.

```sh
npm ci
npm run check      # baseline, lint, typecheck, build, unit tests
npm run build      # rebuild dist after source changes
git add -f dist
```

Release tags use `v2.5.2-wilson.N`; the package version is
`2.5.2-wilson.N`. Install a profile with an exact commit:

```sh
dsh plugin --profile superagent add \
  "github:wilsonchengassistant/dsh-antigravity-acp#<commit-sha>"
```

DSH may still show npm 2.7.0 as an available update because the package name is
unchanged. Do not use “update all”; pin the exact GitHub commit instead.

## Security maintenance

Audit upstream changes after `v2.5.2` for security fixes and backport only what
is compatible with this fork's system-login path. Record each backport below.

- Audit 2026-12-26: see the `security:` commit(s) that follow this note.
