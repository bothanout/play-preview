# play-preview

The one preview page for games built for Simo. Whatever sits at the root is the game he is testing right now, playable in the browser, nothing to download.

**Rule: one preview site, one game at the root.**
- The root is the game currently under test, and nothing else.
- A game that was already sent to him stays frozen at its own path, so a link he has never 404s.
- No folder per game. No listing page at the root. No second Pages repo.

## URLs

- Current game: https://bothanout.github.io/play-preview/
- Cider Catch, frozen: https://bothanout.github.io/play-preview/cidercatch/
- Rim Drop, frozen: https://bothanout.github.io/play-preview/rimdrop/
- Gust Grove, frozen: https://bothanout.github.io/play-preview/gustgrove/

## Publishing a build

1. Build and verify the single self-contained HTML (file:// at phone size, no console errors).
2. If the game is already frozen at its own path, add this build beside it as `<game>/<Name>-v<n>.html`.
3. Replace the root `index.html` with the new build, byte for byte.
4. Commit, push to `main`. Pages redeploys in about 30 seconds.
5. Check the public URL itself, not the deploy: fetch it, compare bytes, and load it in a browser at phone size.
6. Send the URL. Nothing else ships until Simo says he likes it.

The GitHub web uploader refuses these files ("we can't process that file"), so builds go up over git with the repo's deploy key, never through the browser.

## What is not here

Game source repos stay private and separate. Only the built, playable file is public, because a Pages link has to be public.
