# Google AI Studio Build Mode — Full Implementation Prompt

Build a production-ready full-stack web app named **Paper Stage — AI Motion Graphics Studio** using this repository as source of truth. Read README, AGENT_SYSTEM_PROMPT.md, the original skill handoff, six reference files, PDF and HTML report before implementing. Preserve the source study intact.

## Goal
User enters an Urdu, Roman Urdu or English topic/script. App performs research and claim validation → script → phrase-level breakdown → storyboard → asset selection → reference-guided clip generation → QC → voiceover/edit assembly → verified MP4 export.

## Source fidelity
- Keep all `reference-study/` files intact.
- Preserve evidence and confidence distinctions. Source audio was not auditioned and no trustworthy speech transcription was obtained; never infer exact dialogue, music, SFX or word timing from reference videos.
- The 458 figure means indexed edits/visual beats, not JPG count. Count assets from manifest.
- Separate source findings from creative suggestions.

## App sections
1. Project brief: topic/script, language, audience, platform, duration, aspect ratio, narration status, style intensity, notes.
2. Research/script: sourced claims, verification, hook, editor, approve/revise.
3. Beat map: connected phrase segmentation, narration cue, estimated/actual duration, one visual relationship per beat.
4. Storyboard: composition, objects, fixed anchors, camera, lighting, palette, typography, animation sequence, transitions, source recipe.
5. Reference library: 10 MP4s and image plates, thumbnails, metadata, selection. Importing repo does not prove media was analysed.
6. Generation queue: scene jobs, provider/model, prompt, reference assets, status, retries, costs/quotas where known, output.
7. QC: continuity/count/phone-size/audio sync checks, defects and approval.
8. Timeline/export: clips, narration, music/SFX, captions, transitions, settings, final MP4.

## Agent behaviour
Implement approval gates from AGENT_SYSTEM_PROMPT.md. Autonomous production may use one approval for the whole plan, with progress/cancel. Do not generate before approval unless user explicitly waives gates.

## Google services
Use current supported Gemini API for reasoning and structured outputs. Verify actual API/model availability at implementation time. Video generation must use a provider adapter; do not hard-code retired Veo preview IDs. Check account, region, duration, aspect ratio and reference capabilities. If only Vertex/Google Cloud route is available, explain project, billing, region and credentials. Keep secrets server-side in AI Studio Secrets/environment. Never expose keys in browser or Git. If generation unavailable, keep planning functional and offer prompts instead of faking a video.

## Media
Build asset manifest/preview for reference-study/media and plates. Process selected MP4s through supported file/video workflow; poll processing state, sample timestamps and record what was inspected. Do not send every asset blindly. Show size/format/upload errors.

## Rendering/export
Use server-side FFmpeg only after verifying binary availability. If unavailable, document Cloud Run/container worker. Normalize clips, order, add approved narration/captions/transitions. Keep text/diagrams/numbers editable overlays. Verify file, duration, resolution, fps, audio and order before download.

## Engineering
React frontend, Node server, typed schemas for Script, Beat, StoryboardScene, AssetReference, GenerationJob, QCReport and ExportJob. Persist project state; JSON import/export. Long-job polling, retries, rate limits and partial failures. Validate uploads and filenames. Accessible mobile UI, progress, costs/quotas and errors. Tests for schemas, order, file validation and export verification. .env.example contains variable names only.

## Implementation order
Inspect repository and plan; build brief/script/beat/storyboard and persistence; implement Gemini structured reasoning; build reference browser and deliberate video ingestion; implement currently supported video provider; implement QC/assembly; run tests. Never label incomplete features complete.

## Acceptance
User can create project, approve fact-checked script, edit phrase storyboard, select real references, generate only with supported provider, review continuity, add narration, assemble/verify MP4 and download. If API/FFmpeg unavailable, explain blocker while upstream planning still works.
