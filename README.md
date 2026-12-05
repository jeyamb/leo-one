# Leo-One

One installable PWA that holds five Leo apps. Install Leo-One once and open every app from its home page. Each app can still be installed on its own.

**Home:** https://jeyamb.github.io/leo-one/

| App | Link | Folder |
| --- | --- | --- |
| Leo-Health — Satvic Reference | https://jeyamb.github.io/leo-one/leo-health/ | [`leo-health/`](leo-health/) |
| Leo Healing — Study Companion | https://jeyamb.github.io/leo-one/leo-healing/ | [`leo-healing/`](leo-healing/) |
| Leo-Ritual | https://jeyamb.github.io/leo-one/leo-ritual/ | [`leo-ritual/`](leo-ritual/) |
| Leo-Finance | https://jeyamb.github.io/leo-one/leo-finance/ | [`leo-finance/`](leo-finance/) |
| Leo-Focus | https://jeyamb.github.io/leo-one/leo-focus/ | [`leo-focus/`](leo-focus/) |

## How it fits together

```
leo-one/
├── index.html      home page: one card per app
├── manifest.json   Leo-One itself is installable (scope: the whole site)
├── sw.js           caches the home page only and leaves the app folders alone
├── icon-*.png
├── build.py        regenerates the home icons and sw.js
└── <app>/          each app is complete in its folder: index.html, manifest.json, sw.js, icons
```

- **Two levels of install.** The Leo-One manifest covers the whole site. Each app's manifest covers only its own folder, so opening an app and choosing *Install* installs just that app.
- **Offline.** Every app has its own service worker and cache (`leo-health-…`, `leo-ritual-…`, and so on). Each one deletes only its own old caches, because all the apps share the `jeyamb.github.io` origin.
- **Back to the home page.** When an app is opened from the Leo-One home page, a slim "← Leo-One" strip appears at its top. It doesn't appear when an app is opened or installed on its own.
- **Data.** Each app keeps its data in the browser under its own keys (`leo-health-progress`, `leoRitualDB_v1`, the `leo-finance` database, `leoFocusDB_v1`, `ph-progress`). Moving between sites means using an app's export/backup, then importing it here.

## Where the apps come from

Each folder was added with `git subtree` from the original repository on leojai23, so its history is kept:

| Folder | Source |
| --- | --- |
| `leo-health/` | https://github.com/leojai23/leo-health |
| `leo-ritual/` | https://github.com/leojai23/leo-ritual |
| `leo-finance/` | https://github.com/leojai23/leo-finance-pwa |
| `leo-focus/` | https://github.com/leojai23/leo-focus |
| `leo-healing/` | https://github.com/leojai23/leo-healing-study-companion |

Changes made here compared with the originals:

- Every service worker deletes only its own old caches, and its cache version was renamed `…-one-1`. This change is also in `leo-health/build-scripts/build.py`.
- Each app has the "← Leo-One" strip just before `</body>`. For Leo-Health it is in the build template.
- Leo Healing is now an installable PWA: `manifest.json`, `sw.js`, icons and `build-scripts/make_icons.py` were added.

To bring in later changes from an original repository:

```
git subtree pull --prefix=leo-ritual https://github.com/leojai23/leo-ritual.git main
```

After a pull, check that the app's `sw.js` still deletes only its own caches and that the Leo-One strip is still in its `index.html`. Then bump that app's cache name so browsers pick up the update.

## Updating the home page

1. Edit `index.html` (for example, to add a card).
2. Run `python build.py` to refresh `sw.js` with a new cache hash (needs Pillow for the icons).
3. Commit and push. GitHub Pages redeploys in about 1–3 minutes.
