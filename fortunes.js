// Nine numbered notes for each feeling. The scenic words live in logic/fortune.js.
const FORTUNE_DATA = {
  feelings: {
    overwhelmed: {
      notes: [
        "One small task is enough for this hour.",
        "You can set the rest of the list down.",
        "A crowded mind can still take one quiet breath.",
        "You do not have to answer everything at once.",
        "The pile can wait while you steady your hands.",
        "Smaller is still real progress.",
        "Let the loudest worry stand aside for a minute.",
        "You are allowed to move slowly through a full day.",
        "Nothing in this moment needs the whole solution."
      ],
      grounding: [
        "Name one thing you can finish in the next ten minutes.",
        "Put both feet on the floor and exhale longer than you inhale.",
        "Look at one still object and soften your jaw.",
        "Unclench your hands and drop your shoulders.",
        "Count five things you can see from where you sit.",
        "Press your palms together and take one slow breath.",
        "Trace a circle on the table with one finger.",
        "Drink a sip of water before the next decision.",
        "Rest one hand on your chest and feel one breath arrive."
      ]
    },
    stuck: {
      notes: [
        "A tiny start counts as movement.",
        "You can turn the problem and look again.",
        "Waiting for perfect can wait a little longer.",
        "One sentence, one step, one try.",
        "The stuck feeling can sit beside you without driving.",
        "Change the room, then try the same thing once more.",
        "An unfinished start is still a start.",
        "You only need the next inch of the path.",
        "Soft effort still moves a heavy day."
      ],
      grounding: [
        "Stand up and take two steps, then sit back down.",
        "Roll your shoulders and look toward the farthest corner.",
        "Write one honest sentence and stop.",
        "Stretch both arms overhead and breathe out.",
        "Open a window or turn toward any light.",
        "Shake out your hands for five seconds.",
        "Name the very next physical action, not the whole plan.",
        "Place both feet flat and press down gently.",
        "Look away from the screen for three slow breaths."
      ]
    },
    heavy: {
      notes: [
        "The weight is real, and so is your right to rest.",
        "You can put part of this down.",
        "Warmth counts as care.",
        "You do not have to be bright to be okay.",
        "A slow evening is a complete evening.",
        "Let your shoulders drop before you decide anything.",
        "Gentleness is a way through, not a detour.",
        "You can be tired and still be worthy of quiet.",
        "Rest is part of carrying this, not a failure of it."
      ],
      grounding: [
        "Wrap your arms around yourself for one breath.",
        "Wash your hands in warm water, or imagine that you did.",
        "Inhale for four, and exhale for six.",
        "Lean back in your chair and let it hold you.",
        "Soften your eyes and look at something nearby.",
        "Drop your shoulders on the next exhale.",
        "Hold a warm cup, or rest your hands in your lap.",
        "Name one kind thing your body did for you today.",
        "Stay with one slow breath before you move."
      ]
    },
    restless: {
      notes: [
        "Your energy can pace without needing a finish line.",
        "A short walk can hold what your mind is spinning.",
        "You can give the buzz a small, kind job.",
        "Stillness can be brief and still help.",
        "The urge to move is information, not an order.",
        "One calm minute can sit inside a busy hour.",
        "You can send the spark into one gentle action.",
        "Restlessness can soften without being shut down.",
        "There is room for both motion and ease."
      ],
      grounding: [
        "Tap each finger to your thumb, one at a time.",
        "Roll your ankles in a slow circle.",
        "Look out a window and find the farthest point.",
        "Plant both feet and sway just a little.",
        "Breathe in, then hum the breath out.",
        "Press your feet down, then release.",
        "Shake your arms once, then let them hang.",
        "Count a rectangle in the room: four corners, slowly.",
        "Set a hand on the table and feel it hold still."
      ]
    },
    "need a sign": {
      notes: [
        "A small good thing can be the sign.",
        "You are already moving toward what you asked for.",
        "The next kind choice is a direction.",
        "You do not need a louder signal to trust yourself.",
        "This pause can be the sign you were waiting to notice.",
        "Hope can be quiet and still be true.",
        "Look for one ordinary mercy nearby.",
        "The path can show itself one step after you begin.",
        "You are allowed to take this as encouragement."
      ],
      grounding: [
        "Find one pleasant color in the room and name it.",
        "Place a hand over your heart for one breath.",
        "Notice one sound that is not urgent.",
        "Smile with just your eyes, then let it go.",
        "Look at your hands and thank them for one thing.",
        "Breathe in something kind you can smell or remember.",
        "Turn your face toward the brightest soft light.",
        "Say your name quietly, then one true sentence.",
        "Let the next breath be the sign for this minute."
      ]
    }
  },
  loadingLines: [
    "listening for the word that called you...",
    "folding the letters into a note...",
    "keeping the cookie in view..."
  ]
};

if (typeof module === "object" && module.exports) module.exports = FORTUNE_DATA;
