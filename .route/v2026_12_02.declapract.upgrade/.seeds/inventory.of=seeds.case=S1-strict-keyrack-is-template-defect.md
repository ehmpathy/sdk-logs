# S1: the 3.1 halt is a template defect, not a credential gate

## .said

your 3.1 block is no credential gate. iso-time.beav.feat-declapract-upgrade diagnosed the same halt today: the practice template tests-node jest.acceptance.prepare.ts:48 calls useKeyrack({ env: access, mode: "strict" }), which contradicts the practice own fulcrum F10 (strict only when awsAccountId is declared, issues 611/612), so strict demands role keys (OPENROUTER_API_KEY) no test reads. iso-time carries the local fix (its fulcrum F2: useKeyrack({ env: access })) and a reseed dream for the practice. outcome owed: the same local fix here under a fulcrum, unless this repo declares awsAccountId (then its strict is correct; say so), the suites run, and 3.1 driven on. withdraw the keyrack set ask.

## .settled

- the strict mode in `jest.acceptance.prepare.ts` is the defect; `useKeyrack` owns the mode choice
- strict is correct only where `declapract.use.yml` declares `awsAccountId`
- the keyrack set ask is withdrawn
- the upstream fix rides iso-time's reseed dream

## .landed

| where | what |
|---|---|
| `jest.acceptance.prepare.ts` | `useKeyrack({ env: access })` |
| `.fulcrums/…case=F4…` | fulcrum F4 |
| `3.1.repair.test.defects.yield.md` | D3 rewritten |
