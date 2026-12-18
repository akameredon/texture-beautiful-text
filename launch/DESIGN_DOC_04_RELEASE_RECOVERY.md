# Design Doc 04 — Release, Rollback & Incident Recovery

**Status:** Proposed; rollback procedure documented, automation and rehearsal pending.  
**DRI:** Release lead (human assignment required).  
**Review gate:** Before 1% canary.

## Deployment model
Protected preview is the dogfood environment. Production remains unchanged. For percentage rollout, use a verified edge cohort mechanism; Vercel deployment state alone does not implement 1/5/25/100 percent traffic splits.

## Rollback preconditions
Before release, query deployment inventory and verify:
- exact current production deployment and aliases;
- a distinct previous READY production deployment eligible for rollback;
- immutable commit/deployment IDs;
- smoke tests and operator access;
- rollback command/action tested in a non-production rehearsal where possible.

At the last review, inventory returned only one production-target deployment, marked rollback candidate. This is not sufficient proof of a distinct previous rollback target. Re-query before any production change.

## Automated halt/rollback
Implement automation only after a named operator and secure, least-privilege deployment credential are configured in protected CI. Never put tokens in source, logs or browser code. Require protected environment approval. Workflow: evaluate thresholds → freeze cohort → disable feature flag → rollback only to verified deployment → verify aliases → synthetic smoke → notify on-call → record audit.

No credentials or rollback automation are configured/claimed by this document. Do not deploy production from this workflow.

## SEV runbook
1. Declare severity and incident commander.
2. Freeze all rollout progression.
3. Disable affected capability.
4. If core journey or release regression persists, rollback exact verified deployment.
5. Verify editor load, text entry, preview and PNG export.
6. Communicate status; preserve deployment, commit and telemetry evidence.
7. Recover, then complete post-incident review and corrective actions.

## Migration policy
No database exists. If introduced, require expand/contract migrations, backward-compatible dual-read/dual-write only where necessary, backup/restore rehearsal and data integrity verification. Never couple irreversible schema change to a frontend promotion.

## Acceptance
A distinct rollback target is verified; protected workflow is reviewed; secrets are configured by owner; rollback drill succeeds; alias and smoke verification pass; incident notification acknowledged by primary and backup.
