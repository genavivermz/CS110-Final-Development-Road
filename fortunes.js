const FORTUNE_DATA = {
  feelingGroups: {
    overwhelmed: ["Overwhelmed", "Anxious", "Uncertain", "Overthinking"],
    stuck: ["Stuck", "Frustrated", "Unmotivated", "Transitioning"],
    heavy: ["Heavy", "Tired", "Grieving", "Lonely"],
    restless: ["Restless", "Disconnected", "Tender", "Curious"],
    "need a sign": ["Need a Sign", "Hopeful", "Proud", "Seeking Courage"]
  },

  feelings: {
    Overwhelmed: {
      themeLabel: "theme: quiet shelter — choose one word",
      words: [
        { word: "Lantern", nuance: "Light enough for the next step is plenty." },
        { word: "Harbor", nuance: "Give yourself a safe pause before sailing out again." },
        { word: "Stillness", nuance: "Nothing urgent is lost when you take one slow breath." },
        { word: "Clearing", nuance: "You only need to clear the space right in front of you." },
        { word: "Pebble", nuance: "Set down what is too heavy to carry tonight." },
        { word: "Dusk", nuance: "Even the busiest day is allowed to dim." },
        { word: "Raincloud", nuance: "You can let the weather pass without becoming it." },
        { word: "Pocket", nuance: "Keep only one small thing in your hands for now." }
      ],
      notes: [
        "You do not need to solve the whole week before tonight.",
        "Shrink the horizon to the next fifteen minutes and let the rest wait.",
        "Even a cluttered desk clears one object at a time."
      ],
      grounding: [
        "Drop your shoulders away from your ears and take one slow exhale.",
        "Name three solid objects in your room right now.",
        "Unclench your jaw and press both feet flat into the floor."
      ]
    },
    Stuck: {
      themeLabel: "theme: gentle motion — choose one word",
      words: [
        { word: "Compass", nuance: "Direction matters more than speed today." },
        { word: "Thread", nuance: "Pull just one loose end at a time." },
        { word: "Threshold", nuance: "Standing at the edge of something new feels strange by design." },
        { word: "Ripple", nuance: "A tiny movement is enough to break the surface." },
        { word: "Keyhole", nuance: "Look through one small angle instead of forcing the whole door." },
        { word: "Draft", nuance: "An unfinished beginning is still real progress." },
        { word: "Footpath", nuance: "One clear step can appear before the whole way does." },
        { word: "Hinge", nuance: "A small change in angle can open a new possibility." }
      ],
      notes: [
        "A small imperfect draft beats a flawless plan still sitting in your head.",
        "Movement creates clarity more often than waiting for clarity creates movement.",
        "Change your physical angle for five minutes and let the problem breathe."
      ],
      grounding: [
        "Stand up, stretch your arms overhead, and take two deep breaths.",
        "Drink a full glass of water before touching your next task.",
        "Look out a window at the farthest point you can see for 20 seconds."
      ]
    },
    Heavy: {
      themeLabel: "theme: soft warmth — choose one word",
      words: [
        { word: "Ember", nuance: "Protect your small spark instead of forcing a bonfire." },
        { word: "Moss", nuance: "Soft persistence outlasts brute force." },
        { word: "Solstice", nuance: "Even the longest night turns back toward light." },
        { word: "Blanket", nuance: "Warmth and rest are valid responses to a long day." },
        { word: "Anchor", nuance: "Return to what is steady and true." },
        { word: "Rain", nuance: "Let the weight fall instead of holding it in your chest." },
        { word: "Hearth", nuance: "You deserve a place to rest without earning it." },
        { word: "Softsoil", nuance: "You can set down what is too much for today." }
      ],
      notes: [
        "Carrying a lot does not mean you are failing; it means the load is real.",
        "Gentleness with yourself is still forward progress.",
        "Rest is allowed before everything on your list is finished."
      ],
      grounding: [
        "Place one hand over your chest and notice the steady rhythm of your breath.",
        "Wrap up in something warm or wash your hands with warm water.",
        "Inhale for 4 counts, hold for 2, and exhale slowly for 6."
      ]
    },
    Restless: {
      themeLabel: "theme: clear signal — choose one word",
      words: [
        { word: "Static", nuance: "Turn down the background noise before deciding." },
        { word: "Tide", nuance: "What feels urgent now will naturally recede." },
        { word: "Orbit", nuance: "You can circle an idea without crashing into it." },
        { word: "Prism", nuance: "One shift in perspective changes the whole color." },
        { word: "Breeze", nuance: "Let scattered thoughts pass through without chasing every one." },
        { word: "Focus", nuance: "Give ten quiet minutes to just one single thing." },
        { word: "Drumbeat", nuance: "Give your energy one gentle rhythm to follow." },
        { word: "Openfield", nuance: "Let your thoughts have room without following them all." }
      ],
      notes: [
        "Your energy is asking for a clean channel, not a cage.",
        "Pick one small target and give it ten focused minutes.",
        "Not every buzzing thought requires an immediate reply."
      ],
      grounding: [
        "Shake out your hands for ten seconds to release static tension.",
        "Tap your thumb to each finger slowly, one at a time, twice.",
        "Notice five distinct sounds around you from closest to farthest."
      ]
    },
    "Need a Sign": {
      themeLabel: "theme: quiet intuition — choose one word",
      words: [
        { word: "Bloom", nuance: "Growth happens quietly before it becomes visible." },
        { word: "Echo", nuance: "Listen to what repeats in your own voice." },
        { word: "Northstar", nuance: "You already know which way you want to turn." },
        { word: "Glimmer", nuance: "Follow the small detail that feels unmistakably yours." },
        { word: "Origin", nuance: "Start from curiosity rather than certainty." },
        { word: "Wishbone", nuance: "Trust the quiet hope you keep coming back to." },
        { word: "Compass", nuance: "A direction can be true before it is certain." },
        { word: "Morning", nuance: "A new beginning can arrive gently." }
      ],
      notes: [
        "This is your permission slip to trust the quiet intuition you already had.",
        "The path you are curious about is worth one honest experiment.",
        "What keeps returning to your mind is asking for your attention."
      ],
      grounding: [
        "Close your eyes for three breaths and notice what your body feels first.",
        "Write down the first honest sentence that comes to mind right now.",
        "Take one slow breath and soften your gaze."
      ]
    },
    Anxious: {
      themeLabel: "theme: a softer landing — choose one word",
      words: [
        { word: "Raindrop", nuance: "Let one thought land at a time." },
        { word: "Cove", nuance: "You can rest somewhere sheltered for a moment." },
        { word: "Exhale", nuance: "The next breath does not need to solve anything." },
        { word: "Feather", nuance: "Meet this moment with less force." },
        { word: "Window", nuance: "Let your attention find one thing beyond the worry." },
        { word: "Hush", nuance: "A little quiet can make room around a loud thought." },
        { word: "Driftwood", nuance: "You can float without knowing the whole route." },
        { word: "Bluebell", nuance: "Small signs of calm still count." }
      ],
      notes: [
        "You are here, in this minute; let the next minute wait its turn.",
        "A worried thought can be present without being in charge.",
        "You can choose one gentle thing to do, and leave the rest for later."
      ],
      grounding: [
        "Breathe out slowly, then let your next inhale arrive on its own.",
        "Press your feet into the floor and name the support beneath you.",
        "Find one soft color nearby and rest your eyes there for a few seconds."
      ]
    },
    Lonely: {
      themeLabel: "theme: small connections — choose one word",
      words: [
        { word: "Porchlight", nuance: "A small welcome can still be a welcome." },
        { word: "Thread", nuance: "One kind message can be enough connection for now." },
        { word: "Mug", nuance: "Offer yourself the warmth you would offer a friend." },
        { word: "Constellation", nuance: "There are quiet connections you cannot see all at once." },
        { word: "Neighbor", nuance: "Belonging can begin with a small hello." },
        { word: "Keepsake", nuance: "Let one good memory sit beside you." },
        { word: "Lantern", nuance: "You deserve to be met with gentleness." },
        { word: "Bridge", nuance: "Reaching out can be one small step, not a grand gesture." }
      ],
      notes: [
        "You deserve company that lets you be exactly as you are.",
        "Connection does not have to be impressive; a small hello is real.",
        "Let one person, place, or memory remind you that you matter."
      ],
      grounding: [
        "Send a simple hello to someone who feels safe, if that feels right.",
        "Hold a warm mug or blanket and notice its texture.",
        "Name one person who has made you feel welcome, even briefly."
      ]
    },
    Uncertain: {
      themeLabel: "theme: room for not knowing — choose one word",
      words: [
        { word: "Tidepool", nuance: "You can pause while the larger tide changes." },
        { word: "Map", nuance: "A map can be drawn one small landmark at a time." },
        { word: "Maybe", nuance: "You do not have to turn every question into an answer today." },
        { word: "Lantern", nuance: "A little light is enough for the next step." },
        { word: "Footpath", nuance: "The way becomes clearer as you walk it." },
        { word: "Compass", nuance: "Your values can point true when outcomes feel hazy." },
        { word: "Cloudbreak", nuance: "Clarity can arrive in its own time." },
        { word: "Openhand", nuance: "You can hold possibility without gripping it." }
      ],
      notes: [
        "Not knowing yet is a place you can stand, not a failure to decide.",
        "You can make the next kind choice without seeing the whole path.",
        "Give this question a little space before asking it to be settled."
      ],
      grounding: [
        "Name one thing you know for certain in this room.",
        "Write down the next small step, not the entire plan.",
        "Look at the horizon or a far wall and take one unhurried breath."
      ]
    },
    Tired: {
      themeLabel: "theme: permission to pause — choose one word",
      words: [
        { word: "Pillow", nuance: "Rest is a need, not a prize." },
        { word: "Dusk", nuance: "It is okay to let the day become quieter." },
        { word: "Willow", nuance: "Bend gently; you do not have to push through." },
        { word: "Teacup", nuance: "A small comfort can be enough for this moment." },
        { word: "Nest", nuance: "Make the next few minutes softer if you can." },
        { word: "Sabbath", nuance: "You are allowed to stop for a while." },
        { word: "Candle", nuance: "Protect your energy instead of spending it all." },
        { word: "Cloud", nuance: "Let your mind wander without asking it to work." }
      ],
      notes: [
        "You are allowed to rest before every task is finished.",
        "Doing less for a little while can be a thoughtful choice.",
        "Let the next thing be small, soft, and enough."
      ],
      grounding: [
        "Unclench your hands and let your shoulders drop.",
        "Take a sip of water and feel the coolness as you swallow.",
        "If possible, give yourself two quiet minutes with your eyes closed."
      ]
    },
    Grieving: {
      themeLabel: "theme: gentle remembrance — choose one word",
      words: [
        { word: "Keepsake", nuance: "Love can stay with you in small ordinary things." },
        { word: "Rain", nuance: "You do not have to hurry through a feeling." },
        { word: "Candle", nuance: "A small light can honor what mattered." },
        { word: "Willow", nuance: "There is no single correct shape for this moment." },
        { word: "Shoreline", nuance: "Feelings can come and go like the tide." },
        { word: "Photo", nuance: "A memory may be held gently, one at a time." },
        { word: "Moss", nuance: "Tenderness can grow slowly around a tender place." },
        { word: "Harbor", nuance: "You deserve a safe place to pause." }
      ],
      notes: [
        "There is no schedule for missing someone or something you loved.",
        "You can carry love and sadness together, in whatever measure arrives.",
        "Today, let remembering be simple; it does not need to explain itself."
      ],
      grounding: [
        "Hold a comforting object and notice its weight and texture.",
        "Take a slow breath and name one thing that is supporting you now.",
        "If it feels welcome, recall one small detail you want to keep."
      ]
    },
    Disconnected: {
      themeLabel: "theme: coming back to yourself — choose one word",
      words: [
        { word: "Footprint", nuance: "Your body is here, leaving a little mark in this moment." },
        { word: "Warmth", nuance: "Notice where comfort can reach you." },
        { word: "Window", nuance: "Let one detail in the world meet your attention." },
        { word: "Heartbeat", nuance: "There is a steady rhythm beneath the noise." },
        { word: "Pebble", nuance: "One solid thing can help you find your footing." },
        { word: "Ribbon", nuance: "Follow one gentle sensation back to now." },
        { word: "Earth", nuance: "The ground is holding you without asking anything." },
        { word: "Name", nuance: "You are a person here, deserving care." }
      ],
      notes: [
        "You can return to this moment through one small sensation.",
        "There is no need to feel everything at once; start with what is near.",
        "Let the room be here with you, one detail at a time."
      ],
      grounding: [
        "Press your palms together and notice the warmth between them.",
        "Name your location, the day, and one color you can see.",
        "Feel the chair or floor holding your weight for three breaths."
      ]
    },
    Hopeful: {
      themeLabel: "theme: tending a small spark — choose one word",
      words: [
        { word: "Seedling", nuance: "Good things can begin before they look like much." },
        { word: "Sunrise", nuance: "A new possibility can arrive slowly." },
        { word: "Greenhouse", nuance: "Give your hope a little shelter and time." },
        { word: "Glimmer", nuance: "Small evidence of good is still evidence." },
        { word: "Firstpage", nuance: "You are allowed to begin before you feel ready." },
        { word: "Wildflower", nuance: "Growth does not need to follow someone else's plan." },
        { word: "Windowbox", nuance: "Tend what is close enough to reach." },
        { word: "Daybreak", nuance: "You can welcome what is possible without rushing." }
      ],
      notes: [
        "Let hope be a small light, not another demand to feel better.",
        "You can enjoy what is opening while still taking your time.",
        "Keep one part of this possibility close and see how it grows."
      ],
      grounding: [
        "Notice one sign of growth or care somewhere around you.",
        "Take a comfortable breath and imagine making room for possibility.",
        "Write one small thing you are looking forward to, however ordinary."
      ]
    },
    Curious: {
      themeLabel: "theme: following a small wonder — choose one word",
      words: [
        { word: "Magnifier", nuance: "A closer look can reveal a gentler answer." },
        { word: "Tidepool", nuance: "There is a whole world in a small pause." },
        { word: "Questionmark", nuance: "Curiosity can stay open without demanding certainty." },
        { word: "Moth", nuance: "Follow what draws your attention, softly." },
        { word: "Atlas", nuance: "There is more than one way to explore." },
        { word: "Seed", nuance: "A question can be the beginning of something." },
        { word: "Kaleidoscope", nuance: "A little movement can change what you notice." },
        { word: "Pocket", nuance: "Keep one small discovery for yourself." }
      ],
      notes: [
        "You do not need a reason to follow a harmless little curiosity.",
        "Try looking at the familiar from a different angle.",
        "Let a question lead somewhere interesting, even if it is only for a minute."
      ],
      grounding: [
        "Find one tiny detail nearby you have not noticed before.",
        "Ask yourself, 'what else could this be?' about something ordinary.",
        "Look around slowly and choose the color you are most curious about."
      ]
    },
    Frustrated: {
      themeLabel: "theme: loosening the knot — choose one word",
      words: [
        { word: "Knot", nuance: "You can loosen one strand without solving the whole tangle." },
        { word: "Steam", nuance: "Let a little pressure leave before you decide." },
        { word: "Reset", nuance: "A pause can be part of making progress." },
        { word: "Sandpaper", nuance: "Rough moments do not define the whole story." },
        { word: "Riverstone", nuance: "You can soften around what cannot move yet." },
        { word: "Doorway", nuance: "Step back before choosing whether to push or turn." },
        { word: "Pencil", nuance: "You are allowed to erase and try a different line." },
        { word: "Breeze", nuance: "Let the heat pass through before acting." }
      ],
      notes: [
        "It makes sense to feel irritated when something is not going the way you hoped.",
        "You can pause without giving up on what matters to you.",
        "Try changing one small part of the approach, not judging yourself."
      ],
      grounding: [
        "Relax your jaw, open your hands, and exhale slowly.",
        "Step away for a moment and look at something far across the room.",
        "Name what you can change right now and what can wait."
      ]
    },
    Tender: {
      themeLabel: "theme: treating yourself gently — choose one word",
      words: [
        { word: "Petal", nuance: "Softness can be strong enough for today." },
        { word: "Milkglass", nuance: "Let the edges of the moment be gentle." },
        { word: "Hearth", nuance: "Make a little room for warmth." },
        { word: "Lullaby", nuance: "Speak to yourself in a voice you would trust." },
        { word: "Velvet", nuance: "You do not have to toughen up to deserve care." },
        { word: "Dove", nuance: "Let peace arrive without needing to explain it." },
        { word: "Blossom", nuance: "Being open can be brave." },
        { word: "Cloudlet", nuance: "Let this feeling have space to move." }
      ],
      notes: [
        "You are allowed to be affected by things and still be okay.",
        "Meet yourself as you are, not as you think you should be.",
        "A gentle answer can be more useful than a harsh one."
      ],
      grounding: [
        "Place a hand somewhere comforting and take a soft breath.",
        "Wrap yourself in a layer of warmth and notice how it feels.",
        "Offer yourself one kind sentence, even if it feels unfamiliar."
      ]
    },
    Unmotivated: {
      themeLabel: "theme: a tiny beginning — choose one word",
      words: [
        { word: "Matchstick", nuance: "One small spark is enough to begin." },
        { word: "Checkbox", nuance: "Choose a task so small it feels kind." },
        { word: "Firststep", nuance: "You only need to start, not finish everything." },
        { word: "Pebble", nuance: "A little movement still changes the path." },
        { word: "Draft", nuance: "It can be messy and still count." },
        { word: "Doorstop", nuance: "Make the doorway easier to enter." },
        { word: "Timer", nuance: "A few minutes is a complete experiment." },
        { word: "Sprout", nuance: "Energy can grow after you begin." }
      ],
      notes: [
        "Motivation does not have to arrive before you take one tiny step.",
        "Make the start smaller, softer, and easier to leave if needed.",
        "A short attempt is worthwhile even if it does not become a whole session."
      ],
      grounding: [
        "Pick up one object and put it where it belongs.",
        "Set a two-minute timer for the easiest part of one task.",
        "Stand, stretch, and choose just one next action."
      ]
    },
    Overthinking: {
      themeLabel: "theme: setting a thought down — choose one word",
      words: [
        { word: "Bookmark", nuance: "You can return to this thought later." },
        { word: "Cloud", nuance: "A thought can pass without needing an answer." },
        { word: "Margins", nuance: "Leave a little white space around the question." },
        { word: "Pebble", nuance: "Set down one worry for the next few minutes." },
        { word: "Metronome", nuance: "Come back to the simple rhythm of now." },
        { word: "Envelope", nuance: "You do not need to open every question tonight." },
        { word: "Quietlake", nuance: "Let the surface settle before looking for details." },
        { word: "Pause", nuance: "Not every thought needs a response." }
      ],
      notes: [
        "Thinking about it again is not the same as solving it; you may pause.",
        "Write the thought somewhere safe, then give your attention a softer place to land.",
        "You can decide what deserves your energy after a little rest."
      ],
      grounding: [
        "Name five things you see, slowly and without interpreting them.",
        "Write your repeating thought on paper and set it aside for now.",
        "Count three unhurried exhales, starting over whenever you need."
      ]
    },
    Transitioning: {
      themeLabel: "theme: crossing gently — choose one word",
      words: [
        { word: "Threshold", nuance: "You can pause between what was and what comes next." },
        { word: "Suitcase", nuance: "Carry only what still belongs with you." },
        { word: "Bridge", nuance: "One side at a time is how crossings happen." },
        { word: "Cocoon", nuance: "An in-between season can be a place to change." },
        { word: "Compass", nuance: "Your values can travel with you." },
        { word: "Station", nuance: "Waiting here does not mean you are stuck." },
        { word: "Tide", nuance: "Change can move in and out at its own pace." },
        { word: "Newleaf", nuance: "You can begin again without erasing what came before." }
      ],
      notes: [
        "It is okay to miss what was and still make room for what is next.",
        "You do not have to feel ready every minute of a change.",
        "Let this transition be made of small crossings, not one leap."
      ],
      grounding: [
        "Name one thing you are carrying forward and one thing you can set down.",
        "Feel your feet on the floor and take a breath for this exact moment.",
        "Find a doorway nearby and notice the space on both sides of it."
      ]
    },
    Proud: {
      themeLabel: "theme: letting your effort count — choose one word",
      words: [
        { word: "Ribbon", nuance: "Mark this moment as something you did." },
        { word: "Summit", nuance: "Look back at how far you have already come." },
        { word: "Goldthread", nuance: "Your effort is woven through the result." },
        { word: "Milestone", nuance: "A small win is still worth noticing." },
        { word: "Applause", nuance: "You can celebrate without minimizing it." },
        { word: "Footprint", nuance: "You left your mark by showing up." },
        { word: "Crown", nuance: "Let yourself take up a little space." },
        { word: "Keepsake", nuance: "Keep a memory of what you made happen." }
      ],
      notes: [
        "You are allowed to feel good about something you worked for.",
        "Notice the care, patience, or courage it took to get here.",
        "Let this win be yours without comparing it to anyone else's."
      ],
      grounding: [
        "Say one thing you did well, out loud or quietly to yourself.",
        "Take a breath and let your shoulders open as you remember this moment.",
        "Write down one detail you want to remember about what you accomplished."
      ]
    },
    "Seeking Courage": {
      themeLabel: "theme: borrowing a little bravery — choose one word",
      words: [
        { word: "Match", nuance: "A small flame can be enough to take the first step." },
        { word: "Lionheart", nuance: "Courage can feel quiet and shaky." },
        { word: "Handle", nuance: "Find one part of this you can hold." },
        { word: "Openroad", nuance: "You can move forward without knowing every turn." },
        { word: "Shield", nuance: "Protect what matters while you try." },
        { word: "Voice", nuance: "Your honest words are allowed to take up space." },
        { word: "Dawn", nuance: "Begin before the fear has completely passed." },
        { word: "Stepstone", nuance: "You can cross one small distance at a time." }
      ],
      notes: [
        "Being nervous does not cancel out the courage it takes to try.",
        "You can ask for support and still be brave.",
        "Choose the smallest honest step toward what matters."
      ],
      grounding: [
        "Stand with both feet planted and take one steady breath.",
        "Name one person, skill, or value you can bring with you.",
        "Relax your hands and picture taking only the very next step."
      ]
    }
  },

  loadingLines: [
    "folding your paper slip...",
    "listening for the right words...",
    "compressing a quiet moment into lucky.zip...",
    "baking a fresh cookie in the mist...",
    "gathering your fortune..."
  ]
};
