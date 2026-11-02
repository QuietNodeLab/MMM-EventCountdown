# Package development

This is a standalone MagicMirror module. Keep all styles scoped to
.MMM-EventCountdown and use synthetic data in tests and screenshots.
Do not include personal configuration, account names, source-machine paths,
private history, credentials, or personal names in public artifacts.
Run npm test with Node 24. Runtime dependencies come from MagicMirror;
no npm install is needed for users. No external APIs are required.
Publishing, remote repository creation, announcements and deployment require
an explicit user request. Never access or change a production device.

## Shared Estrella project workflow and handoff

Follow the central [Estrella Project Development Standard](https://github.com/QuietNodeLab/estrella-project-standards/blob/main/PROJECT_STANDARD.md) for read-only discovery, minimal tested changes, rollback planning, verified deployment status, and project records. Preserve all repository-specific requirements in this file; the shared standard supplements rather than overrides stricter project safety, privacy, or authorization rules. If the private standards repository is inaccessible, follow these local rules and ask for the relevant standard rather than guessing.

At the end of each task (including partial or blocked work), output a concise **ESTRELLA PROJECT HANDOFF REPORT** in **one fenced Markdown code block** as the last part of the response. Include PROJECT, TASK, STATUS, SUMMARY, CHANGES, GIT (branch/commit/PR), TESTING (actual results), DEPLOYMENT (verified vs not deployed), PRESERVED, ISSUES, NEXT STEP, and APPROVAL NEEDED. Make it directly copyable to another ChatGPT/Codex chat. Never include secrets or imply unverified work succeeded.
