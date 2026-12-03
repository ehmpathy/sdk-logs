# S4: fix the latent stamps in-tree; runIf is a dream

## .said

stone 3.4 approved. the timestamp-check refusal on computeLogEventSize.test.ts and the cloudwatch snaps is a defect to fix in-tree (mask or format the fixtures, the way iso-time does with asAsciiDigits), not to leave. given.runIf skip on main is a separate defect: catch it as a dream. drive on to the pr.

## .settled

- 3.4 approved
- the stamps left in `computeLogEventSize.test.ts` and the cloudwatch snapshots are fixed in this branch, not deferred: mask or format the fixtures, after iso-time's `asAsciiDigits`
- `given.runIf` silent skip stays a dream
- drive on to the pr

## .landed

| where | what |
|---|---|
| cloudwatch test fixtures + snapshots | stamps masked or formatted |
| `.dream/2026_12_03.repair-latent-timestamp-stamps-in-cloudwatch-snapshots.dream.md` | retired, fixed in-tree |
| `.dream/2026_12_03.reseed-cloudwatch-acceptance-runif-failhide.dream.md` | kept |
