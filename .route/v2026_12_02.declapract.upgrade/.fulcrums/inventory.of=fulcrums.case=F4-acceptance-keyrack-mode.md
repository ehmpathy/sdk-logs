# F4: acceptance keyrack mode

## .the fork

template `tests-node` ships `jest.acceptance.prepare.ts` with `useKeyrack({ env: access, mode: 'strict' })`. the explicit strict overrides `useKeyrack`'s own rule: strict only where `declapract.use.yml` declares `awsAccountId`. under strict, role keys no test reads (`OPENROUTER_API_KEY`, from the mechanic role keyrack) stop the run. options:
- keep strict: every host must fill role keys to run acceptance
- drop the explicit mode: `useKeyrack` picks strict for aws consumers, lenient for the rest

## .taken

`useKeyrack({ env: access })`. this repo declares no `awsAccountId` (`declapract.use.yml` has only `organizationName`, `projectName`), so lenient is the practice's own intended mode here. iso-time took the same fix (its F2).

## .rework

clean: one argument. the template reseed rides iso-time's dream `.dream/v2026_12_02.reseed.acceptance-prepare-strict-keyrack.md`; once upstream ships, the next upgrade restores the template line with no diff.

## .confidence

95%. the practice's own fulcrum and the iso-time diagnosis agree.

## .where

`jest.acceptance.prepare.ts:48`.

## .verdict

ruled by the human: take it.
