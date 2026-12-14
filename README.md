# play-preview

The one and only preview page for games built for Simo. Every game is played from here, in the browser, with nothing to download.

**Rule: exactly one preview site. This one.** No new Pages repos, no second preview site per game.

## URLs

- Index of games: https://bothanout.github.io/play-preview/
- A game: https://bothanout.github.io/play-preview/`<game>`/

## Layout

```
index.html                 index of games (edit the card list when a game is added)
<game>/index.html          the newest build of that game
<game>/<Name>-v<n>.html    every build, frozen, never overwritten
```

`<game>/index.html` is always the newest build, so the link already sent still works after an update. Older builds keep their own file, so a link someone saved earlier opens the build it pointed at.

## Publishing a build

1. Build and verify the single self-contained HTML (file:// at phone size, no console errors).
2. `cp <build> <game>/<Name>-v<n>.html` and `cp <build> <game>/index.html`.
3. Commit, push to `main`. Pages redeploys in about 30 seconds.
4. Check the public URL itself, not just the deploy: fetch it and load it in a browser at phone size.
5. Send the URL. Nothing else ships until Simo says he likes it.

The GitHub web uploader refuses these files ("we can't process that file"), so builds go up over git with the repo's deploy key, never through the browser.

## What is not here

Game source repos stay private and separate. Only the built, playable file is public, because a Pages link has to be public.
