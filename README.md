# Project I.R.I.S

**Intelligent Responsive Interface System** is a local, private AI voice companion with an animated cyber-eye, built on a Seeed XIAO ESP32-S3 Sense.

The project page, with the build log and roadmap, is at **https://hicaleb808.github.io/project-iris/**

![I.R.I.S eye running in the laptop simulator](assets/iris_demo.gif)

## Status (Stage 1)

- The voice brain runs fully offline: Whisper → Llama 3.1 8B (Ollama) → Kokoro, with Piper as backup.
- It runs hands-free with "Hey Iris" / "Bye Iris", plus memory, timers, reminders, a calendar briefing and voice ID.
- The eye simulator (C++ / SDL2) runs the same code the ESP32 will run and follows every step of the conversation.
- No hardware has been bought yet.

## Updating the page

Everything that changes lives in `milestones.js`:

1. Add a new entry to the **top** of `MILESTONES`:
   ```js
   { date: "2026-12-10", tag: "eye", title: "Camera tracking", detail: "The pupil follows a hand waved in front of it." },
   ```
   Tags: `eye`, `brain`, `voice`, `skills`, `hardware`, `plan`, `tools`.
2. Change any `ROADMAP` step's `status` to `"done"`, `"partial"` or `"todo"`. The progress bar updates itself.
3. Set `LAST_UPDATED` to today's date.
4. Commit and push. GitHub Pages updates in about a minute.

## Site files

| File | What it is |
| --- | --- |
| `index.html` | Page layout and the text of each section |
| `style.css` | Styling |
| `app.js` | Builds the log and roadmap, and draws the animated eye |
| `milestones.js` | The build log and roadmap data, the only file to edit for updates |

---
Built by Caleb Yuen · Robotics Engineering, Arizona State University
