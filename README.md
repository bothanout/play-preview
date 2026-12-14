# play-preview

The one preview page for games built for Simo. Whatever sits at the root is the game he is testing right now, playable in the browser, nothing to download.

**Rule: one preview site, one game at the root.** No new Pages repos, no second preview site, no folder per game.

## URLs

- Current game: https://bothanout.github.io/play-preview/
- Rim Drop, frozen: https://bothanout.github.io/play-preview/rimdrop/
- Gust Grove, frozen: https://bothanout.github.io/play-preview/gustgrove/

## How it moves

- The root `index.html` is the current game. When a new game is ready, its build replaces `index.html` and the old game leaves the root.
- A game that was already sent to Simo keeps a frozen copy at `/<game>/` so the link he has never 404s. Nothing else goes in that folder.
- Each game's builds are also frozen one per file, `<game>/<Name>-v<n>.html`, so an older link opens the build it pointed at.

## Publishing a build

1. Build and verify the single self-contained HTML (file:// at phone size, no console errors).
2. `cp <build> <game>/<Name>-v<n>.html`, `cp <build> <game>/index.html`, `cp <build> index.html`.
3. Commit, push to `main`. Pages redeploys in about 30 seconds.
4. Check the public URL itself, not just the deploy: fetch it and load it in a browser at phone size.
5. Send the URL. Nothing else ships until Simo says he likes it.

The GitHub web uploader refuses these files ("we can't process that file"), so builds go up over git with the repo's deploy key, never through the browser.

## What is not here

Game source repos stay private and separate. Only the built, playable file is public, because a Pages link has to be public.
