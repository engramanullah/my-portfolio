# Security Cleanup Report (`my-portfolio`)

**Phase:** Phase 1 — Security Cleanup  
**Date:** 2026-12-07  
**Compromised Commit:** `6acf580938fbe99cca8bbb06cef7d20c54436b3a`
(`"Updated site title to engr.amanullah and added luxury gold favicon"`)

---

## 1. What Was Found

An obfuscated Node.js malware dropper ("EtherHiding" / blockchain-backed C2
pattern) was injected in commit `6acf580` across four execution vectors,
hidden off-screen on single lines padded with hundreds of trailing spaces or
tabs:

1. **`init`** (`global.i = 'A10-*1_5492'`) — Executed via `package.json`
   scripts:
   - `"dev": "node init && vite"`
   - `"build": "node init && vite build"`
2. **`vite.config.js`** (`global.i = 'A10-*5492'`) — Modified to import
   `createRequire` and execute the same obfuscated payload on line 13 whenever
   Vite loads its config (`dev`, `build`, `preview`).
3. **`eslint.config.js`** (`global.i = 'A10-*5492'`) — Modified to import
   `createRequire` and execute the same obfuscated payload on line 24 whenever
   ESLint runs (`npm run lint` or IDE ESLint extensions).
4. **`.vscode/eslint`** (`global.i = 'A10-*2_5492'`) + **VS Code Auto-Run
   Traps**:
   - `.vscode/tasks.json` configured an automatic `folderOpen` task
     (`folder-open` -> `eslint-check`) executing `.vscode/eslint-check.cmd`
     (Windows) or `.vscode/eslint-check.sh` (Unix/macOS) ->
     `node .vscode/eslint`.
   - `.vscode/settings.json` set `"task.allowAutomaticTasks": true` and added
     a `"tasks"` block running `npm run lint` on `folderOpen`.
   - `.vscode/launch.json` and `.vscode/spellright.dict` were decoy files
     copied from an unrelated SST/AWS workspace (`flo-ct-flo360`).
   - `.gitignore` was modified in `6acf580` to remove the `.vscode/*` ignore
     rule (allowing malicious `.vscode` files to be tracked) and added
     `config.bat`.

### Static Behavior of the Removed Payload (Not Executed)
- Decoded custom Base91 strings to query Ethereum mainnet RPC endpoints
  (`1rpc.io/eth`, `eth.drpc.org`, `ethereum-rpc.publicnode.com`,
  `eth-mainnet.public.blastapi.io`) and fallback explorer API
  (`https://eth.blockscout.com/api`) for transactions from attacker address
  `0x1eEf0849EDa15d87f64e51C73C8442Cf3c8bCEF3`.
- Derived two IPv4 addresses from the transaction's `to` field, downloaded
  XOR-encrypted Stage-2 payloads from `http://<ip1>:443/0x/cls` and
  `http://<ip1>:443/0x/ls`, executed the first via `eval(...)`, and spawned a
  detached, hidden background Node process (`spawn("node", ["-i"], { detached:
  true, windowsHide: true })`).

---

## 2. What Was Removed and Restored

1. **Deleted Files:**
   - `init`
   - `.vscode/eslint`
   - `.vscode/eslint-check.cmd`
   - `.vscode/eslint-check.sh`
   - `.vscode/tasks.json`
   - `.vscode/settings.json`
   - `.vscode/launch.json`
   - `.vscode/spellright.dict`
   - Checked entire tree for `config.bat` and `.tmp` artifacts (none present).
2. **Restored Configuration Files:**
   - `vite.config.js` — removed `createRequire` and line 13 obfuscated
     payload (matches clean baseline `3888664`).
   - `eslint.config.js` — removed `createRequire` and line 24 obfuscated
     payload (matches clean baseline `3888664`).
   - `package.json` — removed `node init &&` from scripts; set `"dev":
     "vite"`, `"build": "vite build"`, `"lint": "eslint ."`, `"preview":
     "vite preview"`.
   - `.gitignore` — updated to explicitly ignore `.vscode/`, `node_modules/`,
     `dist/`, `dist-ssr/`, `.env`, and `.env.*` (except `!.env.example`), and
     removed `config.bat`.
3. **Full Repository Scan:**
   - Scanned all non-`.git` / non-`node_modules` files across `src/`,
     `public/`, configs, and `package-lock.json` for `global.i`, `eval(`,
     `spawn(`, `node -i`, `atob(`, `Buffer.from(`, `child_process`,
     `blockscout`, `1rpc.io`, `drpc.org`, `publicnode`, `blastapi`,
     `0x1eEf0849EDa15d87f64e51C73C8442Cf3c8bCEF3`, `node init`, lines `> 300`
     chars, and long whitespace runs.
   - **Result:** `0` malicious matches in code, assets, lockfile, or configs.
     Only legitimate long lines exist in SVG path files (`public/icons.svg`,
     `src/assets/react.svg`, `src/assets/vite.svg`), `README.md:16`,
     Tailwind utility classes (`About.jsx:41`, `Hero.jsx:102`), and the CSS
     noise data-URI (`src/index.css:98`).
   - Verified `index.html`, `public/icons.svg`, `src/assets/react.svg`, and
     `src/assets/vite.svg` contain no injected inline scripts or event handlers.
4. **Lockfile & Dependency Verification:**
   - Audited all 225 entries in `package-lock.json`: every package resolves from
     `https://registry.npmjs.org/` with integrity hashes; only
     `node_modules/fsevents@2.3.3` (macOS optional dependency) has
     `hasInstallScript: true`.
   - Ran `npm ci --ignore-scripts` (`added 188 packages, and audited 189
     packages`).
   - Ran `npm audit`: reported **15 vulnerabilities (2 low, 4 moderate, 8 high,
     1 critical)** in standard transitive/framework packages (`cross-spawn`,
     `vite`, `react-router` / `react-router-dom`, `postcss`, `brace-expansion`,
     `browserslist`, `nanoid`, `source-map-js`, `zod`, `minimatch`,
     `@eslint/config-array`, `eslint`, `baseline-browser-mapping`,
     `@babel/core`). No malicious or unknown packages were found.

---

## 3. Manual Actions Required From You

> **Important:** Commit `6acf580` had `AuthorDate: Mon May 11 19:56:47 2026
> +0500` and `CommitDate: Mon May 11 15:56:48 2026 +0100`, and is currently on
> `origin/main` (`https://github.com/engramanullah/my-portfolio.git`).

1. **If you ever ran `npm run dev`, `npm run build`, `npm run lint`, or allowed
   VS Code tasks on commit `6acf580`:**
   - Check Task Manager / `Get-Process node` for unexpected detached
     `node.exe` processes and terminate them.
   - Check Windows Startup entries, Task Scheduler, and `%APPDATA%` /
     `%LOCALAPPDATA%` / `%TEMP%` for Stage-2 persistence.
2. **Rotate All Credentials & Secrets:**
   - **GitHub:** Revoke and regenerate Personal Access Tokens (PATs), SSH keys,
     and OAuth app authorizations; review account security log, active
     sessions, repository deploy keys, collaborators, and webhooks on
     `engramanullah/my-portfolio`.
   - **Vercel:** Rotate all project and account environment variables, secrets,
     and API tokens; inspect Vercel build logs around `2026-05-11` to see
     whether `node init && vite build` ran in Vercel CI.
   - **Local / Other:** Rotate npm tokens, `.env` API keys, browser sessions,
     and any cloud/wallet credentials accessible on the machine.
3. **Clean Git History (When Approved):**
   - `6acf580` is still in `.git` history (left untouched per instructions).
   - After cleanup and rebuild are complete, you can start a fresh clean
     repository or squash into a clean orphan branch/initial commit before
     pushing so `6acf580` is completely gone from history.
4. **VS Code Hardening:**
   - Keep `"task.allowAutomaticTasks": "off"` in your global VS Code User
     Settings.
