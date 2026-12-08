---
name: Stage Screenshots
description: Recapture the 24 Omnora project screenshots from stage.omnora.com into public/assets/images/projects/omnora-authoring/ (WebP masters, thumbs, AVIF twins, metadata dims). Use when asked to refresh project screenshots from the stage site.
---

# Stage screenshots (stage.omnora.com)

Recapture all 24 frames listed in `src/constants/projects.ts`
(`PROJECT_SCREENSHOT_PATHS`) from the Omnora stage app and replace the
files in `public/assets/images/projects/omnora-authoring/` in place.

## Rules

- Credentials come from env vars only (`STAGE_EMAIL`, `STAGE_PASSWORD`
  supplied by the user in the task). Never write them into files, shell
  history files in the repo, or commits. Throwaway capture scripts live
  in the repo root (ESM module resolution) and are deleted afterwards;
  storage state goes to the OS temp dir, never into the repo.
- Capture viewport 1728×910, `deviceScaleFactor: 2` (3456×1820), the
  same as existing masters.
- Read `docs/product/SITE_SPECIFICATION.md` §11/§21 first if unsure
  about gallery/preview constraints.

## Route map (verified by exploration)

| File                             | How to reach it                                                                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `login.webp`                     | Fresh context (no storage), goto `/login`, wait ~4.5s                                                                                     |
| `authoring-home.webp`            | `/create` (Start), dismiss “Got it” modal if shown                                                                                        |
| `videohub.webp`                  | `/explore`                                                                                                                                |
| `interviews.webp`                | `/interviews`                                                                                                                             |
| `interview-welcome.webp`         | `/interviews` → click row **Start** pill (x≈1530, y≈294 at 1728 CSS px; sidebar “Start” link is a decoy)                                  |
| `recycle-bin.webp`               | `/manage/presentations` → click “Recycle bin” tab                                                                                         |
| `media-library.webp`             | `/manage/assets`                                                                                                                          |
| `brand-kit.webp`                 | `/brand-kit`                                                                                                                              |
| `security-profiles.webp`         | `/manage/security` (or Administration submenu)                                                                                            |
| `account-settings.webp`          | `/user?product=authoring-tool`                                                                                                            |
| `notifications.webp`             | `/user?product=authoring-tool&tab=Notifications`                                                                                          |
| `screen-recorder.webp`           | `/create` → New video → **Screen** (Classic selected by default)                                                                          |
| `video-recorder-settings.webp`   | Recorder page → **Video recording** tab, no fake media (mic-error card like originals)                                                    |
| `video-recorder-background.webp` | Same, with fake-media launch args (`--use-fake-device-for-media-stream --use-fake-ui-for-media-stream`), then **Background** tab          |
| `slides-avatar-upload.webp`      | New video → **Slides** → **Switch to classic flow** (“Dub your slides with an avatar” dropzone)                                           |
| `video-editor.webp`              | Open a draft with slides (`/presentations/<id>/editor`, wait ~18s) → click speaker chip in timeline (e.g. “Fredo”) → Video settings panel |
| `scene-layouts.webp`             | Same editor, scene selected → Scene settings panel (dismiss “What’s new” popup by clicking canvas first)                                  |
| `slide-editing.webp`             | Same editor → click the slide element on canvas → Edit slide panel                                                                        |
| `avatar-selection.webp`          | Video settings → click speaker avatar thumbnail in Speaker row → Avatar modal                                                             |
| `ai-quiz.webp`                   | Editor → Interaction → **Advanced AI creation** (richer modal than Quick)                                                                 |
| `quiz.webp`                      | Editor → Interaction → **Quiz** card (adds a quiz scene to the draft — stage test drafts only)                                            |
| `video-player.webp`              | `/presentations/<id>` (non-draft)                                                                                                         |
| `lms-settings.webp`              | Player → **LMS** button (`?share=lms`)                                                                                                    |
| `player-controls.webp`           | Player → **Player controls** (scroll it into view first)                                                                                  |

Good draft for editor shots: a draft whose scene contains an avatar +
slide (e.g. “Untitled draft” with Fredo speaker + INDUSTRY slide).
Editor takes ~15–18s to load (“Loading your project”) — wait generously,
dismiss the editor “What’s new” card by clicking the canvas.

## Selectors that work

- Menu items have subtitles: match `trim() === text` OR
  `trim().startsWith(text + "\n")`. Exact-only matching misses them;
  bare `startsWith(text)` hits decoys (Sidebar “Start” link, VideoHub).
- “Got it” modal on `/create`: dismiss via role button `/^Got it$/i`.
- Sessions expire: if redirects land on `/login`, re-login by filling
  `input[name="email"]` / `input[name="password"]` and submit button,
  then save fresh storage state to temp.

## Conversion pipeline (after capturing PNGs to a temp dir)

1. Masters: `cwebp -q 88 -m 6 <name>.png -o public/assets/images/projects/omnora-authoring/<name>.webp`
2. Dimensions: `ffprobe` each WebP and update `width`/`height` in
   `src/constants/projects.ts` (uniform 3456×1820 at the capture size above).
3. Thumbs: `ffmpeg -i <name>.webp -c:v libsvtav1 -crf 35 -preset 6 -vf scale=480:-2 …/thumbs/<name>.avif`
4. AVIF twins: `ffmpeg -i <name>.webp -c:v libsvtav1 -crf 30 -preset 6 …/<name>.avif`
   (`npm run check:assets` verifies every twin exists.)
5. Build a contact sheet (ffmpeg tile 4×3 per sheet) and visually
   review every frame before finishing; fix/re-capture bad frames.
6. Run `npm run check:assets && npm run check:budgets` and the site
   e2e preview tests.

## Pitfalls

- Fake-media launch args change the recorder UI (tabs appear, fake
  camera test pattern). Use them only for `video-recorder-background`.
- Editor “What’s new” overlay blocks the canvas — dismiss before
  clicking slides/speaker.
- Adding a manual quiz mutates the test draft (adds a scene). Use a
  throwaway/stage draft only.
