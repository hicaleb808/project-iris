/*
  PROJECT I.R.I.S — DEVLOG
  ------------------------
  To log progress, add a new entry at the TOP of this list and push.
  tag options: "eye", "brain", "voice", "skills", "hardware", "plan", "tools"
*/
window.LAST_UPDATED = "2026-12-05";

window.MILESTONES = [
  { date: "2026-12-04", tag: "hardware", title: "Head layout planned",
    detail: "Camera centred above the eye on a 75 mm OV2640 ribbon with a 68° lens, the XIAO hidden behind the OLED with USB-C facing down, and the Wi-Fi antenna at the top, away from metal." },
  { date: "2026-12-04", tag: "voice", title: "Voice ID and guest mode",
    detail: "I.R.I.S matches every sentence against its owner's voiceprint, fully on-device. Guests still get general answers and timers, but the model never sees the calendar, memory or reminders." },
  { date: "2026-12-04", tag: "voice", title: "\"Iris, stop\"",
    detail: "A small Whisper model listens over I.R.I.S's own voice and cuts her off mid-sentence." },
  { date: "2026-12-04", tag: "voice", title: "Audio fixes",
    detail: "One sound stream instead of one per sentence, a short lead-in, and a keep-awake signal so HDMI monitor speakers stop clipping the first words." },
  { date: "2026-12-01", tag: "skills", title: "Google Calendar (read-only)",
    detail: "Daily briefing on the first wake, a chime 15 min before events, and answers to \"What's on today?\" and \"Am I free at 3?\"." },
  { date: "2026-12-01", tag: "brain", title: "Faster replies",
    detail: "Model kept loaded on the GPU, shorter end-of-speech wait, and the next sentence is voiced while the current one plays." },
  { date: "2026-12-01", tag: "tools", title: "One-click launch and desktop icon",
    detail: "A launcher starts Ollama, the brain and the eye together; the eye can open fullscreen, and ESC closes everything." },
  { date: "2026-12-01", tag: "brain", title: "Made-up facts fixed",
    detail: "New personality rule against inventing names, plans or schedules, plus a filter that blocks auto-saved facts the user never said." },
  { date: "2026-12-01", tag: "voice", title: "Kokoro voice",
    detail: "Bella (af_bella) via Kokoro is the default voice, with Piper Alba as the automatic backup." },
  { date: "2026-11-30", tag: "brain", title: "Personality, logging and feedback",
    detail: "\"Good answer, Iris\" saves a style example, \"Bad answer, Iris\" asks for a correction, and an export script builds a fine-tuning dataset." },
  { date: "2026-11-30", tag: "skills", title: "Built-in skills",
    detail: "Exact, instant answers from code for time, date, timers, reminders, math and unit conversions, with a chime when something is due." },
  { date: "2026-11-30", tag: "brain", title: "Long-term memory",
    detail: "\"Remember that…\" and \"Forget…\", plus automatic fact-picking after each conversation." },
  { date: "2026-11-30", tag: "eye", title: "Standby, wake and sleep animation (v1.8)",
    detail: "Boots to a standby screen; \"Hey Iris\" plays the reveal and \"Bye Iris\" plays it backwards." },
  { date: "2026-11-30", tag: "voice", title: "Hands-free wake word",
    detail: "\"Hey Iris\" wakes it, it keeps listening after each answer, and \"Bye Iris\" or a minute of silence puts it to sleep." },
  { date: "2026-11-30", tag: "eye", title: "Eye connected to the brain (v1.7)",
    detail: "The simulator follows the conversation over a local link: LISTENING, THINKING, and TALK pulsing with the real voice." },
  { date: "2026-11-30", tag: "brain", title: "Voice brain working (brain v0.1)",
    detail: "Whisper speech-to-text → Llama 3.1 8B via Ollama → Piper voice, fully local on an RTX 4080 laptop." },
  { date: "2026-11-29", tag: "eye", title: "Eye v1.6: new pupil",
    detail: "Amber core inside cyan lens rings." },
  { date: "2026-11-29", tag: "eye", title: "Eye v1.4: HUD wake-up",
    detail: "Chevrons lock on, spokes flare, rings expand and a radar sweep reveals the iris: \"IRIS ONLINE\"." },
  { date: "2026-11-29", tag: "tools", title: "Laptop simulator v1.3",
    detail: "The ESP32 eye code running in a desktop window (C++ / SDL2) with a high-res mode and a mic-driven talking pulse." },
  { date: "2026-11-27", tag: "eye", title: "Talking pulse (eye v1.1)",
    detail: "Ring, halo and core swell with voice loudness." },
  { date: "2026-11-26", tag: "eye", title: "Named I.R.I.S (eye v1.0)",
    detail: "Intelligent Responsive Interface System, with its first boot animation." },
  { date: "2026-11-25", tag: "plan", title: "Stage 1 plan and parts",
    detail: "XIAO ESP32-S3 Sense, Waveshare 1.5\" RGB OLED and an NS4168 I2S amp with speaker." },
  { date: "2026-11-23", tag: "eye", title: "First eye animation",
    detail: "Idle, scan, lock, four palettes and glitches on an SSD1351 OLED driver." }
];

/* Build order. status: "done" | "partial" | "todo". Edit the note as things change. */
window.ROADMAP = [
  { step: 1, title: "Eye on the screen", status: "partial", note: "Runs in the simulator; waiting on hardware" },
  { step: 2, title: "Camera tracking", status: "todo", note: "Pupil follows motion from the camera" },
  { step: 3, title: "Speaker test", status: "todo", note: "Clean audio through the NS4168 amp" },
  { step: 4, title: "Mic test", status: "todo", note: "Clear recording from the onboard PDM mic" },
  { step: 5, title: "Server echo", status: "todo", note: "WebSocket round-trip between device and desktop" },
  { step: 6, title: "Full brain", status: "done", note: "Whisper → Llama 3.1 → Kokoro working from the laptop mic" },
  { step: 7, title: "Wake word", status: "partial", note: "\"Hey Iris\" works on the laptop; on-device ESP-SR next" },
  { step: 8, title: "Vision question", status: "todo", note: "\"What am I holding?\" from a camera snapshot" },
  { step: 9, title: "Polish", status: "partial", note: "Talking pulse done; error states and reconnect next" },
  { step: 10, title: "Decide what I.R.I.S becomes", status: "todo", note: "Standalone companion or cyberdeck module" }
];
