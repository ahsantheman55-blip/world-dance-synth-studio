// World Dance and Synth Studio: Historian's Section, 24 landmark dances.
// Default order is Cross-Woven Global: continents and centuries are interleaved.
(function () {
  "use strict";

  function groove(kick, snare, hat, bass, chord, swing) {
    return { kick: kick, snare: snare, hat: hat, bass: bass, chord: chord, swing: swing || 0 };
  }

  var G = {
    medieval: groove("X.......X.......", "....x.......x...", "x...x...x...x...", "0.......4.......", "0.......3.......", 0),
    bharata: groove("X..X..x.X..X..x.", "x..x..X.x..x..X.", "xxxxxxxxxxxxxxxx", "0..4..5.0..4..3.", "0...............", 0),
    pavane: groove("X.......X.......", "....x.......x...", "x...x...x...x...", "0.......4.......", "0.......5.......", 0),
    kathak: groove("X..X..x.X..X..x.", "x..x..X.x..x..X.", "xxxxxxxxxxxxxxxx", "0..4..5.0..4..3.", "0...............", 0),
    galliard: groove("X.....X.....", "......X.....", "x.x.x.x.x.x.", "0..4..0..5..", "0.......4...", 0),
    bon: groove("X.......X.......", "....x.......x...", "x.x.x.x.x.x.x.x.", "0.......3.......", "0...............", 0),
    minuet: groove("X...........", "....x...x...", "x...x...x...", "0...4...4...", "0...........", 0),
    country: groove("X.....X.....X...", "......X.......X.", "x.x.x.x.x.x.x.x.", "0..2..4..5..4..2", "0.......4.......", 0.05),
    reel: groove("X.....X.....X...", "......X.......X.", "x.x.x.x.x.x.x.x.", "0..2..4..5..4..2", "0.......4.......", 0.1),
    waltz: groove("X...........", "....x...x...", "x...x...x...", "0...4...4...", "0...........", 0),
    dabke: groove("X.X...X.X.X...X.", "......X.......X.", "x.x.x.x.x.x.x.x.", "0.0...4.3.0...4.", "0.......4.......", 0),
    polka: groove("X...x...X...x...", "....X.......X...", "x...x...x...x...", "0...4...0...4...", "0.......4.......", 0),
    flamenco: groove("X.....X...X..X..", "..x..x..x..x..x.", "x.x.x.x.x.x.x.x.", "0.....3...4..5..", "0.......3.......", 0),
    highlife: groove("X.....x.X.....x.", "....x.......x...", "x.x.x.x.x.x.x.x.", "0..2..4..5..4..2", "0.......4.......", 0.25),
    tango: groove("X.......X.......", "....X.......X...", "x...x...x...x...", "0...0...4...4...", "0.......4.......", 0),
    son: groove("X.......X...X...", "..x...x...x...x.", "x.x.x.x.x.x.x.x.", "0.....4...5...4.", "0.......4.......", 0.1),
    samba: groove("X..x..X.X..x..X.", "..x...x...x...x.", "x.xxx.xxx.xxx.xx", "0..4..0.5..4..0.", "0.......4.......", 0.1),
    raqs: groove("X.....X...X.....", "..x.x.......x.x.", "x.x.x.x.x.x.x.x.", "0.....4...3.....", "0.........4.....", 0),
    charleston: groove("X.......X.......", "....X.......X...", "x.xx..x.x.xx..x.", "0..3.4..5..3.4..", "0.......4.......", 0.5),
    lindy: groove("X...x...X...x...", "....X.......X...", "x.xx..x.x.xx..x.", "0..3.4..5..3.4..", "0.......4.......", 0.55),
    ska: groove("X.......X.......", "....X.......X...", "..x...x...x...x.", "0..2..4..5..4..2", "..0...0...4...4.", 0.1),
    breaking: groove("X.....X..x......", "....X.......X...", "x.x.x.x.x.x.x.x.", "0.....3..5......", "0.......3.......", 0.3),
    house: groove("X...X...X...X...", "....X.......X...", "..x...x...x...x.", "0..0..3..0..5..0", "0.......4.......", 0),
    amapiano: groove("X.......X...x...", "....x.......x...", "..x...x...x...x.", "0..3..5..4..3..2", "0.......3.......", 0.1)
  };

  var SCALES = (window.WDSS_WORLD && window.WDSS_WORLD.scales) || {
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
    hirajoshi: [0, 2, 3, 7, 8]
  };

  // cross is the position in the default Cross-Woven Global order.
  function dance(o) {
    o.scale = SCALES[o.scaleName];
    o.historical = true;
    o.steps = { beginner: o.drill[0], intermediate: o.drill[1], advanced: o.drill[2] };
    delete o.drill;
    return o;
  }

  var dances = [
    dance({
      id: "h-carole", name: "Medieval Circle Carole", cross: 1, centuryOrder: 13,
      birthplace: "France and England", century: "12th to 14th century", region: "Europe",
      bpm: 84, timeSig: "4/4", scaleName: "dorian", rootMidi: 50, groove: G.medieval,
      history: "The carole was a communal circle or chain dance of medieval Europe, sung as people stepped. Dancers held hands and moved sideways, often led by a singer who called the verses while the circle answered.",
      evolution: "Over the following two centuries the open social circle gradually gave way to more formal couple and processional dances at court, while village chain dances kept the older communal spirit alive in many parts of Europe.",
      sourceNote: "Reconstructed. No step notation survives from the earliest caroles. The steps here are a careful modern reconstruction based on later descriptions, song refrains and images, not a written manual.",
      drill: [
        "Hold an imagined neighbour's hand. Step to the left, then bring the right foot to meet it.",
        "Add a gentle sway: two steps left, then one step right, moving around the circle.",
        "Travel steadily around the circle, keeping the sideways step light and singing the rhythm under your breath."
      ],
      cues: ["Step left", "Close", "Step left", "Close", "Step right", "Close", "Step left", "Close"]
    }),
    dance({
      id: "h-bharatanatyam", name: "Bharatanatyam and Sadir Roots", cross: 2, centuryOrder: 18,
      birthplace: "Tamil Nadu, South India", century: "Ancient roots, codified by the 18th and 19th centuries", region: "South Asia",
      bpm: 80, timeSig: "4/4", scaleName: "major", rootMidi: 50, groove: G.bharata,
      history: "Bharatanatyam grew from the temple dance traditions of Tamil Nadu, performed by hereditary women dancers and later known as sadir. It joins rhythmic footwork, sculpted poses and expressive gesture.",
      evolution: "In the early 20th century reformers brought the dance from temple and court settings onto the public stage, and it became one of India's best known classical forms, taught worldwide within a hundred years.",
      sourceNote: "Partly documented. Ancient practice is known from sculpture, poetry and the Natya Shastra treatise, while detailed technique was passed down by teachers and written down mainly in the modern era. Early steps here are reconstructed from that living tradition.",
      drill: [
        "Stand in the half seated araimandi position, knees turned out, and stamp the flat foot on each beat.",
        "Alternate stamps right and left, keeping your spine tall and your hands at your waist.",
        "Stamp a short rhythmic phrase and finish in a still, sculpted pose."
      ],
      cues: ["Stamp", "Stamp", "Right", "Left", "Stamp", "Stamp", "Phrase", "Pose"]
    }),
    dance({
      id: "h-dabke", name: "Levantine Dabke Heritage", cross: 3, centuryOrder: 17,
      birthplace: "Lebanon, Palestine, Syria and Jordan", century: "Folk roots of uncertain age, widely recorded by the 19th century", region: "Middle East and North Africa",
      bpm: 110, timeSig: "4/4", scaleName: "phrygianDominant", rootMidi: 50, groove: G.dabke,
      history: "Dabke is a line dance of the Levant, danced at weddings and village celebrations. Dancers link hands or shoulders and stamp together, led by a leader at the head of the line.",
      evolution: "Over the 20th century dabke moved from village gatherings onto festival stages and into diaspora communities, where it became a strong symbol of shared heritage while keeping its stomping line.",
      sourceNote: "Oral tradition. Dabke was passed down in communities rather than written in manuals. The steps here follow widely taught modern versions of the traditional line.",
      drill: [
        "Stamp the right foot firmly, then step to the left.",
        "Add a low forward kick after the stamp and step.",
        "Travel along the line with stamps, kicks and a small hop."
      ],
      cues: ["Stamp", "Step", "Kick", "Step", "Stamp", "Step", "Hop", "Step"]
    }),
    dance({
      id: "h-pavane", name: "Renaissance Pavane", cross: 4, centuryOrder: 16,
      birthplace: "Italy, spreading to France, Spain and England", century: "16th century", region: "Europe",
      bpm: 72, timeSig: "4/4", scaleName: "minor", rootMidi: 50, groove: G.pavane,
      history: "The pavane was a slow, stately processional dance of the Renaissance courts, danced in couples with dignified walking steps and bows.",
      evolution: "Within a century the pavane was often paired with the lively galliard, and by the 17th century both had faded from fashion as newer court dances took their place, later revived by historical dance enthusiasts.",
      sourceNote: "Documented. Renaissance dance manuals, including Thoinot Arbeau's Orchesography of 1589, describe the pavane steps.",
      drill: [
        "Walk forward slowly: single step left, single step right, with a proud posture.",
        "Add a double step: three walking steps and a close, keeping the pace calm.",
        "Process forward, then make a dignified bow or curtsey at the end of the phrase."
      ],
      cues: ["Step left", "Step right", "Step left", "Close", "Step right", "Step left", "Step right", "Bow"]
    }),
    dance({
      id: "h-bon-odori", name: "Edo-Period Bon Odori", cross: 5, centuryOrder: 17,
      birthplace: "Japan", century: "17th to 19th century Edo period, with older festival roots", region: "East and Southeast Asia",
      bpm: 88, timeSig: "4/4", scaleName: "hirajoshi", rootMidi: 52, groove: G.bon,
      history: "Bon Odori is a Japanese summer festival dance honouring ancestors. Communities gather around a raised platform, called a yagura, and dance in a circle to drums and song.",
      evolution: "During the Edo period local Bon dances flourished across Japan, and over the next two centuries each region developed its own songs and steps, many still danced at summer festivals today.",
      sourceNote: "Living tradition with regional variation. Steps differ from town to town and were taught by participation. The steps here are a simple, widely recognised festival pattern.",
      drill: [
        "Step to the right and bring your hands together in a soft clap.",
        "Step to the left, then raise both hands gently as if greeting.",
        "Circle around the imagined yagura, repeating the steps and claps with the whole community."
      ],
      cues: ["Step right", "Clap", "Step left", "Clap", "Hands up", "Hands down", "Step", "Clap"]
    }),
    dance({
      id: "h-kathak", name: "Mughal-Era Kathak", cross: 6, centuryOrder: 16,
      birthplace: "North India", century: "16th to 18th century Mughal era, with older storytelling roots", region: "South Asia",
      bpm: 96, timeSig: "4/4", scaleName: "major", rootMidi: 50, groove: G.kathak,
      history: "Kathak takes its name from the kathakars, travelling storytellers of North India. In the Mughal courts it absorbed Persian influence and became a refined court art of rhythm and spins.",
      evolution: "Under later courts such as Lucknow in the 19th century, kathak developed graceful expression and intricate footwork, and in the 20th century it reached the concert stage across India and abroad.",
      sourceNote: "Living tradition. Court era technique was transmitted by hereditary teachers. The footwork here reflects commonly taught traditional patterns rather than a single written manual.",
      drill: [
        "Stand tall and stamp the flat foot, listening for the ankle bells.",
        "Alternate stamps and add a turn of the wrist with each phrase.",
        "Stamp a rhythmic composition and finish with a controlled spin, a chakkar."
      ],
      cues: ["Stamp right", "Stamp left", "Stamp right", "Stamp left", "Wrist", "Wrist", "Spin", "Still"]
    }),
    dance({
      id: "h-highlife", name: "West African Palm-Wine and Early Highlife", cross: 7, centuryOrder: 19,
      birthplace: "Coastal Ghana, Sierra Leone and Nigeria", century: "Late 19th to early 20th century", region: "Sub-Saharan Africa",
      bpm: 112, timeSig: "4/4", scaleName: "major", rootMidi: 48, groove: G.highlife,
      history: "Palm-wine music grew along the West African coast as local guitarists blended African rhythms with sailors' songs and European instruments. From it came early highlife, played for social dancing.",
      evolution: "By the middle of the 20th century highlife had grown into big dance bands with horns, and later guitar bands, becoming a defining popular dance music of Ghana and Nigeria.",
      sourceNote: "Documented through recordings and oral history from the early 20th century. Social dance steps were informal; the steps here are a gentle reconstruction of the partnered sway.",
      drill: [
        "Sway side to side with a light step on each beat.",
        "Add a gentle hip sway and relaxed swinging arms.",
        "Step forward and back as if dancing with a partner, turning slowly."
      ],
      cues: ["Sway right", "Sway left", "Step forward", "Step back", "Hip sway", "Hip sway", "Turn", "Sway"]
    }),
    dance({
      id: "h-galliard", name: "Renaissance Galliard", cross: 8, centuryOrder: 16,
      birthplace: "Italy, popular across European courts", century: "16th century", region: "Europe",
      bpm: 120, timeSig: "6/8", scaleName: "major", rootMidi: 52, groove: G.galliard,
      history: "The galliard was the athletic, jumping companion to the pavane. Its signature pattern, the cinque passi or five steps, filled six beats with kicks and a leap.",
      evolution: "The galliard remained fashionable into the early 17th century, then declined as the slower, more elegant court dances of the Baroque took over.",
      sourceNote: "Documented. Arbeau's Orchesography and Italian manuals describe the galliard and its five steps.",
      drill: [
        "Kick the left foot forward gently, then the right, staying light.",
        "Add the pattern: kick, kick, kick, kick, then a small leap and land.",
        "Perform the five steps smoothly and land in balance, ready to repeat."
      ],
      cues: ["Kick left", "Kick right", "Kick left", "Kick right", "Leap", "Land"]
    }),
    dance({
      id: "h-raqs", name: "Egyptian Golden Age Raqs Sharqi", cross: 9, centuryOrder: 20,
      birthplace: "Cairo, Egypt", century: "Early to mid 20th century", region: "Middle East and North Africa",
      bpm: 92, timeSig: "4/4", scaleName: "hijaz", rootMidi: 50, groove: G.raqs,
      history: "Raqs sharqi, meaning dance of the east, took its golden age form in Cairo's theatres, films and nightclubs, shaped by stars who blended folk dance with orchestral music.",
      evolution: "Through Egyptian cinema and recordings the style spread across the Arab world and beyond, and within a century it had become a global dance form taught in studios everywhere.",
      sourceNote: "Documented on film. Egyptian films from the 1930s onward preserve performances by leading dancers. The drills here are simplified teaching versions.",
      drill: [
        "Slide your ribcage gently right, then left.",
        "Draw smooth hip circles, keeping the movement round.",
        "Add a delicate shimmy and finish with a flowing figure eight."
      ],
      cues: ["Ribs right", "Ribs left", "Hip circle", "Hip circle", "Shimmy", "Shimmy", "Figure eight", "Breathe"]
    }),
    dance({
      id: "h-minuet", name: "Baroque Minuet", cross: 10, centuryOrder: 17,
      birthplace: "France, at the court of Louis the Fourteenth", century: "Mid 17th century", region: "Europe",
      bpm: 120, timeSig: "3/4", scaleName: "major", rootMidi: 53, groove: G.minuet,
      history: "The minuet became the leading court dance of Baroque France, admired for its graceful steps and elegant bows. Dancing masters wrote its steps in careful notation.",
      evolution: "Over the next hundred years the minuet spread across European courts and into the ballroom, and by the late 18th century it appeared in classical music even as newer dances rose.",
      sourceNote: "Documented. Baroque dance notation, including Beauchamp and Feuillet notation, records minuet steps in detail.",
      drill: [
        "Rise onto the balls of your feet, then sink gently, in three beats.",
        "Step forward on one, step on two, rise on three.",
        "Trace the minuet Z figure with small graceful steps and a bow."
      ],
      cues: ["Rise", "Step", "Sink", "Step", "Step", "Rise"]
    }),
    dance({
      id: "h-son", name: "Cuban Son and Salsa Roots", cross: 11, centuryOrder: 19,
      birthplace: "Eastern Cuba, later Havana", century: "Late 19th century", region: "Latin America and the Caribbean",
      bpm: 90, timeSig: "4/4", scaleName: "minor", rootMidi: 48, groove: G.son,
      history: "Son cubano blended Spanish guitar song with Afro-Cuban rhythm in eastern Cuba, and couples danced it closely with a smooth, syncopated step.",
      evolution: "In the 20th century son travelled to Havana and then New York, where musicians and dancers from Cuba and Puerto Rico shaped it into salsa by the 1960s and 1970s.",
      sourceNote: "Documented through recordings and living practice. Early son dancing was social and varied; the drills here use the widely taught salsa basic that grew from it.",
      drill: [
        "Step forward on one, replace on two, step back on three, pause on four.",
        "Step back on five, replace on six, step forward on seven, pause on eight.",
        "Add a turn and keep the Cuban motion in your hips."
      ],
      cues: ["One forward", "Two replace", "Three back", "Four pause", "Five back", "Six replace", "Seven forward", "Eight pause"]
    }),
    dance({
      id: "h-country", name: "English Country Dance", cross: 12, centuryOrder: 17,
      birthplace: "England", century: "17th century, published widely from 1651", region: "Europe",
      bpm: 112, timeSig: "4/4", scaleName: "major", rootMidi: 52, groove: G.country,
      history: "English country dances were sociable group dances in long lines, collected and published by John Playford in The English Dancing Master in 1651.",
      evolution: "Over the next century country dances spread to France and the American colonies, influencing the French contredanse and later the quadrille, and they are still danced today.",
      sourceNote: "Documented. Playford's editions describe figures, though early editions give few footwork details, so the footwork here follows later reconstructions.",
      drill: [
        "Walk forward four steps to meet an imagined opposite dancer.",
        "Walk back four steps to your place.",
        "Set right and left, then turn your partner with two hands and change places."
      ],
      cues: ["Forward", "Forward", "Forward", "Forward", "Back", "Back", "Back", "Back"]
    }),
    dance({
      id: "h-tango", name: "Argentine Tango", cross: 13, centuryOrder: 19,
      birthplace: "Buenos Aires and Montevideo, Rio de la Plata", century: "Late 19th century", region: "Latin America and the Caribbean",
      bpm: 66, timeSig: "4/4", scaleName: "harmonicMinor", rootMidi: 45, groove: G.tango,
      history: "Tango grew in the port neighbourhoods of Buenos Aires and Montevideo, mixing African, European and local influences among immigrants and working people.",
      evolution: "In the early 20th century tango travelled to Paris and became a worldwide craze, then enjoyed a golden age in Argentina in the 1940s before a later global revival.",
      sourceNote: "Documented through recordings, photographs and living practice. Early tango steps varied widely; the drills here use the classic walking foundation.",
      drill: [
        "Walk slowly forward with long, smooth steps.",
        "Pause and hold your balance, then continue.",
        "Add a pivot and step out in a new direction."
      ],
      cues: ["Walk", "Walk", "Pause", "Walk", "Walk", "Pivot", "Step", "Pause"]
    }),
    dance({
      id: "h-reel", name: "Scottish Highland Reel", cross: 14, centuryOrder: 18,
      birthplace: "Scottish Highlands", century: "18th century, with older roots", region: "Europe",
      bpm: 116, timeSig: "4/4", scaleName: "mixolydian", rootMidi: 50, groove: G.reel,
      history: "Reels were lively Scottish dances in quick duple time, danced in groups with travelling steps and figures, often to fiddle and pipes.",
      evolution: "In the 19th century Highland dancing became codified in competitions, and the reel travelled with Scottish emigrants, influencing step dancing elsewhere.",
      sourceNote: "Partly documented. Early reels are known from dance collections and music; competition technique was standardised later. Group figures here follow traditional practice.",
      drill: [
        "Hop lightly and point one toe, keeping your upper body still.",
        "Travel with quick reel steps, springing on the balls of your feet.",
        "Weave a figure of eight around imagined dancers and finish with a spring."
      ],
      cues: ["Hop", "Point", "Hop", "Point", "Travel", "Travel", "Weave", "Spring"]
    }),
    dance({
      id: "h-samba", name: "Brazilian Samba Carioca", cross: 15, centuryOrder: 20,
      birthplace: "Rio de Janeiro, Brazil", century: "Early 20th century", region: "Latin America and the Caribbean",
      bpm: 100, timeSig: "4/4", scaleName: "major", rootMidi: 52, groove: G.samba,
      history: "Samba carioca grew in Rio de Janeiro from Afro-Brazilian gatherings and the batuque, becoming the music and dance of carnival.",
      evolution: "From the 1920s and 1930s samba schools and radio carried samba across Brazil, and within a century it had become a global symbol of Brazilian culture.",
      sourceNote: "Documented through recordings and carnival tradition. The samba no pe step is a living practice; the drills here are simplified.",
      drill: [
        "Bounce on the balls of your feet, alternating knees.",
        "Step forward and back with the bounce.",
        "Add the side step and a turn, keeping the bounce continuous."
      ],
      cues: ["Bounce", "Bounce", "Step forward", "Bounce", "Bounce", "Step back", "Side", "Turn"]
    }),
    dance({
      id: "h-waltz", name: "Viennese Waltz", cross: 16, centuryOrder: 18,
      birthplace: "Vienna, Austria, with roots in southern German and Austrian folk turning dances", century: "Late 18th century", region: "Europe",
      bpm: 168, timeSig: "3/4", scaleName: "major", rootMidi: 53, groove: G.waltz,
      history: "The waltz grew from turning folk dances and swept through Vienna's ballrooms, shocking some observers with its close hold and dizzying turns.",
      evolution: "In the 19th century the Strauss family made the Viennese waltz famous across Europe, and it remains a centrepiece of the Viennese ball season.",
      sourceNote: "Documented. 19th century dance manuals describe the waltz turn.",
      drill: [
        "Step forward on one, side on two, close on three.",
        "Step back on one, side on two, close on three.",
        "Join the halves into a gentle turn."
      ],
      cues: ["One forward", "Two side", "Three close", "One back", "Two side", "Three close"]
    }),
    dance({
      id: "h-charleston", name: "Charleston", cross: 17, centuryOrder: 20,
      birthplace: "African American communities, popularised from Charleston, South Carolina, and New York", century: "1920s", region: "North America",
      bpm: 160, timeSig: "4/4", scaleName: "mixolydian", rootMidi: 48, groove: G.charleston,
      history: "The Charleston became the emblem of the Jazz Age, with kicking feet, twisting knees and joyful energy, brought to wide fame through African American musical theatre.",
      evolution: "Within a decade the Charleston fed into Lindy Hop and swing dancing, and it has been revived many times since.",
      sourceNote: "Documented on film. 1920s films and recordings preserve the dance.",
      drill: [
        "Twist your knees together and apart, keeping feet tapping.",
        "Kick one foot forward, then back, alternating sides.",
        "Combine twists and kicks, travelling forward with energy."
      ],
      cues: ["Twist in", "Twist out", "Kick forward", "Kick back", "Twist in", "Twist out", "Kick forward", "Kick back"]
    }),
    dance({
      id: "h-polka", name: "Bohemian Polka", cross: 18, centuryOrder: 19,
      birthplace: "Bohemia, now the Czech Republic", century: "1830s", region: "Europe",
      bpm: 124, timeSig: "4/4", scaleName: "major", rootMidi: 52, groove: G.polka,
      history: "The polka emerged in Bohemia in the 1830s as a lively couple dance with a hop and quick steps, and quickly became a sensation.",
      evolution: "Within a few decades polka mania had spread across Europe and to the Americas, where it took root in many local traditions, from Texas to Scandinavia.",
      sourceNote: "Documented. 19th century dance manuals describe the polka step.",
      drill: [
        "Hop on one foot, then step, close, step.",
        "Repeat starting with the other foot.",
        "Turn gently while keeping the hop and quick steps."
      ],
      cues: ["Hop", "Step", "Close", "Step", "Hop", "Step", "Close", "Step"]
    }),
    dance({
      id: "h-ska", name: "Jamaican Ska to Dancehall Roots", cross: 19, centuryOrder: 20,
      birthplace: "Kingston, Jamaica", century: "Late 1950s to 1960s", region: "Latin America and the Caribbean",
      bpm: 130, timeSig: "4/4", scaleName: "major", rootMidi: 48, groove: G.ska,
      history: "Ska emerged in Kingston in the late 1950s, blending Jamaican mento with American rhythm and blues, and dancers moved with a bouncy, skanking step.",
      evolution: "Ska slowed into rocksteady and then reggae, and by the late 1970s and 1980s dancehall brought faster digital rhythms and ever changing signature dance moves.",
      sourceNote: "Documented through recordings and film. The drills here follow widely known ska and dancehall social steps.",
      drill: [
        "Bounce on the off beat, lifting alternate knees.",
        "Pump your arms down on the off beats as you skank.",
        "Move into a dancehall groove with a grounded step and a strong pose."
      ],
      cues: ["Skank", "Skank", "Arm down", "Skank", "Skank", "Arm down", "Step", "Pose"]
    }),
    dance({
      id: "h-flamenco", name: "Andalusian Flamenco Golden Age", cross: 20, centuryOrder: 19,
      birthplace: "Andalusia, southern Spain", century: "Mid 19th to early 20th century", region: "Europe",
      bpm: 120, timeSig: "4/4", scaleName: "phrygianDominant", rootMidi: 52, groove: G.flamenco,
      history: "Flamenco grew in Andalusia among Roma, Andalusian and other communities. In its golden age, cafes cantantes hosted singers, guitarists and dancers.",
      evolution: "In the 20th century flamenco moved to theatres and festivals, and it was recognised by UNESCO as intangible cultural heritage in 2010.",
      sourceNote: "Documented through later recordings, film and living tradition. 19th century practice is known mainly from accounts; technique was passed down by performers.",
      drill: [
        "Stand tall and tap toe, then heel.",
        "Alternate toe and heel taps with claps.",
        "Build a zapateado phrase and finish with arms overhead."
      ],
      cues: ["Toe", "Heel", "Toe", "Heel", "Clap", "Stamp", "Clap", "Arms up"]
    }),
    dance({
      id: "h-breaking", name: "Hip-Hop and Breaking", cross: 21, centuryOrder: 20,
      birthplace: "The Bronx, New York City", century: "1970s", region: "North America",
      bpm: 100, timeSig: "4/4", scaleName: "pentatonicMinor", rootMidi: 43, groove: G.breaking,
      history: "Breaking grew among young African American and Latino dancers at Bronx parties, with top rock, footwork, power moves and freezes, alongside the wider hip-hop culture.",
      evolution: "In the 1980s breaking spread worldwide through films and tours, and in 2024 it appeared as a competitive event at the Olympic Games in Paris.",
      sourceNote: "Documented on film and through living practitioners. The drills here use standing top rock, not floor power moves, for safety.",
      drill: [
        "Bounce in top rock, stepping side to side.",
        "Cross one foot over and step back out.",
        "Add a freeze pose, holding still on the beat. Keep floor moves for a safe, padded space."
      ],
      cues: ["Bounce", "Step", "Cross", "Step out", "Bounce", "Step", "Freeze", "Hold"]
    }),
    dance({
      id: "h-lindy", name: "Lindy Hop", cross: 22, centuryOrder: 20,
      birthplace: "Harlem, New York City", century: "Late 1920s and 1930s", region: "North America",
      bpm: 150, timeSig: "4/4", scaleName: "mixolydian", rootMidi: 48, groove: G.lindy,
      history: "Lindy Hop was born at Harlem's Savoy Ballroom, blending Charleston, jazz steps and partnered swing, with the famous swing out.",
      evolution: "Through the swing era Lindy Hop spread across America and the world, faded after the war, and was joyfully revived from the 1980s onward.",
      sourceNote: "Documented on film. Films such as Hellzapoppin preserve the dancing of Whitey's Lindy Hoppers.",
      drill: [
        "Rock step: step back on one, replace on two.",
        "Add triple steps on three and four, and five and six.",
        "Combine the full eight count and add a swing out turn."
      ],
      cues: ["Rock back", "Replace", "Triple", "Step", "Step", "Triple", "Step", "Step"]
    }),
    dance({
      id: "h-amapiano", name: "South African Amapiano", cross: 23, centuryOrder: 21,
      birthplace: "South African townships around Pretoria and Johannesburg", century: "2010s", region: "Sub-Saharan Africa",
      bpm: 113, timeSig: "4/4", scaleName: "minor", rootMidi: 43, groove: G.amapiano,
      history: "Amapiano grew in South African townships from kwaito, deep house and jazz, known for jazzy piano chords and the deep log drum bass.",
      evolution: "By the early 2020s amapiano had become a global sound, with dance challenges spreading online and signature moves travelling far beyond South Africa.",
      sourceNote: "Documented through recordings and online video. As a very recent style, its history is still being written.",
      drill: [
        "Glide side to side with smooth feet.",
        "Add a relaxed sway a beat behind.",
        "Glide forward and back, dropping low as the log drum hits."
      ],
      cues: ["Glide right", "Sway", "Glide left", "Sway", "Cross", "Step back", "Drop low", "Rise"]
    }),
    dance({
      id: "h-house", name: "Chicago House", cross: 24, centuryOrder: 20,
      birthplace: "Chicago, United States", century: "Early 1980s", region: "North America",
      bpm: 124, timeSig: "4/4", scaleName: "minor", rootMidi: 45, groove: G.house,
      history: "House music grew in Chicago clubs such as the Warehouse, where DJ Frankie Knuckles played for Black and Latino, largely gay crowds, and dancers developed fast footwork and jacking.",
      evolution: "House spread to New York, Detroit, the United Kingdom and beyond, shaping club culture worldwide within a couple of decades.",
      sourceNote: "Documented through recordings, club history and film. The drills here are simplified standing footwork.",
      drill: [
        "Step quickly in place on the four on the floor beat.",
        "Add jacking, pulsing your torso with the beat.",
        "Combine fast footwork, jacking and a smooth turn."
      ],
      cues: ["Step", "Step", "Jack", "Step", "Step", "Step", "Jack", "Turn"]
    })
  ];

  dances.sort(function (a, b) { return a.cross - b.cross; });

  window.WDSS_HISTORY = {
    dances: dances,
    views: ["Cross-Woven Global", "By Century", "By Region"],
    ordered: function (view) {
      var list = dances.slice();
      if (view === "century") {
        list.sort(function (a, b) { return a.centuryOrder - b.centuryOrder || a.cross - b.cross; });
      } else if (view === "region") {
        list.sort(function (a, b) { return a.region.localeCompare(b.region) || a.centuryOrder - b.centuryOrder; });
      } else {
        list.sort(function (a, b) { return a.cross - b.cross; });
      }
      return list;
    }
  };
})();
