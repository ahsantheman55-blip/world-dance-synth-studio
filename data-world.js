// World Dance and Synth Studio: world dance regions and styles.
// Loaded as a plain script. Exposes window.WDSS_WORLD.
(function () {
  "use strict";

  // Groove patterns are written as one character per sixteenth note.
  // "X" strong hit, "x" normal hit, "o" soft hit, "." rest.
  // Bass and chord lines use scale degrees 0 to 7, or "." for rest.
  function groove(kick, snare, hat, bass, chord, swing) {
    return { kick: kick, snare: snare, hat: hat, bass: bass, chord: chord, swing: swing || 0 };
  }

  var G = {
    four: groove("X...x...X...x...", "....X.......X...", "x.x.x.x.x.x.x.x.", "0...4...5...4...", "0.......4.......", 0),
    fourSwing: groove("X...x...X...x...", "....X.......X...", "x.xx..x.x.xx..x.", "0..3.4..5..3.4..", "0.......4.......", 0.55),
    bhangra: groove("X..x..X...x..X..", "....X.......X..x", "x.xxx.x.x.xxx.x.", "0..0.4..0..5.4..", "0.......3.......", 0.1),
    bollywood: groove("X...x..xX...x..x", "....X.......X...", "x.x.xxx.x.x.xxx.", "0...3...4...5...", "0.......5.......", 0),
    kathak: groove("X..X..x.X..X..x.", "x..x..X.x..x..X.", "xxxxxxxxxxxxxxxx", "0..4..5.0..4..3.", "0...............", 0),
    garba: groove("X.....X...X.....", "......X.....X...", "x..x..x..x..x..x", "0.....4...5.....", "0.........4.....", 0),
    maqsum: groove("X.....X...X.....", "..x.x.......x.x.", "x.x.x.x.x.x.x.x.", "0.....4...3.....", "0.........4.....", 0),
    dabke: groove("X.X...X.X.X...X.", "......X.......X.", "x.x.x.x.x.x.x.x.", "0.0...4.3.0...4.", "0.......4.......", 0),
    chaabi: groove("X..x..X...X..x..", "....x..X....x..X", "x.xxx.xxx.xxx.xx", "0..3..4...5..4..", "0.......3.......", 0.15),
    afrobeats: groove("X..x..X...x.X...", "....X.......X..x", "x.xxx.x.xxx.x.xx", "0..3..4...5.3...", "0.......4.......", 0.2),
    amapiano: groove("X.......X...x...", "....x.......x...", "..x...x...x...x.", "0..3..5..4..3..2", "0.......3.......", 0.1),
    highlife: groove("X.....x.X.....x.", "....x.......x...", "x.x.x.x.x.x.x.x.", "0..2..4..5..4..2", "0.......4.......", 0.25),
    soukous: groove("X..x..X.x..x..X.", "....X.......X...", "xxxxxxxxxxxxxxxx", "0.2.4.5.4.2.0.2.", "0.......3.......", 0.1),
    salsa: groove("X.......X...X...", "..x...x...x...x.", "x.x.x.x.x.x.x.x.", "0.....4...5...4.", "0.......4.......", 0.1),
    bachata: groove("X.......X.......", "....X.......X..x", "x.x.x.x.x.x.x.xx", "0...2...4...5...", "0.......3.......", 0),
    merengue: groove("X...X...X...X...", "....x.......x...", "x.x.x.x.x.x.x.x.", "0...4...0...5...", "0.......4.......", 0),
    samba: groove("X..x..X.X..x..X.", "..x...x...x...x.", "x.xxx.xxx.xxx.xx", "0..4..0.5..4..0.", "0.......4.......", 0.1),
    tango: groove("X.......X.......", "....X.......X...", "x...x...x...x...", "0...0...4...4...", "0.......4.......", 0),
    dancehall: groove("X.......x..X....", "....X.......X...", "..x...x...x...x.", "0.......3..5....", "0.......4.......", 0),
    flamenco: groove("X.....X...X..X..", "..x..x..x..x..x.", "x.x.x.x.x.x.x.x.", "0.....3...4..5..", "0.......3.......", 0),
    reel: groove("X.....X.....X...", "......X.......X.", "x.x.x.x.x.x.x.x.", "0..2..4..5..4..2", "0.......4.......", 0.1),
    waltz: groove("X...........", "....x...x...", "x...x...x...", "0...4...4...", "0...........", 0),
    syrtaki: groove("X.......X.......", "....x.......x...", "x...x...x...x...", "0.......4.......", "0.......4.......", 0),
    kazachok: groove("X...x...X...x...", "....X.......X..X", "x.x.x.x.x.x.x.xx", "0...4...5...4...", "0.......4.......", 0),
    hiphop: groove("X.....X..x......", "....X.......X...", "x.x.x.x.x.x.x.x.", "0.....3..5......", "0.......3.......", 0.3),
    house: groove("X...X...X...X...", "....X.......X...", "..x...x...x...x.", "0..0..3..0..5..0", "0.......4.......", 0),
    popping: groove("X..x..X...x..X..", "....X.......X...", "x.xxx.x.x.xxx.x.", "0..0..4...5..3..", "0.......3.......", 0.15),
    tap: groove("X.......X.......", "x..x..x.x..x..x.", "xxxxxxxxxxxxxxxx", "0.......4.......", "0.......4.......", 0.4),
    kpop: groove("X...x..xX...x...", "....X.......X...", "x.x.x.xxx.x.x.xx", "0...3...5...4...", "0.......5.......", 0),
    fan: groove("X.......x.......", "....x.......x...", "x...x...x...x...", "0.......4.......", "0.......4.......", 0),
    tinikling: groove("X..X..X...X.", "......X.....", "x.x.x.x.x.x.", "0..4..0...4.", "0.......4...", 0),
    hula: groove("X.......x.......", "....x.......x...", "x.x.x.x.x.x.x.x.", "0.......3.......", "0...............", 0),
    ori: groove("X.x.X.x.X.x.X.x.", "..X...X...X...X.", "xxxxxxxxxxxxxxxx", "0.0.3.3.4.4.3.0.", "0.......4.......", 0)
  };

  var SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
    phrygianDominant: [0, 1, 4, 5, 7, 8, 10],
    hijaz: [0, 1, 4, 5, 7, 8, 11],
    pentatonicMajor: [0, 2, 4, 7, 9],
    pentatonicMinor: [0, 3, 5, 7, 10],
    harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
    blues: [0, 3, 5, 6, 7, 10],
    hirajoshi: [0, 2, 3, 7, 8],
    doubleHarmonic: [0, 1, 4, 5, 7, 8, 11]
  };

  function style(id, name, bpm, timeSig, scale, rootMidi, gr, description, steps, cues) {
    return {
      id: id, name: name, bpm: bpm, timeSig: timeSig,
      scaleName: scale, scale: SCALES[scale], rootMidi: rootMidi,
      groove: gr, description: description,
      steps: { beginner: steps[0], intermediate: steps[1], advanced: steps[2] },
      cues: cues
    };
  }

  var regions = [
    {
      id: "south-asia", name: "South Asia",
      styles: [
        style("bhangra", "Bhangra", 110, "4/4", "mixolydian", 50, G.bhangra,
          "Punjabi harvest dance with big shoulder lifts, bouncing knees and joyful arm pumps driven by the dhol drum.",
          ["Bend your knees softly and bounce on the beat. Lift both shoulders up on one and let them drop on two.",
           "Add the arm pump: raise one fist above your shoulder on one, then the other on two, keeping the bounce underneath.",
           "Travel sideways with a skipping step, add a shoulder shimmy on the off beats, and finish with a clap overhead."],
          ["Bounce", "Shoulders up", "Bounce", "Shoulders down", "Right fist", "Left fist", "Shimmy", "Clap"]),
        style("bollywood", "Bollywood", 120, "4/4", "minor", 52, G.bollywood,
          "Indian film dance mixing classical mudras, folk steps and modern pop moves, full of expressive hands and playful head tilts.",
          ["Step side to side, tapping the free foot, and let your hips follow the weight.",
           "Add expressive hands: open your palms outward on the phrase and tilt your head gently to the side.",
           "Combine a turn with a mudra hand gesture, then drop into a low pose and rise on the next phrase."],
          ["Step right", "Tap", "Step left", "Tap", "Hands open", "Head tilt", "Turn", "Pose"]),
        style("kathak-footwork", "Kathak Footwork", 100, "4/4", "major", 50, G.kathak,
          "North Indian classical dance built on rhythmic foot stamps with ankle bells, spins called chakkars, and precise storytelling hands.",
          ["Stand tall with weight even. Stamp the flat right foot on each beat, listening for a clear, even sound.",
           "Alternate flat stamps: right, left, right, left, keeping your upper body still and calm.",
           "Stamp a rhythmic phrase of three, then three, then two, and finish with a controlled spin on the ball of the foot."],
          ["Stamp right", "Stamp left", "Stamp right", "Stamp left", "Three", "Three", "Two", "Spin"]),
        style("garba", "Garba", 124, "4/4", "major", 53, G.garba,
          "Gujarati circle dance for Navratri, with claps, graceful arm sweeps and a three clap rhythm that travels around the circle.",
          ["Step to the right and clap, step again and clap, keeping your arms rounded in front of you.",
           "Follow the three clap pattern: clap, clap, clap, then sweep your arms down and across.",
           "Add a gentle turn on the fourth step and travel around an imagined circle with light, springy feet."],
          ["Step", "Clap", "Step", "Clap", "Step", "Clap", "Sweep", "Turn"])
      ]
    },
    {
      id: "middle-east-north-africa", name: "Middle East and North Africa",
      styles: [
        style("belly-dance", "Belly Dance Raqs Sharqi", 96, "4/4", "hijaz", 50, G.maqsum,
          "Egyptian classical oriental dance focused on smooth hip circles, ribcage slides and delicate shoulder shimmies.",
          ["Stand tall and breathe. Slide your ribcage gently to the right, then to the left, keeping your hips still.",
           "Draw slow hip circles, one side at a time, letting the movement stay smooth and round.",
           "Add a small shoulder shimmy while your hips keep circling, and finish with a soft figure eight through the hips."],
          ["Ribs right", "Ribs left", "Hip circle", "Hip circle", "Shimmy", "Shimmy", "Figure eight", "Breathe"]),
        style("dabke", "Dabke", 112, "4/4", "phrygianDominant", 50, G.dabke,
          "Levantine line dance from Lebanon, Palestine, Syria and Jordan, with stomps, kicks and linked shoulders.",
          ["Stamp your right foot firmly, then step left, feeling the strong downbeat in the floor.",
           "Add the kick: stamp, step, kick the right foot forward low, then step back.",
           "Travel along the line with a hop and a cross step, keeping the rhythm sharp and grounded."],
          ["Stamp", "Step", "Kick", "Step", "Stamp", "Step", "Hop", "Cross"]),
        style("moroccan-chaabi", "Moroccan Chaabi", 108, "4/4", "hijaz", 48, G.chaabi,
          "Popular Moroccan party dance with loose shoulders, swaying hips and playful bounces to chaabi and gnawa influenced grooves.",
          ["Bounce lightly on both knees and let your shoulders loosen.",
           "Sway your hips side to side with the bounce, keeping your arms relaxed at your sides.",
           "Add shoulder rolls and a small turn, letting the rhythm travel freely through your whole body."],
          ["Bounce", "Sway right", "Bounce", "Sway left", "Shoulder roll", "Shoulder roll", "Turn", "Bounce"])
      ]
    },
    {
      id: "sub-saharan-africa", name: "Sub-Saharan Africa",
      styles: [
        style("afrobeats", "Afrobeats", 104, "4/4", "minor", 45, G.afrobeats,
          "Contemporary West African party style with relaxed knees, rolling hips and smooth, laid back grooves.",
          ["Soften your knees and bounce gently, keeping your weight low and relaxed.",
           "Roll your hips in a small circle while stepping side to side.",
           "Add arm waves and a quick foot shuffle, staying loose and letting the groove lead."],
          ["Bounce", "Step right", "Bounce", "Step left", "Hip roll", "Hip roll", "Shuffle", "Wave"]),
        style("amapiano", "Amapiano", 113, "4/4", "minor", 43, G.amapiano,
          "South African piano led house style with the deep log drum bass, danced with smooth, gliding footwork.",
          ["Step side to side slowly, letting your feet glide rather than bounce.",
           "Add the amapiano sway: shift your weight and let your shoulders follow a beat behind.",
           "Glide forward and back with crossing feet, then drop low as the log drum hits."],
          ["Glide right", "Sway", "Glide left", "Sway", "Cross", "Step back", "Drop low", "Rise"]),
        style("highlife", "West African Highlife", 116, "4/4", "major", 48, G.highlife,
          "Ghanaian and Nigerian dance music with bright guitar lines, danced with gentle swaying and partnered side steps.",
          ["Sway side to side, stepping on each beat with a light touch.",
           "Add a small hip sway and let your arms swing naturally.",
           "Step forward and back in a gentle partner pattern, turning slowly on the phrase."],
          ["Sway right", "Sway left", "Step forward", "Step back", "Hip sway", "Hip sway", "Turn", "Sway"]),
        style("congolese-soukous", "Congolese Soukous", 126, "4/4", "major", 50, G.soukous,
          "Congolese rumba descendant with fast guitar lines, danced with quick hip movements and lively footwork.",
          ["Keep your feet quick and small, stepping in place on the fast beat.",
           "Add hip movement side to side while your feet keep their quick rhythm.",
           "Travel with quick steps and a turn, keeping hips lively and shoulders relaxed."],
          ["Quick step", "Quick step", "Hips right", "Hips left", "Quick step", "Quick step", "Turn", "Step"])
      ]
    },
    {
      id: "latin-america-caribbean", name: "Latin America and the Caribbean",
      styles: [
        style("salsa", "Salsa", 92, "4/4", "minor", 48, G.salsa,
          "Cuban and New York partner dance in a quick, quick, slow rhythm, counted one, two, three, pause, five, six, seven, pause.",
          ["Step forward on one, replace on two, step back on three, and pause on four.",
           "Repeat backwards: step back on five, replace on six, step forward on seven, pause on eight.",
           "Add a right turn on the forward half and keep your hips moving naturally with each step."],
          ["One forward", "Two replace", "Three back", "Four pause", "Five back", "Six replace", "Seven forward", "Eight pause"]),
        style("bachata", "Bachata", 128, "4/4", "minor", 50, G.bachata,
          "Dominican dance with three side steps and a hip tap on the fourth beat, smooth and romantic.",
          ["Step to the side on one, close on two, step side on three, and tap your hip on four.",
           "Repeat to the other side, letting the hip tap come naturally from the weight shift.",
           "Add a gentle body roll on the tap and a slow turn on the next phrase."],
          ["Side", "Close", "Side", "Hip tap", "Side", "Close", "Side", "Hip tap"]),
        style("merengue", "Merengue", 130, "4/4", "major", 50, G.merengue,
          "Dominican national dance with a marching step and a steady hip sway on every beat.",
          ["March in place, lifting your knees slightly on each beat.",
           "Let your hips sway to the side of the foot that takes the weight.",
           "Travel in a small circle with the marching step, keeping the hip sway steady."],
          ["March", "Sway", "March", "Sway", "March", "Sway", "March", "Turn"]),
        style("samba", "Brazilian Samba", 100, "4/4", "major", 52, G.samba,
          "Brazilian carnival dance with the bouncing samba step, springing knees and lively hip motion.",
          ["Bounce on the balls of your feet, bending one knee as the other straightens.",
           "Step forward and back with the bounce, letting your hips follow.",
           "Add the samba side step and a turn, keeping the bounce continuous."],
          ["Bounce", "Bounce", "Step forward", "Bounce", "Bounce", "Step back", "Side", "Turn"]),
        style("argentine-tango", "Argentine Tango", 66, "4/4", "harmonicMinor", 45, G.tango,
          "Buenos Aires dance of walking, sharp pivots and dramatic pauses, danced in a close embrace.",
          ["Walk slowly forward with long, smooth steps, placing each foot with intention.",
           "Pause on a strong beat and hold your balance, then continue walking.",
           "Add a pivot: turn on the ball of your standing foot and step out in a new direction."],
          ["Walk", "Walk", "Pause", "Walk", "Walk", "Pivot", "Step", "Pause"]),
        style("dancehall", "Jamaican Dancehall", 98, "4/4", "minor", 43, G.dancehall,
          "Jamaican party dance with strong attitude, grounded steps and signature moves that change with each new tune.",
          ["Step side to side with a grounded bounce, keeping your chest proud.",
           "Add a shoulder bounce and let your arms move with attitude.",
           "Try a signature move: step, dip low, and rise with a strong pose."],
          ["Step right", "Bounce", "Step left", "Bounce", "Shoulder", "Shoulder", "Dip", "Pose"])
      ]
    },
    {
      id: "europe", name: "Europe",
      styles: [
        style("flamenco", "Spanish Flamenco", 120, "4/4", "phrygianDominant", 52, G.flamenco,
          "Andalusian art of footwork, called zapateado, with proud posture, expressive arms and rhythmic palmas claps.",
          ["Stand tall with your chest lifted. Tap the ball of your right foot, then your heel.",
           "Alternate toe and heel taps, adding a clap on the strong beats.",
           "Build a footwork phrase: toe, heel, toe, stamp, and finish with arms sweeping overhead."],
          ["Toe", "Heel", "Toe", "Heel", "Clap", "Stamp", "Clap", "Arms up"]),
        style("irish-step-ceilidh", "Irish Step and Ceilidh", 116, "4/4", "dorian", 50, G.reel,
          "Irish dance with quick, precise feet and a still upper body, alongside sociable ceilidh group dances.",
          ["Hop lightly on one foot while the other taps in front.",
           "Add the seven: step, hop, step, hop, keeping your upper body still.",
           "Try a ceilidh figure: circle with an imagined partner, then swing round and change places."],
          ["Hop", "Tap", "Hop", "Tap", "Step", "Hop", "Circle", "Swing"]),
        style("viennese-waltz", "Viennese Waltz", 168, "3/4", "major", 53, G.waltz,
          "Fast turning ballroom waltz in three four time, with a strong first beat and flowing rotation.",
          ["Step forward on one, side on two, close on three, feeling the strong first beat.",
           "Step back on one, side on two, close on three.",
           "Combine forward and backward halves into a gentle turn, letting your body rotate smoothly."],
          ["One forward", "Two side", "Three close", "One back", "Two side", "Three close"]),
        style("greek-syrtaki", "Greek Syrtaki", 80, "4/4", "harmonicMinor", 50, G.syrtaki,
          "Greek line dance, famous from Zorba, starting slow and building to a fast, joyful pace with linked shoulders.",
          ["Step slowly to the right, then bring the left foot across behind.",
           "Step right again, then swing the left foot across in front.",
           "Speed up gradually, adding small hops and keeping the line connected."],
          ["Step right", "Cross behind", "Step right", "Cross front", "Step left", "Cross behind", "Step left", "Hop"]),
        style("kazachok", "Eastern European Kazachok", 132, "4/4", "harmonicMinor", 48, G.kazachok,
          "Ukrainian and Russian folk dance with squatting kicks, fast footwork and energetic jumps.",
          ["Step side to side with a lively bounce.",
           "Try a small squat and kick one leg forward, holding your balance.",
           "Alternate squatting kicks right and left, then rise with a jump and a clap."],
          ["Step", "Bounce", "Step", "Bounce", "Squat", "Kick right", "Kick left", "Jump"])
      ]
    },
    {
      id: "north-america", name: "North America",
      styles: [
        style("swing-lindy-hop", "Swing and Lindy Hop", 150, "4/4", "mixolydian", 48, G.fourSwing,
          "Harlem swing dance of the nineteen thirties, with the triple step, swing out and playful improvisation.",
          ["Rock step: step back on one, replace on two.",
           "Add the triple step: step, together, step on three and four.",
           "Combine rock step and two triple steps, then add a swing out turn."],
          ["Rock back", "Replace", "Triple", "Step", "Step", "Triple", "Step", "Step"]),
        style("hip-hop", "Hip-Hop", 94, "4/4", "pentatonicMinor", 43, G.hiphop,
          "Social dance born in the Bronx in the nineteen seventies, with groove, bounce and freestyle expression.",
          ["Find the bounce: bend your knees gently on each beat.",
           "Add the side step groove, letting your arms swing loosely.",
           "Freestyle: combine bounce, step and a personal move on every fourth beat."],
          ["Bounce", "Bounce", "Step right", "Bounce", "Bounce", "Step left", "Bounce", "Freestyle"]),
        style("house", "House", 124, "4/4", "minor", 45, G.house,
          "Chicago club dance with fast footwork, jacking of the torso and flowing, continuous movement.",
          ["Step quickly in place on the four on the floor beat.",
           "Add jacking: let your torso pulse forward and back with the beat.",
           "Combine fast footwork with jacking and a smooth turn."],
          ["Step", "Step", "Jack", "Step", "Step", "Step", "Jack", "Turn"]),
        style("popping-locking", "Popping and Locking", 106, "4/4", "dorian", 43, G.popping,
          "Funk styles from California: popping contracts the muscles sharply, locking freezes the arms in place.",
          ["Stand relaxed and tense your arms briefly on the beat, then release.",
           "Add a lock: swing your arms and freeze them sharply on the beat.",
           "Combine pops and locks with a point, hitting each accent cleanly."],
          ["Pop", "Release", "Pop", "Release", "Swing", "Lock", "Point", "Lock"]),
        style("tap-rhythm", "Tap Rhythm Drills", 110, "4/4", "blues", 48, G.tap,
          "Rhythm drills using toe and heel taps, treating your feet as percussion instruments.",
          ["Tap your toe on each beat, listening for a clear sound.",
           "Alternate toe and heel: toe, heel, toe, heel.",
           "Try a shuffle: brush forward and back quickly, then stamp."],
          ["Toe", "Heel", "Toe", "Heel", "Shuffle", "Shuffle", "Stamp", "Stamp"])
      ]
    },
    {
      id: "east-southeast-asia", name: "East and Southeast Asia",
      styles: [
        style("kpop", "K-Pop Choreography Drills", 122, "4/4", "minor", 52, G.kpop,
          "Korean pop choreography with sharp, synchronised moves, strong poses and clean arm lines.",
          ["Step side to side and hit a sharp arm pose on the strong beat.",
           "Add a chest pop and a clean arm line across your body.",
           "Combine a turn, a sharp pose and a smooth transition into the next phrase."],
          ["Step", "Pose", "Step", "Pose", "Chest pop", "Arm line", "Turn", "Pose"]),
        style("fan-ribbon", "Fan and Ribbon Flow", 76, "4/4", "pentatonicMajor", 55, G.fan,
          "Flowing East Asian dance with fans or ribbons, focusing on smooth arm pathways and gentle weight shifts.",
          ["Shift your weight slowly side to side, letting your arms float.",
           "Sweep one arm in a wide arc, as if drawing a ribbon through the air.",
           "Combine flowing arm arcs with a slow turn, keeping every movement continuous."],
          ["Shift right", "Float", "Shift left", "Float", "Arc", "Arc", "Turn", "Float"]),
        style("tinikling", "Filipino Tinikling", 120, "6/8", "major", 52, G.tinikling,
          "Philippine folk dance stepping between bamboo poles that clap together, named after the tikling bird.",
          ["Step in place, counting the six beats of each bar.",
           "Step outside, outside, inside, imagining the poles closing beside your feet.",
           "Add a hop and change direction, keeping clear of the imagined poles."],
          ["Outside", "Outside", "Inside", "Outside", "Outside", "Inside"])
      ]
    },
    {
      id: "pacific-oceania", name: "Pacific and Oceania",
      styles: [
        style("hula", "Polynesian Hula", 72, "4/4", "major", 53, G.hula,
          "Hawaiian storytelling dance where the hands tell the story and the hips sway gently, called kaholo and ami.",
          ["Sway your hips gently side to side with soft knees.",
           "Add storytelling hands: raise them slowly as if describing the sun or the sea.",
           "Step side to side with the kaholo step while your hands continue the story."],
          ["Sway right", "Sway left", "Hands rise", "Hands fall", "Step", "Step", "Story", "Sway"]),
        style("tahitian-ori", "Tahitian Ori", 140, "4/4", "pentatonicMajor", 50, G.ori,
          "Fast Tahitian dance with rapid hip shaking, called faarapu, driven by lively toere drum rhythms.",
          ["Stand with knees bent and shake your hips gently side to side.",
           "Speed up the hip shake while keeping your upper body steady.",
           "Add quick steps in place and keep the fast hip rhythm going through a turn."],
          ["Shake", "Shake", "Shake", "Shake", "Quick step", "Quick step", "Turn", "Shake"])
      ]
    },
    {
      id: "open-freestyle", name: "Open Freestyle and World Mashup",
      styles: []
    }
  ];

  // The mashup category draws from every style in the eight regions.
  var allStyles = [];
  regions.forEach(function (r) {
    r.styles.forEach(function (s) {
      s.regionId = r.id;
      s.region = r.name;
      allStyles.push(s);
    });
  });
  regions[regions.length - 1].styles = allStyles.map(function (s) {
    var copy = {};
    Object.keys(s).forEach(function (k) { copy[k] = s[k]; });
    copy.id = "mashup-" + s.id;
    copy.sourceId = s.id;
    copy.mashup = true;
    return copy;
  });

  window.WDSS_WORLD = { regions: regions, allStyles: allStyles, scales: SCALES };
})();
