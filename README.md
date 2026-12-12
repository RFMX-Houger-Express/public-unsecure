# RFMX Public Share (`public-unsecure`)

A simple place to put things for **temporary public distribution**: anyone with the link can open
them, with no sign-in. **Never put anything here that should not be seen by anyone.** This repo is
public too, so everything in it can be read on GitHub as well as on the site.

- Site: https://public-unsecure.bjrjtx.workers.dev
- An item's link: `https://public-unsecure.bjrjtx.workers.dev/<item-name>/`

## Put something up

1. Make a folder `public/<item-name>/` (lowercase letters, numbers and hyphens, e.g.
   `warehouse-mockup-2026-12`). Add a few random characters to the name if the link should be
   hard to guess.
2. Put the page in it as `index.html`, with any other files it needs beside it. Use relative
   links between the files (`./app.js`, not `/app.js`).
3. Open a pull request to `main` and merge it once the "Tests" check passes. The Deploy workflow
   publishes it; the link works about a minute later.

The page must work by itself: a copy of a Claude artifact cannot use Claude-only features
(saved data, connectors, asking Claude) once it is here.

## Take something down

Delete its folder and merge. The link then shows "Nothing at this link". The files stay in this
repo's history; ask for a history clean-up if they must be gone from GitHub too.

## Good to know

- The site lists nothing: items open only by their link. Search engines are told to stay out.
- One file can be at most 25 MB.
- Nothing can be uploaded or sent to the site; it only serves files.
- Rules for working on the app itself are in `CLAUDE.md`.
