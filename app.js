// World Dance and Synth Studio: application logic.
(function () {
  "use strict";

  var synth = window.WDSSSynth;
  var world = window.WDSS_WORLD;
  var historyData = window.WDSS_HISTORY;

  var STORE_KEY = "wdss-sliders-v1";
  var PREF_KEY = "wdss-prefs-v1";

  var SLIDERS = [
    { id: "masterVolume", label: "Master volume", min: 0, max: 100, step: 1, def: 80 },
    { id: "grooveVolume", label: "Backing groove volume", min: 0, max: 100, step: 1, def: 70 },
    { id: "synthVolume", label: "Touch synth volume", min: 0, max: 100, step: 1, def: 80 },
    { id: "tutorVolume", label: "Dance tutor volume", min: 0, max: 100, step: 1, def: 90 },
    { id: "bpm", label: "Tempo BPM", min: 50, max: 170, step: 1, def: 110 },
    { id: "swing", label: "Swing feel", min: 0, max: 100, step: 1, def: 0 },
    { id: "filterBrightness", label: "Synth filter brightness", min: 0, max: 100, step: 1, def: 60 },
    { id: "reverb", label: "Synth reverb", min: 0, max: 100, step: 1, def: 25 },
    { id: "startDifficulty", label: "Starting difficulty", min: 1, max: 10, step: 1, def: 2 },
    { id: "peakDifficulty", label: "Peak difficulty", min: 1, max: 10, step: 1, def: 8 },
    { id: "rampSpeed", label: "Ramp speed", min: 1, max: 10, step: 1, def: 4 },
    { id: "surpriseFrequency", label: "Random surprise frequency", min: 0, max: 100, step: 1, def: 20 },
    { id: "speechRate", label: "Speech rate", min: 0.6, max: 1.6, step: 0.05, def: 1 },
    { id: "speechPitch", label: "Speech pitch", min: 0.7, max: 1.3, step: 0.05, def: 1 }
  ];

  var values = {};
  var prefs = { voiceURI: "", regions: null };

  function loadStore() {
    SLIDERS.forEach(function (s) { values[s.id] = s.def; });
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        SLIDERS.forEach(function (s) {
          var v = Number(saved[s.id]);
          if (isFinite(v)) values[s.id] = Math.max(s.min, Math.min(s.max, v));
        });
      }
      var p = localStorage.getItem(PREF_KEY);
      if (p) prefs = Object.assign(prefs, JSON.parse(p));
    } catch (e) { /* storage unavailable */ }
  }

  function saveSliders() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(values)); } catch (e) { /* ignore */ }
  }
  function savePrefs() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
  }

  function $(id) { return document.getElementById(id); }

  var statusEl = $("status");
  function announce(text) {
    statusEl.textContent = "";
    setTimeout(function () { statusEl.textContent = text; }, 30);
  }

  // Speech
  var speechOK = "speechSynthesis" in window;
  var voices = [];
  function refreshVoices() {
    if (!speechOK) return;
    voices = window.speechSynthesis.getVoices() || [];
    var sel = $("voice-select");
    if (!sel) return;
    var prev = prefs.voiceURI;
    sel.innerHTML = "";
    var auto = document.createElement("option");
    auto.value = "";
    auto.textContent = "Automatic British English voice";
    sel.appendChild(auto);
    voices.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v.voiceURI;
      o.textContent = v.name + ", " + v.lang;
      sel.appendChild(o);
    });
    sel.value = prev || "";
  }

  function pickVoice() {
    if (!voices.length) return null;
    if (prefs.voiceURI) {
      var chosen = voices.filter(function (v) { return v.voiceURI === prefs.voiceURI; })[0];
      if (chosen) return chosen;
    }
    return voices.filter(function (v) { return /^en[-_]GB/i.test(v.lang); })[0] ||
      voices.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }

  function speak(text, interrupt) {
    if (!speechOK || !text) return;
    if (values.tutorVolume <= 0) return;
    if (interrupt) window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB";
    u.rate = values.speechRate;
    u.pitch = values.speechPitch;
    u.volume = values.tutorVolume / 100;
    window.speechSynthesis.speak(u);
  }

  function stopSpeaking() {
    if (speechOK) window.speechSynthesis.cancel();
  }

  // State
  var currentStyle = world.allStyles[0];
  var currentHistorical = null;
  var tutorOn = true;
  var freestyleOn = false;
  var difficulty = values.startDifficulty;
  var barsSinceRamp = 0;
  var lastBar = -1;
  var beatInPhrase = 0;
  var reverseDir = false;
  var cueOverrideUntilBar = 0;
  var surpriseActive = null;
  var enabledRegions = {};

  function levelName(d) {
    if (d <= 3) return "beginner";
    if (d <= 6) return "intermediate";
    return "advanced";
  }

  function beatsPerBar(sig) { return sig === "4/4" ? 4 : 3; }

  function updateNowPlaying() {
    var region = currentStyle.historical ? currentStyle.region + ", historical" : currentStyle.region;
    $("now-playing").textContent = "Current style: " + currentStyle.name + ", " + region + ". " + currentStyle.timeSig + " at " + Math.round(synth.getBpm()) + " BPM.";
    $("difficulty-readout").textContent = "Difficulty: " + difficulty + ", " + levelName(difficulty) + " level.";
  }

  function applyAudioSettings() {
    synth.setSetting("masterVolume", values.masterVolume / 100);
    synth.setSetting("grooveVolume", values.grooveVolume / 100);
    synth.setSetting("synthVolume", values.synthVolume / 100);
    synth.setSetting("filterBrightness", values.filterBrightness / 100);
    synth.setSetting("reverb", values.reverb / 100);
    synth.setSetting("swing", values.swing / 100);
    synth.setBpm(values.bpm);
  }

  function selectStyle(style, announceIt) {
    currentStyle = style;
    currentHistorical = style.historical ? style : null;
    synth.setStyle(style);
    values.bpm = Math.max(50, Math.min(170, style.bpm));
    var bpmInput = $("slider-bpm");
    if (bpmInput) { bpmInput.value = values.bpm; updateSliderText(SLIDERS[4]); }
    synth.setBpm(values.bpm);
    saveSliders();
    beatInPhrase = 0;
    reverseDir = false;
    updateNowPlaying();
    refreshPadLabels();
    if (announceIt) announce("Selected " + style.name + ".");
  }

  // Sliders
  function updateSliderText(s) {
    var out = $("out-" + s.id);
    if (out) out.textContent = String(values[s.id]);
    var input = $("slider-" + s.id);
    if (input) input.setAttribute("aria-valuetext", s.label + " " + values[s.id]);
  }

  function buildSliders() {
    var grid = $("slider-grid");
    SLIDERS.forEach(function (s) {
      var item = document.createElement("div");
      item.className = "slider-item";
      var label = document.createElement("label");
      label.htmlFor = "slider-" + s.id;
      label.appendChild(document.createTextNode(s.label + ": "));
      var out = document.createElement("output");
      out.id = "out-" + s.id;
      out.setAttribute("for", "slider-" + s.id);
      label.appendChild(out);
      var input = document.createElement("input");
      input.type = "range";
      input.id = "slider-" + s.id;
      input.min = s.min; input.max = s.max; input.step = s.step;
      input.value = values[s.id];
      input.addEventListener("input", function () {
        values[s.id] = Number(input.value);
        updateSliderText(s);
        onSliderChange(s.id);
        saveSliders();
      });
      item.appendChild(label);
      item.appendChild(input);
      grid.appendChild(item);
      updateSliderText(s);
    });
  }

  function onSliderChange(id) {
    applyAudioSettings();
    if (id === "startDifficulty" && !synth.isPlaying()) {
      difficulty = values.startDifficulty;
    }
    if (id === "bpm" || id === "startDifficulty" || id === "peakDifficulty") updateNowPlaying();
  }

  function resetSliders() {
    SLIDERS.forEach(function (s) {
      values[s.id] = s.def;
      var input = $("slider-" + s.id);
      if (input) input.value = s.def;
      updateSliderText(s);
    });
    values.bpm = Math.max(50, Math.min(170, currentStyle.bpm));
    $("slider-bpm").value = values.bpm;
    updateSliderText(SLIDERS[4]);
    difficulty = values.startDifficulty;
    applyAudioSettings();
    saveSliders();
    updateNowPlaying();
    announce("All sliders reset to defaults.");
  }

  // Synth UI
  function buildVoices() {
    var row = $("voice-row");
    synth.voices.forEach(function (v, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.id = "voice-" + v.id;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", i === 0 ? "true" : "false");
      b.textContent = v.name;
      b.addEventListener("click", function () {
        synth.setVoice(v.id);
        Array.prototype.forEach.call(row.children, function (c) { c.setAttribute("aria-checked", "false"); });
        b.setAttribute("aria-checked", "true");
        announce("Synth voice: " + v.name + ".");
      });
      row.appendChild(b);
    });
  }

  var NOTE_NAMES = ["C", "C sharp", "D", "E flat", "E", "F", "F sharp", "G", "A flat", "A", "B flat", "B"];
  function noteName(m) { return NOTE_NAMES[((m % 12) + 12) % 12]; }

  function padMidi(index) {
    var scale = currentStyle.scale || [0, 2, 4, 5, 7, 9, 11];
    var root = (currentStyle.rootMidi || 50) + 12;
    if (synth.getScaleLock()) {
      var n = scale.length;
      return root + Math.floor(index / n) * 12 + scale[index % n];
    }
    return root + [0, 2, 4, 5, 7, 9, 11, 12][index];
  }

  function refreshPadLabels() {
    for (var i = 0; i < 8; i++) {
      var b = $("pad-" + (i + 1));
      if (b) b.textContent = "Pad " + (i + 1) + ", " + noteName(padMidi(i));
    }
  }

  function flash(el) {
    if (!el) return;
    el.classList.add("active");
    setTimeout(function () { el.classList.remove("active"); }, 150);
  }

  function buildPads() {
    var mel = $("melody-pads");
    for (var i = 0; i < 8; i++) {
      (function (i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pad";
        b.id = "pad-" + (i + 1);
        b.addEventListener("pointerdown", function (e) { e.preventDefault(); triggerPad(i); });
        b.addEventListener("click", function (e) { if (e.detail === 0) triggerPad(i); });
        mel.appendChild(b);
      })(i);
    }
    var dr = $("drum-pads");
    var keys = ["Q", "W", "E", "R"];
    synth.drumPads.forEach(function (d, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pad";
      b.id = "drum-" + i;
      b.textContent = d.name + ", key " + keys[i];
      b.addEventListener("pointerdown", function (e) { e.preventDefault(); triggerDrum(i); });
      b.addEventListener("click", function (e) { if (e.detail === 0) triggerDrum(i); });
      dr.appendChild(b);
    });
    refreshPadLabels();
  }

  function triggerPad(i) {
    synth.playPad(i);
    flash($("pad-" + (i + 1)));
  }
  function triggerDrum(i) {
    synth.playDrumPad(i);
    flash($("drum-" + i));
  }

  function buildXY() {
    var pad = $("xy-pad");
    function setFromEvent(e) {
      var r = pad.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = 1 - (e.clientY - r.top) / r.height;
      applyXY(x, y);
    }
    var down = false;
    pad.addEventListener("pointerdown", function (e) { down = true; synth.init(); setFromEvent(e); if (pad.setPointerCapture) pad.setPointerCapture(e.pointerId); });
    pad.addEventListener("pointermove", function (e) { if (down) setFromEvent(e); });
    pad.addEventListener("pointerup", function () { down = false; });
    pad.addEventListener("pointercancel", function () { down = false; });
    pad.addEventListener("keydown", function (e) {
      var p = synth.getXY();
      var handled = true;
      if (e.key === "ArrowRight") p.x += 0.05;
      else if (e.key === "ArrowLeft") p.x -= 0.05;
      else if (e.key === "ArrowUp") p.y += 0.05;
      else if (e.key === "ArrowDown") p.y -= 0.05;
      else handled = false;
      if (handled) { e.preventDefault(); e.stopPropagation(); applyXY(p.x, p.y); }
    });
  }

  function applyXY(x, y) {
    synth.setXY(x, y);
    var p = synth.getXY();
    $("xy-readout").textContent = "Expression: brightness " + Math.round(p.x * 100) + ", pitch " + Math.round(p.y * 100) + ".";
  }

  // Regions
  function buildRegions() {
    var list = $("region-list");
    world.regions.forEach(function (r) {
      if (!prefs.regions || typeof prefs.regions[r.id] !== "boolean") enabledRegions[r.id] = true;
      else enabledRegions[r.id] = prefs.regions[r.id];
      var d = document.createElement("details");
      d.id = "region-" + r.id;
      var s = document.createElement("summary");
      s.textContent = r.name + ", " + r.styles.length + " styles";
      d.appendChild(s);
      var wrap = document.createElement("div");
      wrap.className = "region-check";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = "check-" + r.id;
      cb.checked = enabledRegions[r.id];
      var lab = document.createElement("label");
      lab.htmlFor = cb.id;
      lab.textContent = "Include " + r.name + " in freestyle and mashup surprises";
      cb.addEventListener("change", function () {
        enabledRegions[r.id] = cb.checked;
        prefs.regions = enabledRegions;
        savePrefs();
        announce(r.name + (cb.checked ? " included." : " excluded."));
      });
      wrap.appendChild(cb);
      wrap.appendChild(lab);
      d.appendChild(wrap);
      if (r.id === "open-freestyle") {
        var p = document.createElement("p");
        p.textContent = "This category draws surprise moves and style switches from every region you have ticked.";
        d.appendChild(p);
      }
      var ul = document.createElement("ul");
      ul.className = "style-list";
      r.styles.forEach(function (st) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "style-btn";
        b.setAttribute("data-style", st.id);
        b.textContent = r.id === "open-freestyle" ? "Dance " + st.name + ", " + st.region : "Dance " + st.name;
        b.addEventListener("click", function () {
          var base = st.sourceId ? world.allStyles.filter(function (x) { return x.id === st.sourceId; })[0] : st;
          selectStyle(base, true);
          speak(base.name + ". " + base.description, true);
        });
        li.appendChild(b);
        if (r.id !== "open-freestyle") {
          var desc = document.createElement("p");
          desc.textContent = st.description;
          li.appendChild(desc);
        }
        ul.appendChild(li);
      });
      d.appendChild(ul);
      list.appendChild(d);
    });
  }

  function poolStyles() {
    var pool = world.allStyles.filter(function (s) { return enabledRegions[s.regionId] !== false; });
    if (enabledRegions["open-freestyle"] === false && pool.length === 0) pool = world.allStyles.slice();
    return pool.length ? pool : world.allStyles.slice();
  }

  // Historian
  var historyView = "cross";
  function buildHistory() {
    var ol = $("history-list");
    ol.innerHTML = "";
    var list = historyData.ordered(historyView);
    list.forEach(function (h) {
      var li = document.createElement("li");
      li.className = "history-item";
      li.setAttribute("data-history", h.id);
      var h3 = document.createElement("h3");
      h3.textContent = h.name;
      li.appendChild(h3);
      var meta = document.createElement("p");
      meta.className = "history-meta";
      meta.textContent = "Birthplace: " + h.birthplace + ". Century: " + h.century + ". Region: " + h.region + ".";
      li.appendChild(meta);
      var row = document.createElement("div");
      row.className = "button-row";
      var b1 = document.createElement("button");
      b1.type = "button";
      b1.className = "speak-history";
      b1.textContent = "Speak History Briefing";
      b1.setAttribute("aria-label", "Speak History Briefing for " + h.name);
      b1.addEventListener("click", function () { speakHistory(h); });
      var b2 = document.createElement("button");
      b2.type = "button";
      b2.className = "hear-steps";
      b2.textContent = "Hear Step Breakdown";
      b2.setAttribute("aria-label", "Hear Step Breakdown for " + h.name);
      b2.addEventListener("click", function () { speakSteps(h); });
      var b3 = document.createElement("button");
      b3.type = "button";
      b3.className = "play-dance";
      b3.textContent = "Play This Dance";
      b3.setAttribute("aria-label", "Play This Dance, " + h.name);
      b3.addEventListener("click", function () {
        selectStyle(h, false);
        startPlayback();
        announce("Playing " + h.name + ".");
      });
      row.appendChild(b1); row.appendChild(b2); row.appendChild(b3);
      li.appendChild(row);
      ol.appendChild(li);
    });
    var names = { cross: "Cross-Woven Global", century: "By Century", region: "By Region" };
    $("historian-order").textContent = "Showing " + names[historyView] + " order.";
    ["cross", "century", "region"].forEach(function (v) {
      $("view-" + v).setAttribute("aria-pressed", v === historyView ? "true" : "false");
    });
  }

  function historyBriefingText(h) {
    return h.name + ". Birthplace: " + h.birthplace + ". " + h.century + ". " + h.history + " How it evolved: " + h.evolution + " Source note: " + h.sourceNote;
  }

  function speakHistory(h) {
    currentHistorical = h;
    speak(historyBriefingText(h), true);
    announce("Speaking history briefing for " + h.name + ".");
  }

  function speakSteps(h) {
    currentHistorical = h;
    speak(h.name + ", step breakdown. Beginner: " + h.steps.beginner + " Intermediate: " + h.steps.intermediate + " Advanced: " + h.steps.advanced, true);
    announce("Speaking step breakdown for " + h.name + ".");
  }

  function setHistoryView(v) {
    historyView = v;
    buildHistory();
    announce($("historian-order").textContent);
  }

  // Transport
  function startPlayback() {
    var ok = synth.start();
    if (!ok) { announce("Audio is not available in this browser."); return; }
    difficulty = values.startDifficulty;
    barsSinceRamp = 0;
    lastBar = -1;
    $("play-btn").textContent = "Pause";
    $("play-btn").setAttribute("aria-pressed", "true");
    updateNowPlaying();
    announce("Playing " + currentStyle.name + ".");
  }

  function pausePlayback() {
    synth.stop();
    clearSurpriseEffects();
    $("play-btn").textContent = "Play";
    $("play-btn").setAttribute("aria-pressed", "false");
    announce("Paused.");
  }

  function togglePlay() {
    if (synth.isPlaying()) pausePlayback(); else startPlayback();
  }

  function toggleTutor() {
    tutorOn = !tutorOn;
    $("tutor-btn").textContent = tutorOn ? "Dance Tutor On" : "Dance Tutor Off";
    $("tutor-btn").setAttribute("aria-pressed", tutorOn ? "true" : "false");
    if (!tutorOn) stopSpeaking();
    announce(tutorOn ? "Dance Tutor on." : "Dance Tutor off.");
  }

  function toggleFreestyle() {
    freestyleOn = !freestyleOn;
    $("freestyle-btn").textContent = freestyleOn ? "Freestyle Mode On" : "Freestyle Mode Off";
    $("freestyle-btn").setAttribute("aria-pressed", freestyleOn ? "true" : "false");
    announce(freestyleOn ? "Freestyle Mode on." : "Freestyle Mode off.");
    if (freestyleOn) speak("Freestyle mode. Move however the music moves you.", true);
  }

  function nextStyle() {
    var pool = poolStyles();
    var idx = -1;
    for (var i = 0; i < pool.length; i++) if (pool[i].id === currentStyle.id) idx = i;
    var next = pool[(idx + 1) % pool.length];
    selectStyle(next, true);
  }

  // Difficulty ramp
  function ramp() {
    var start = values.startDifficulty;
    var peak = Math.max(values.peakDifficulty, start);
    if (difficulty < start) difficulty = start;
    barsSinceRamp++;
    var barsNeeded = Math.max(1, 12 - values.rampSpeed);
    if (barsSinceRamp >= barsNeeded) {
      barsSinceRamp = 0;
      if (difficulty < peak) {
        difficulty++;
        updateNowPlaying();
        if (tutorOn) speak("Difficulty " + difficulty + ".", false);
      }
    }
  }

  // Surprises
  var SURPRISES = ["freeze", "double", "half", "reverse", "drumsolo", "styleswitch", "timejump"];
  var SURPRISE_NAMES = {
    freeze: "Freeze and Hold",
    double: "Double-Time Burst",
    half: "Half-Time Groove",
    reverse: "Reverse Direction",
    drumsolo: "Drum Solo Break",
    styleswitch: "Surprise Style Switch",
    timejump: "Surprise Historical Time-Jump"
  };

  function clearSurpriseEffects() {
    synth.setFrozen(false);
    synth.setTempoScale(1);
    synth.setDrumSolo(false);
    reverseDir = false;
    surpriseActive = null;
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function triggerSurprise(forced) {
    if (!synth.isPlaying()) {
      if (forced) { startPlayback(); } else return;
    }
    clearSurpriseEffects();
    var kind = pick(SURPRISES);
    surpriseActive = kind;
    var msg = "Surprise: " + SURPRISE_NAMES[kind] + ".";
    if (kind === "freeze") {
      synth.setFrozen(true);
      msg += " Hold your position.";
      setTimeout(function () { if (surpriseActive === "freeze") { synth.setFrozen(false); surpriseActive = null; if (tutorOn) speak("And release.", false); } }, 3000);
    } else if (kind === "double") {
      synth.setTempoScale(2);
      setTimeout(function () { if (surpriseActive === "double") clearSurpriseEffects(); }, 6000);
    } else if (kind === "half") {
      synth.setTempoScale(0.5);
      setTimeout(function () { if (surpriseActive === "half") clearSurpriseEffects(); }, 6000);
    } else if (kind === "reverse") {
      reverseDir = true;
      setTimeout(function () { if (surpriseActive === "reverse") clearSurpriseEffects(); }, 8000);
    } else if (kind === "drumsolo") {
      synth.setDrumSolo(true);
      setTimeout(function () { if (surpriseActive === "drumsolo") clearSurpriseEffects(); }, 6000);
    } else if (kind === "styleswitch") {
      var pool = poolStyles().filter(function (s) { return s.id !== currentStyle.id; });
      var s = pick(pool);
      selectStyle(s, false);
      msg += " Now dancing " + s.name + ".";
      surpriseActive = null;
    } else if (kind === "timejump") {
      var h = pick(historyData.dances);
      selectStyle(h, false);
      msg += " Jumping to " + h.name + ", " + h.century + ".";
      surpriseActive = null;
    }
    announce(msg);
    if (tutorOn || forced) speak(msg, true);
    $("party-move").textContent = SURPRISE_NAMES[kind];
  }

  // Freestyle prompts
  var FREESTYLE_PROMPTS = [
    "Freestyle. Let your shoulders lead.",
    "Freestyle. Travel anywhere you like.",
    "Freestyle. Make your arms draw big circles.",
    "Freestyle. Drop low, then rise slowly.",
    "Freestyle. Turn if you feel like turning.",
    "Freestyle. Freeze on the next strong beat, then melt.",
    "Freestyle. Borrow a move from another dance you love."
  ];

  // Beat handling
  function cueList() {
    var cues = currentStyle.cues.slice();
    if (reverseDir) cues.reverse();
    return cues;
  }

  function onBeat(info) {
    if (!synth.isPlaying()) return;
    var beats = beatsPerBar(info.timeSig);
    $("party-beat").textContent = "Beat " + (info.beat + 1) + " of " + beats;

    if (info.beat === 0 && info.bar !== lastBar) {
      if (lastBar !== -1) {
        ramp();
        var freq = values.surpriseFrequency;
        if (freq > 0 && Math.random() * 100 < freq / 4) triggerSurprise(false);
      }
      lastBar = info.bar;
      if (info.bar > 0 && info.bar % 4 === 0 && tutorOn && !freestyleOn && !surpriseActive) {
        speak(levelName(difficulty) + " level. " + currentStyle.steps[levelName(difficulty)], false);
      }
    }

    var cues = cueList();
    var cue = cues[beatInPhrase % cues.length];
    beatInPhrase++;

    if (info.beat === 0 && freestyleOn && info.bar % 2 === 0) {
      var pool = poolStyles();
      var donor = pick(pool);
      var prompt = pick(FREESTYLE_PROMPTS);
      if (enabledRegions["open-freestyle"] !== false && donor && donor.cues && donor.cues.length) {
        prompt += " Try this from " + donor.name + ": " + pick(donor.cues) + ".";
      }
      $("party-move").textContent = prompt;
      if (tutorOn) speak(prompt, false);
      return;
    }

    if (surpriseActive === "freeze") {
      $("party-move").textContent = "Freeze and hold";
      return;
    }
    $("party-move").textContent = cue;
    if (tutorOn && !freestyleOn) speak(cue, false);
  }

  // Mirror
  var mirrorOn = false;
  var cameraStream = null;
  function toggleMirror() {
    mirrorOn = !mirrorOn;
    $("mirror-panel").hidden = !mirrorOn;
    $("mirror-btn").setAttribute("aria-pressed", mirrorOn ? "true" : "false");
    if (!mirrorOn) stopCamera();
    announce(mirrorOn ? "Mirror Mode on." : "Mirror Mode off.");
  }

  function startCamera() {
    var video = $("mirror-video");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $("camera-status").textContent = "Camera is not available in this browser. The Party Beat and Move Display still works.";
      announce($("camera-status").textContent);
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }).then(function (stream) {
      cameraStream = stream;
      video.srcObject = stream;
      video.hidden = false;
      $("camera-status").textContent = "Front camera mirror is on.";
      announce("Front camera mirror is on.");
    }).catch(function () {
      video.hidden = true;
      $("camera-status").textContent = "Camera could not start. Permission may be denied or no camera was found. The Party Beat and Move Display still works.";
      announce($("camera-status").textContent);
    });
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (t) { t.stop(); });
      cameraStream = null;
    }
    var video = $("mirror-video");
    video.srcObject = null;
    video.hidden = true;
    $("camera-status").textContent = "Camera is off.";
  }

  // Voice chooser, added to the transport section.
  function buildVoiceChooser() {
    var wrap = document.createElement("div");
    wrap.className = "slider-item";
    var label = document.createElement("label");
    label.htmlFor = "voice-select";
    label.textContent = "Tutor voice";
    var sel = document.createElement("select");
    sel.id = "voice-select";
    sel.addEventListener("change", function () {
      prefs.voiceURI = sel.value;
      savePrefs();
      speak("This is your dance tutor voice.", true);
    });
    wrap.appendChild(label);
    wrap.appendChild(sel);
    $("transport").appendChild(wrap);
    refreshVoices();
    if (speechOK) window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  // Keyboard
  function isTyping(e) {
    var t = e.target;
    if (!t) return false;
    var tag = t.tagName;
    return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || t.id === "xy-pad";
  }

  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e) && e.code === "Space") return;
    if (isTyping(e) && e.target.tagName !== "INPUT") return;
    if (isTyping(e) && e.target.type === "range" && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].indexOf(e.key) >= 0) return;
    var k = e.key;
    if (e.code === "Space") {
      if (e.target && e.target.tagName === "BUTTON") return;
      e.preventDefault(); togglePlay(); return;
    }
    if (isTyping(e)) return;
    var upper = k.length === 1 ? k.toUpperCase() : k;
    if (upper === "D") toggleTutor();
    else if (upper === "F") toggleFreestyle();
    else if (upper === "U") triggerSurprise(true);
    else if (upper === "M") toggleMirror();
    else if (upper === "N") nextStyle();
    else if (upper === "H") {
      var h = currentHistorical || historyData.dances[0];
      speakHistory(h);
    }
    else if (/^[1-8]$/.test(k)) triggerPad(parseInt(k, 10) - 1);
    else if (["Q", "W", "E", "R"].indexOf(upper) >= 0) triggerDrum(["Q", "W", "E", "R"].indexOf(upper));
  }

  // Init
  function init() {
    loadStore();
    buildSliders();
    buildVoices();
    buildPads();
    buildXY();
    buildRegions();
    buildHistory();
    buildVoiceChooser();

    synth.setStyle(currentStyle);
    values.bpm = Math.max(50, Math.min(170, currentStyle.bpm));
    $("slider-bpm").value = values.bpm;
    updateSliderText(SLIDERS[4]);
    difficulty = values.startDifficulty;
    applyAudioSettings();
    updateNowPlaying();

    $("play-btn").addEventListener("click", togglePlay);
    $("tutor-btn").addEventListener("click", toggleTutor);
    $("freestyle-btn").addEventListener("click", toggleFreestyle);
    $("surprise-btn").addEventListener("click", function () { triggerSurprise(true); });
    $("mirror-btn").addEventListener("click", toggleMirror);
    $("next-btn").addEventListener("click", nextStyle);
    $("reset-sliders").addEventListener("click", resetSliders);
    $("scale-lock-btn").addEventListener("click", function () {
      var on = !synth.getScaleLock();
      synth.setScaleLock(on);
      this.textContent = on ? "Scale-Lock On" : "Scale-Lock Off";
      this.setAttribute("aria-pressed", on ? "true" : "false");
      refreshPadLabels();
      announce(on ? "Scale-Lock on." : "Scale-Lock off.");
    });
    $("chord-btn").addEventListener("click", function () {
      var on = !synth.getChordMode();
      synth.setChordMode(on);
      this.textContent = on ? "Chord Mode On" : "Chord Mode Off";
      this.setAttribute("aria-pressed", on ? "true" : "false");
      announce(on ? "Chord mode on." : "Chord mode off.");
    });
    $("view-cross").addEventListener("click", function () { setHistoryView("cross"); });
    $("view-century").addEventListener("click", function () { setHistoryView("century"); });
    $("view-region").addEventListener("click", function () { setHistoryView("region"); });
    $("camera-start").addEventListener("click", startCamera);
    $("camera-stop").addEventListener("click", function () { stopCamera(); announce("Front camera mirror stopped."); });

    document.addEventListener("keydown", onKey);
    synth.onBeat(onBeat);

    window.WDSSApp = {
      getState: function () {
        return {
          style: currentStyle.name, playing: synth.isPlaying(), tutorOn: tutorOn, freestyleOn: freestyleOn,
          difficulty: difficulty, mirrorOn: mirrorOn, surprise: surpriseActive, historyView: historyView,
          audioState: synth.contextState(), values: values
        };
      }
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
