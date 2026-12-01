# Implementation notes and verified constraints

## Source study
The report describes ten vertical films, 22 minutes 40 seconds of picture and 458 indexed edits/visual beats. The report's 458 is not the JPG count. The source audio was decoded for signal level/duration but not auditioned or reliably transcribed; no subtitle stream was supplied.

## Google AI Studio
Build Mode documentation: https://ai.google.dev/gemini-api/docs/aistudio-build-mode. Re-check current product behaviour and account capabilities before implementation.

## Video generation caution
Do not assume old Veo preview IDs or endpoints still work. Verify the currently supported video-generation model, API, region, billing, quotas and reference-image support for this account. Keep a provider adapter so the model can change without rewriting the storyboard workflow.

## Docs
- https://ai.google.dev/api/files
- https://ai.google.dev/gemini-api/docs/video
- https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-text
- https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate

Never claim a generated clip or final MP4 exists until the file is produced and verified.
