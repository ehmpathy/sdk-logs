# inventory of fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| F1 | the public opt-in `"private": false` is the owner's call | clean | ruled by the owner: public | 95% |
| F2 | provision imports sdk-logs from its own `src`, not the `sdk-logs` package | clean | applied, awaits human review | 88% |
| F3 | restore the hardcoded aws oidc role arn in test.yml + publish.yml | clean | applied, awaits human review | 85% |
| F4 | acceptance prepare lets `useKeyrack` pick the mode, not a hardcoded strict | clean | applied, ruled by human | 95% |
| F5 | D2 is the practice's design (upstream F110), not a practice bug | clean | settled by upstream record | 95% |
| F6 | snapshots respell clock digits fullwidth, not mask them as `[timestamp]` | clean | applied, awaits human review | 85% |
