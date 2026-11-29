# GitHub Pages deployment

[Live portfolio](https://a5ura.github.io/robotics-portfolio/) · [Repository](https://github.com/a5ura/robotics-portfolio) · [Actions history](https://github.com/a5ura/robotics-portfolio/actions)

Development runs locally on Windows. GitHub provides source control, CI/CD, and static hosting.

## Pipeline

Pushes to `main`, pull requests, and manual dispatch trigger **Test and deploy portfolio**. The workflow uses Ubuntu 24.04 and Node.js 24 to install dependencies, run unit/static/browser checks, and build `dist/`. Successful main-branch runs deploy through GitHub Pages; pull requests do not deploy.

## Demonstration video hosting

The [demonstration page](https://a5ura.github.io/robotics-portfolio/demo/) uses a responsive native HTML5 player without autoplay. English subtitles are embedded; an optional WebVTT caption track is included.

The build copies `demo/` and downloads the final MP4 from release `v1.0.0-final` into `dist/demo/media/`. The expected URL, size, and SHA-256 are pinned in `tools/demo-media.json`; a failed download or mismatch stops the build. The MP4 is served directly by GitHub Pages without adding a binary copy to Git history. The existing release remains the downloadable archive.

Run `npm run build` before previewing the demonstration page, then serve `dist/` with `SITE_ROOT=dist`. The build requires network access to the public release. `npm run test:demo` checks media loading, desktop/mobile playback, pause/resume, seeking, volume, fullscreen, captions, layout, and accessibility. CI runs it alongside the existing browser suite.

CI uses the official Chrome channel for H.264/AAC playback checks, while the existing portfolio suite uses Chromium. Locally, select Chrome with `BROWSER_CHANNEL=chrome`.

## Release procedure

1. Check `git status` and update from `origin/main` with a fast-forward pull.
2. Run unit tests, validation, build, and browser checks locally.
3. Review and commit the changes, then push `main`.
4. Wait for the Actions test and deployment jobs.
5. Check the public page, assets, and key interactions.

For an existing checkout:

```powershell
git pull --ff-only origin main
npm ci
npm test
npm run validate
npm run build
# Run browser checks with the local server active.
git push origin main
```

In repository **Settings → Pages**, select **GitHub Actions** as the deployment source. A run can also be started from **Actions → Test and deploy portfolio → Run workflow**.

`node tools/github.mjs inspect|publish|status` supports local repository and Pages administration using Git Credential Manager. Inspect the repository before using `publish`; it can create the repository, push `main`, and configure Pages.

## Verified deployments

| Date              | Evidence                                                                                | Result                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| November 10, 2026 | [Run 42868833952](https://github.com/a5ura/robotics-portfolio/actions/runs/42868833952) | 22 unit and 13 built-site browser checks passed; site returned HTTP 200; 13 deployed browser checks passed. |
| November 28, 2026 | [Run 46200836173](https://github.com/a5ura/robotics-portfolio/actions/runs/46200836173) | Test and deployment jobs passed; live page, photograph, and README screenshot URLs verified.                |

The initial November 10 browser installation failed when `ubuntu-latest` selected unsupported Ubuntu 26.04. Pinning Ubuntu 24.04 resolved the issue. [Final release notes](FINAL_RELEASE.md) and [publication evidence](verification/publication-2026-11-28.json) include the November 28 checks and screenshot details.
