# F5: is D2 a practice bug, or the practice's design?

## .the fork

`implicit-package-privacy` backfills `"private": true` where the key is absent. options:
- **design**: the practice fails closed on purpose; the owner owes `"private": false` to publish
- **practice bug**: for useCase `npm-package`, a backfill that blocks publish is a defect

## .taken

design. upstream fulcrum F110 (`.behavior/v2026_09_29.fix-absorb-recent-upgrade-reports/.fulcrums/…F110…`) weighed this exact cost: every `npm-package` adopter that omits the key gains `true`, so its next publish refuses. its wisher ruled `true`, and `rule.forbid.fail-open-publicity` forbids a practice to declare `false` for an adopter. a reseed would relitigate a settled choice.

a first pass took "practice bug" at 75% and caught a reseed dream, before the gh search surfaced F110. the dream is deleted.

## .rework

clean: a classification label.

## .confidence

95%: the upstream record names this repo's exact case.

## .where

`3.2.reflect.test.defects.yield.md`, D2.

## .verdict

withdrawn as a practice bug; D2 is the practice's design, and the opt-in is F1.
