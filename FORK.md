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

Audit 2026-12-26: reviewed upstream `main` at `73e941c` (tag `v2.7.0`) and every
commit in `v2.5.2..upstream/main`, including the GitHub releases, Dependabot PRs,
and the repository's security advisories (none published at audit time).

| Upstream | Change | Decision |
| --- | --- | --- |
| `f1e7e7a` | Four CodeQL alerts: single `FileHandle` bounded read (TOCTOU) in isolated CLI settings; single-pass unescape in verification URL extraction. | Backported unchanged as `20904d0`, with source and tests. |
| `669b227` (PR #48) | `undici` 8.12.2 → 8.14.1. The linked undici 8.14.1 release notes fix 13 vulnerabilities, including high-severity redirect TLS, proxy TLS, cache and HTTP/2 issues. | Backported as `5c44722`. This plugin uses undici `ProxyAgent`/`fetch` in `src/runtime/proxy.ts`. |
| `4980c99` | TOCTOU in the `managedAccount()` helper in `tests/acp-runtime.test.ts`. | Not applicable: that helper exists only in the 2.6+ account model; this fork's tests use `systemAccount()`. Test-only regardless. |
| `07c4225` / `5bf247a` | Enterprise LLM Gateway accounts and gateway-account isolation fixes. | Not applicable: new account model absent from v2.5.2, which keeps only the system-login account. |
| `21f0be9` (schemastery 3.20.1), dev-dependency and GitHub Actions bumps | No security advisory identified for the runtime dependency bump at audit time; the rest are dev/CI-only. | Not backported, to keep the 2.5.2 baseline minimal. |

At audit time `npm audit` and direct OSV queries reported no advisory for the
locked runtime dependencies, and the repository had no published Security
Advisories. PR #48's linked undici release notes independently document the
security fixes, so undici was upgraded regardless.

Current fork release: **v2.5.2-wilson.3**. Re-audit upstream after 2026-12-26.
Never merge the v2.6+ account-model commits.
