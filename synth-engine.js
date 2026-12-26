// World Dance and Synth Studio: real-time Web Audio synthesiser and groove sequencer.
// No external audio files. Exposes window.WDSSSynth.
(function () {
  "use strict";

  var ctx = null;
  var master = null, limiter = null;
  var grooveBus = null, synthBus = null, filter = null;
  var dryGain = null, wetGain = null, reverb = null;
  var noiseBuffer = null;

  var settings = {
    masterVolume: 0.8,
    grooveVolume: 0.7,
    synthVolume: 0.8,
    filterBrightness: 0.6,
    reverb: 0.25,
    swing: 0
  };

  var voice = "analog";
  var chordMode = false;
  var scaleLock = true;
  var xy = { x: 0.5, y: 0.5 };

  var current = null; // current style or historical dance
  var playing = false;
  var tempoScale = 1; // used by half-time and double-time surprises
  var userBpm = null; // slider override
  var step = 0;
  var nextTime = 0;
  var timer = null;
  var beatListeners = [];
  var barCount = 0;

  var VOICES = [
    { id: "analog", name: "Warm Analog Synth" },
    { id: "mallet", name: "Plucky Marimba and Kalimba" },
    { id: "sub", name: "Deep Sub Bass" },
    { id: "brass", name: "Bright Brass and Reed" },
    { id: "keys", name: "Soft Electric Keys" }
  ];

  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function makeImpulse(seconds, decay) {
    var rate = ctx.sampleRate;
    var len = Math.floor(rate * seconds);
    var buf = ctx.createBuffer(2, len, rate);
    for (var c = 0; c < 2; c++) {
      var d = buf.getChannelData(c);
      for (var i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function makeNoise() {
    var len = ctx.sampleRate;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function init() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.2;
    master = ctx.createGain();
    master.gain.value = settings.masterVolume;
    master.connect(limiter);
    limiter.connect(ctx.destination);

    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.8;

    grooveBus = ctx.createGain();
    grooveBus.gain.value = settings.grooveVolume;
    synthBus = ctx.createGain();
    synthBus.gain.value = settings.synthVolume;

    dryGain = ctx.createGain();
    wetGain = ctx.createGain();
    reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(2.2, 2.5);

    filter.connect(dryGain);
    filter.connect(reverb);
    reverb.connect(wetGain);
    dryGain.connect(master);
    wetGain.connect(master);
    grooveBus.connect(filter);
    synthBus.connect(filter);

    noiseBuffer = makeNoise();
    applyTone();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function applyTone() {
    if (!ctx) return;
    var b = settings.filterBrightness;
    var xyBright = 0.5 + (xy.x - 0.5) * 0.6;
    var cutoff = 180 * Math.pow(60, Math.max(0, Math.min(1, b * xyBright * 1.4)));
    filter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.03);
    var r = settings.reverb;
    dryGain.gain.setTargetAtTime(1 - r * 0.4, ctx.currentTime, 0.03);
    wetGain.gain.setTargetAtTime(r * 0.9, ctx.currentTime, 0.03);
  }

  function env(gainNode, t, peak, attack, decay, sustain, hold, release) {
    var g = gainNode.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak * sustain), t + attack + decay);
    var rel = t + attack + decay + hold;
    g.setValueAtTime(Math.max(0.0002, peak * sustain), rel);
    g.exponentialRampToValueAtTime(0.0001, rel + release);
    return rel + release;
  }

  function tone(freq, t, dest, opts) {
    var o = ctx.createOscillator();
    o.type = opts.type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (opts.bend) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * opts.bend), t + (opts.bendTime || 0.1));
    var g = ctx.createGain();
    var end = env(g, t, opts.peak || 0.3, opts.attack || 0.005, opts.decay || 0.1, opts.sustain == null ? 0.5 : opts.sustain, opts.hold || 0.05, opts.release || 0.1);
    var node = o;
    if (opts.cutoff) {
      var f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(opts.cutoff, t);
      if (opts.cutoffEnd) f.frequency.exponentialRampToValueAtTime(opts.cutoffEnd, t + (opts.decay || 0.1) + 0.05);
      o.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(end + 0.05);
    return o;
  }

  function noiseHit(t, dest, opts) {
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    var f = ctx.createBiquadFilter();
    f.type = opts.filterType || "highpass";
    f.frequency.value = opts.cutoff || 5000;
    var g = ctx.createGain();
    var end = env(g, t, opts.peak || 0.3, 0.002, opts.decay || 0.05, 0.01, 0, 0.02);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(end + 0.05);
  }

  // Drum voices
  function drum(kind, t, level, dest) {
    if (!ctx) return;
    dest = dest || grooveBus;
    level = level == null ? 1 : level;
    if (kind === "kick") {
      tone(150, t, dest, { type: "sine", bend: 0.3, bendTime: 0.12, peak: 0.9 * level, attack: 0.003, decay: 0.18, sustain: 0.05, hold: 0, release: 0.12 });
    } else if (kind === "snare") {
      noiseHit(t, dest, { filterType: "bandpass", cutoff: 1800, peak: 0.5 * level, decay: 0.12 });
      tone(190, t, dest, { type: "triangle", peak: 0.35 * level, attack: 0.002, decay: 0.08, sustain: 0.05, hold: 0, release: 0.05 });
    } else if (kind === "clap") {
      for (var i = 0; i < 3; i++) noiseHit(t + i * 0.012, dest, { filterType: "bandpass", cutoff: 1400, peak: 0.35 * level, decay: 0.06 });
    } else if (kind === "rim") {
      tone(820, t, dest, { type: "square", peak: 0.25 * level, attack: 0.001, decay: 0.03, sustain: 0.05, hold: 0, release: 0.02, cutoff: 3000 });
      noiseHit(t, dest, { filterType: "highpass", cutoff: 3000, peak: 0.15 * level, decay: 0.02 });
    } else if (kind === "hat") {
      noiseHit(t, dest, { filterType: "highpass", cutoff: 7000, peak: 0.22 * level, decay: 0.04 });
    } else if (kind === "shaker") {
      noiseHit(t, dest, { filterType: "bandpass", cutoff: 5500, peak: 0.2 * level, decay: 0.07 });
    }
  }

  function styleInfo() {
    var s = current || {};
    return {
      scale: s.scale || [0, 2, 4, 5, 7, 9, 11],
      root: s.rootMidi || 50,
      bpm: userBpm || s.bpm || 110,
      timeSig: s.timeSig || "4/4",
      groove: s.groove || null,
      id: s.id || ""
    };
  }

  function degreeToMidi(deg, root, scale) {
    var n = scale.length;
    var oct = Math.floor(deg / n);
    var idx = ((deg % n) + n) % n;
    return root + oct * 12 + scale[idx];
  }

  // Expression pad: y raises or lowers pitch by up to a whole tone when unlocked feel is wanted.
  function expressionRatio() {
    var semis = (xy.y - 0.5) * 4;
    return Math.pow(2, semis / 12);
  }

  function playNote(midi, t, dur, dest, level, voiceId) {
    var v = voiceId || voice;
    var ratio = expressionRatio();
    var f = midiToFreq(midi) * ratio;
    dest = dest || synthBus;
    level = level == null ? 1 : level;
    if (v === "analog") {
      tone(f, t, dest, { type: "sawtooth", peak: 0.22 * level, attack: 0.02, decay: 0.15, sustain: 0.7, hold: dur * 0.6, release: 0.25, cutoff: 900, cutoffEnd: 1800 });
      tone(f * 1.005, t, dest, { type: "square", peak: 0.08 * level, attack: 0.02, decay: 0.15, sustain: 0.6, hold: dur * 0.6, release: 0.25, cutoff: 1200 });
    } else if (v === "mallet") {
      tone(f, t, dest, { type: "sine", peak: 0.45 * level, attack: 0.002, decay: 0.35, sustain: 0.05, hold: 0, release: 0.2 });
      tone(f * 4, t, dest, { type: "sine", peak: 0.08 * level, attack: 0.001, decay: 0.06, sustain: 0.01, hold: 0, release: 0.04 });
    } else if (v === "sub") {
      tone(f / 2, t, dest, { type: "sine", peak: 0.6 * level, attack: 0.01, decay: 0.1, sustain: 0.8, hold: dur * 0.6, release: 0.15 });
      tone(f, t, dest, { type: "triangle", peak: 0.12 * level, attack: 0.01, decay: 0.1, sustain: 0.6, hold: dur * 0.6, release: 0.15 });
    } else if (v === "brass") {
      tone(f, t, dest, { type: "sawtooth", peak: 0.25 * level, attack: 0.06, decay: 0.2, sustain: 0.75, hold: dur * 0.6, release: 0.2, cutoff: 600, cutoffEnd: 3200 });
      tone(f * 2, t, dest, { type: "square", peak: 0.04 * level, attack: 0.08, decay: 0.2, sustain: 0.5, hold: dur * 0.5, release: 0.2, cutoff: 2500 });
    } else {
      tone(f, t, dest, { type: "triangle", peak: 0.35 * level, attack: 0.005, decay: 0.6, sustain: 0.3, hold: dur * 0.3, release: 0.4 });
      tone(f * 2, t, dest, { type: "sine", peak: 0.1 * level, attack: 0.003, decay: 0.3, sustain: 0.1, hold: 0, release: 0.2 });
    }
  }

  // Melody pads 0 to 7.
  function playPad(index) {
    if (!init()) return null;
    var info = styleInfo();
    var midi;
    if (scaleLock) {
      midi = degreeToMidi(index, info.root + 12, info.scale);
    } else {
      midi = info.root + 12 + [0, 2, 4, 5, 7, 9, 11, 12][index];
    }
    var t = ctx.currentTime + 0.005;
    if (chordMode) {
      var third = scaleLock ? degreeToMidi(index + 2, info.root + 12, info.scale) : midi + 4;
      var fifth = scaleLock ? degreeToMidi(index + 4, info.root + 12, info.scale) : midi + 7;
      playNote(midi, t, 0.5, synthBus, 0.8);
      playNote(third, t, 0.5, synthBus, 0.6);
      playNote(fifth, t, 0.5, synthBus, 0.6);
    } else {
      playNote(midi, t, 0.4, synthBus, 1);
    }
    return midi;
  }

  var DRUM_PADS = [
    { id: "kick", name: "Kick" },
    { id: "snare", name: "Snare or Clap" },
    { id: "rim", name: "Clave or Rim" },
    { id: "shaker", name: "Shaker or Hat" }
  ];

  function playDrumPad(index) {
    if (!init()) return;
    var d = DRUM_PADS[index];
    if (!d) return;
    drum(d.id, ctx.currentTime + 0.005, 1.1, synthBus);
  }

  // Sequencer
  function stepsPerBar(sig) {
    return sig === "4/4" ? 16 : 12;
  }

  function charAtSafe(str, i, len) {
    if (!str) return ".";
    if (str.length === len) return str.charAt(i);
    // Resample patterns of a different length onto the bar.
    var j = Math.floor(i * str.length / len);
    return str.charAt(j);
  }

  function levelOf(ch) {
    if (ch === "X") return 1;
    if (ch === "x") return 0.7;
    if (ch === "o") return 0.4;
    return 0;
  }

  var drumSolo = false;
  var frozen = false;

  function scheduleStep(s, t, stepDur) {
    var info = styleInfo();
    var g = info.groove;
    var len = stepsPerBar(info.timeSig);
    var i = s % len;
    if (frozen) return;
    if (g) {
      var k = levelOf(charAtSafe(g.kick, i, len));
      if (k) drum("kick", t, k);
      var sn = levelOf(charAtSafe(g.snare, i, len));
      if (sn) drum(info.id.indexOf("belly") >= 0 || info.id.indexOf("flamenco") >= 0 || info.id.indexOf("raqs") >= 0 ? "clap" : "snare", t, sn);
      var h = levelOf(charAtSafe(g.hat, i, len));
      if (h) drum(drumSolo ? "shaker" : "hat", t, drumSolo ? h * 1.3 : h);
      if (drumSolo && i % 2 === 1) drum("rim", t, 0.5);
      if (!drumSolo) {
        var b = charAtSafe(g.bass, i, len);
        if (b !== "." && /[0-9]/.test(b)) {
          var bm = degreeToMidi(parseInt(b, 10), info.root - 12, info.scale);
          tone(midiToFreq(bm), t, grooveBus, { type: "sine", peak: 0.5, attack: 0.01, decay: 0.2, sustain: 0.4, hold: stepDur * 1.5, release: 0.1 });
        }
        var c = charAtSafe(g.chord, i, len);
        if (c !== "." && /[0-9]/.test(c)) {
          var deg = parseInt(c, 10);
          [0, 2, 4].forEach(function (off) {
            var cm = degreeToMidi(deg + off, info.root, info.scale);
            tone(midiToFreq(cm), t, grooveBus, { type: "triangle", peak: 0.09, attack: 0.03, decay: 0.4, sustain: 0.3, hold: stepDur * 4, release: 0.3, cutoff: 2200 });
          });
        }
      }
    }
    if (i % 4 === 0 || (info.timeSig !== "4/4" && i % 2 === 0 && false)) {
      var beat = Math.floor(i / (info.timeSig === "6/8" ? 2 : 4));
      var delay = Math.max(0, (t - ctx.currentTime) * 1000);
      var snapshot = { step: i, beat: beat, bar: barCount, timeSig: info.timeSig, stepsPerBar: len };
      setTimeout(function () {
        beatListeners.forEach(function (fn) { try { fn(snapshot); } catch (e) { /* listener error ignored */ } });
      }, delay);
    }
    if (i === len - 1) barCount++;
  }

  function currentStepDur() {
    var info = styleInfo();
    return (60 / info.bpm) / 4 / tempoScale;
  }

  function tick() {
    if (!playing || !ctx) return;
    var info = styleInfo();
    var len = stepsPerBar(info.timeSig);
    while (nextTime < ctx.currentTime + 0.12) {
      var sd = currentStepDur();
      var swing = Math.max(settings.swing, (info.groove && info.groove.swing) || 0);
      var t = nextTime;
      if (step % 2 === 1) t += sd * swing * 0.5;
      scheduleStep(step, t, sd);
      nextTime += sd;
      step = (step + 1) % len;
    }
  }

  function start() {
    if (!init()) return false;
    if (playing) return true;
    playing = true;
    step = 0;
    barCount = 0;
    nextTime = ctx.currentTime + 0.06;
    timer = setInterval(tick, 25);
    tick();
    return true;
  }

  function stop() {
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
  }

  function setSetting(name, value) {
    settings[name] = value;
    if (!ctx) return;
    if (name === "masterVolume") master.gain.setTargetAtTime(value, ctx.currentTime, 0.02);
    if (name === "grooveVolume") grooveBus.gain.setTargetAtTime(value, ctx.currentTime, 0.02);
    if (name === "synthVolume") synthBus.gain.setTargetAtTime(value, ctx.currentTime, 0.02);
    if (name === "filterBrightness" || name === "reverb") applyTone();
  }

  window.WDSSSynth = {
    init: init,
    start: start,
    stop: stop,
    isPlaying: function () { return playing; },
    isReady: function () { return !!ctx; },
    contextState: function () { return ctx ? ctx.state : "none"; },
    setStyle: function (s) { current = s; },
    getStyle: function () { return current; },
    setBpm: function (b) { userBpm = b; },
    getBpm: function () { return styleInfo().bpm; },
    setTempoScale: function (x) { tempoScale = x; },
    getTempoScale: function () { return tempoScale; },
    setDrumSolo: function (b) { drumSolo = !!b; },
    setFrozen: function (b) { frozen = !!b; },
    setVoice: function (v) { voice = v; },
    getVoice: function () { return voice; },
    voices: VOICES,
    drumPads: DRUM_PADS,
    setChordMode: function (b) { chordMode = !!b; },
    getChordMode: function () { return chordMode; },
    setScaleLock: function (b) { scaleLock = !!b; },
    getScaleLock: function () { return scaleLock; },
    setXY: function (x, y) { xy.x = Math.max(0, Math.min(1, x)); xy.y = Math.max(0, Math.min(1, y)); applyTone(); },
    getXY: function () { return { x: xy.x, y: xy.y }; },
    playPad: playPad,
    playDrumPad: playDrumPad,
    setSetting: setSetting,
    getSettings: function () { return settings; },
    onBeat: function (fn) { beatListeners.push(fn); },
    stepsPerBar: stepsPerBar
  };
})();
