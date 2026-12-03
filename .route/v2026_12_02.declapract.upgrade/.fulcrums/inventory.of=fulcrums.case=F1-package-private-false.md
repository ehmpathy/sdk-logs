# F1: package.json `private` — the owner's opt-in

## .the fork

practice `provision-github.implicit-package-privacy` backfilled `"private": true`, since the key was absent. options:
- keep `true`: fails closed. npm refuses the next publish; the next provision apply makes the github repo private
- set `false`: npm publish works; the github repo stays public

## .taken

keep `true`, the practice's value, and put the opt-in to the owner. upstream `rule.forbid.fail-open-publicity` says the public opt-in belongs to the repo owner alone, never to a default or an agent on the owner's behalf. sdk-logs is public today only by omission: `main`'s wish read an absent key as public, so no one ever opted in. a robot that writes `false` repeats that omission under a new name.

an earlier pass set `false` on the evidence that sdk-logs publishes to npm. the evidence is strong, but the call is not mine.

## .rework

clean: one key. the owner's word `"private": false` is the whole change.

## .confidence

95% that the call belongs to the owner. the outcome (public or private) is the owner's to rule.

## .where

`package.json`. upstream record of the same choice: declapract-typescript-ehmpathy fulcrum F110.

## .verdict

ruled by the owner: sdk-logs is public in ehmpathy, published to npm. `package.json` declares `"private": false`.
