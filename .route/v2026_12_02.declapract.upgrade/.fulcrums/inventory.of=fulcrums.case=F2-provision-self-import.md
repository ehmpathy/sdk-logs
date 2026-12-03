# F2: provision self-import of sdk-logs

## .the fork

the template `provision/github.repo/resources.ts` imports `genLogMethods` from `'sdk-logs'`. in this repo that is the package itself, which is not installed. `test:types` (TS2307) and `test:lint:deps` (depcheck) fail. options:
- add `sdk-logs` as a self devDependency (`link:.`): the declapract warn suggests it, but `link:.` needs a build of `dist` before provision runs
- import from the repo's own source: `'../../src'`
- revert to the prior inline log object

## .taken

import from `'../../src'`. same code, no build step, no self-dependency. the template's comment says the DAOs need a real sdk-logs logger, which the source export is.

## .rework

clean: one import line.

## .confidence

88%. `'@/src/...'` alias would also work under tsc; whether declastruct's loader honors tsconfig paths is unverified, so the relative path is the safer pick.

## .where

`provision/github.repo/resources.ts`, applied in stone 3.1.

## .verdict

awaits human review.
