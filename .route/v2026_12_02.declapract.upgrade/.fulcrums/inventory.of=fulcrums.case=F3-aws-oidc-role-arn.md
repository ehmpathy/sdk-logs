# F3: aws oidc role arn in test.yml + publish.yml

## .the fork

the upgrade swaps the hardcoded `arn:aws:iam::805192865516:role/ehmpathy-demo-oidc` for `${{ vars.CREDS_CICD_AWS_PREP_OIDC_ROLE_ARN }}`. commit ca928f4 (#71) hardcoded it, because the repo var it used then was unset and publish failed on tag push. `.test.yml` skips aws auth when the input is empty, so an unset var drops cloudwatch creds and fails the acceptance tests. options:
- keep the var: matches the template; needs the repo var set
- restore the hardcoded arn: matches #71; works today

## .taken

restore the hardcoded arn in both files. the repo var could not be checked (`gh variable list` is not paved here), and #71 is direct evidence the var path failed before.

## .rework

clean: two lines. once a human sets `CREDS_CICD_AWS_PREP_OIDC_ROLE_ARN`, the template line can return.

## .confidence

85%. the var may exist under its new `PREP` name.

## .where

`.github/workflows/test.yml`, `.github/workflows/publish.yml`, applied in stone 3.3.

## .verdict

awaits human review.
