# F6: snapshots respell clock digits fullwidth, not mask them as `[timestamp]`

## .the fork

the human ordered the latent stamps fixed in-tree: "mask or format the fixtures, the way iso-time does with asAsciiDigits". source fixtures take `asAsciiDigits` directly. snapshots do not: a jest snapshot serializes the runtime value, so a fixture restored to ascii lands as an ascii clock in the `.snap`, which the hook refuses. iso-time has no snapshots, so its pattern stops short here. two cures:

- a. mask: replace each clock in the snapshot value with `[timestamp]` (the hook header's own example)
- b. format: respell each clock's digits fullwidth before the snapshot (`asFullwidthClocks`, the inverse of `asAsciiDigits`)

## .taken: b

- the snapshot keeps the exact value, legible, and round-trips through `asAsciiDigits`. a mask erases it, so a regression in the serialized stamp (e.g., a lost fraction, a zone shift) would pass the snapshot unseen
- one convention end to end: fullwidth in source, fullwidth in snapshots
- the helper is small (one regex, a deep walk) and carries its own unit tests (6 cases, round trip included)

## .rework: clean

swap `asFullwidthClocks({ of: x })` for a mask helper at 8 call sites in two test files, then `--resnap`. test-only, no ripple.

## .confidence: 85%

below 93% because "mask or format" left the choice open, and a reviewer may prefer the hook's own `[timestamp]` example for its plainness.

## .where

- `src/.test/asFullwidthClocks.ts` + `.test.ts`
- `src/domain.operations/outlets/cloudwatch/asCloudWatchLogEvents.test.ts`, `computeLogEventSize.test.ts`, and their snapshots

## .verdict

awaits human review.
