# World Dance and Synth Studio

Version 1. A browser based music synthesiser and dance tutor for learning world dance styles by ear and feel.

Live: https://ahsantheman55-blip.github.io/world-dance-synth-studio/

## What is inside

- Nine categories: eight world dance regions plus Open Freestyle and World Mashup, with 32 styles in total.
- Historian's Section with 24 landmark dances, browsable in Cross-Woven Global order (the default), By Century, or By Region. Each dance has a spoken history briefing, a step breakdown, and a playable dance.
- A live touch-screen synthesiser built only with the Web Audio API: five voices, eight melody pads (keys 1 to 8), four drum pads (keys Q, W, E, R), Scale-Lock, Chord Mode, and an optional XY expression pad.
- A style groove sequencer that follows each style's tempo, time signature and groove.
- Dance Tutor with beat-locked spoken cues, an automatic difficulty ramp, Freestyle Mode, and random surprises.
- Fourteen tunable sliders, saved in localStorage.
- Optional Mirror Mode with a front camera mirror and a Party Beat and Move Display.

## Files

- index.html: page structure
- styles.css: high-contrast layout
- data-world.js: regions and styles
- data-history.js: historical dances
- synth-engine.js: Web Audio synthesiser and sequencer
- app.js: interface logic, speech, modes and shortcuts

## Keyboard shortcuts

Space plays or pauses. D toggles the Dance Tutor. F toggles Freestyle Mode. U triggers a surprise. M toggles Mirror Mode. N moves to the next style. H speaks the history briefing. 1 to 8 play melody pads. Q, W, E and R play drum pads.

## Known limits

Tested in desktop headless Chrome only. Untested on a physical iPhone or iPad with VoiceOver, and untested on a Pixel 11 with TalkBack. Not yet checked by ear.
