// Exact unlock timestamp: January 1, 2027, 00:00:00 IST (Asia/Kolkata, UTC+05:30)
export const TARGET_ISO = '2027-01-01T00:00:00+05:30'
export const TARGET_TIMESTAMP = Date.parse(TARGET_ISO)

export const RECIPIENT = {
  fullName: 'Karen Blessie',
  shortName: 'Karen',
  ageTurning: 21,
  birthDateLabel: 'January 1, 2006',
  celebrationDateLabel: 'January 1, 2027',
  timezone: 'Asia/Kolkata',
  nicknames: [
    'Piggy',
    'Sweetie',
    'Sweetheart',
    'Kiddo',
    'Little Kraken',
    'Darling',
    'Dear',
    'My Love',
    'Shorty',
    'My Little Wife',
  ],
}

export const EARLY_ACCESS_MESSAGES = [
  {
    headline: 'EXCUSE ME MISS PIGGY 😭',
    body: 'Who gave you permission to sneak in before midnight? Shoo shoo, go eat a snack and wait like a good tiny human!',
    tag: 'CAUGHT RED-HANDED',
  },
  {
    headline: 'Who gave you permission to come here before midnight?',
    body: 'I literally put a giant glowing lock on the door and you STILL tried to poke it open. Classic Karen behavior. 🙄❤️',
    tag: 'PATIENCE = 0%',
  },
  {
    headline: "Your birthday boy is still preparing your surprise and you're already here? Naughty little creature.",
    body: 'Do you know how many virtual roses I had to arrange by hand while fighting sleep?! Respect the chef, madam!',
    tag: 'UNDER CONSTRUCTION',
  },
  {
    headline: 'GO BACK TO SLEEP, KIDDO. YOUR IDIOT HAS WORK TO DO. 😭❤️',
    body: 'Wrap yourself in a blanket, stop staring at the countdown, and come back when the clock hits 12:00 AM IST.',
    tag: 'CURFEW ENFORCED',
  },
  {
    headline: 'Someone is VERY impatient to see what her husband has prepared. 👉👈',
    body: 'Okay fine, I think it is ridiculously cute that you cannot wait… but NO. Still locked. Behave yourself, Sweetheart!',
    tag: 'VERY CUTE THOUGH',
  },
  {
    headline: 'Nice try, Little Kraken. But your surprise is still locked.',
    body: 'Not even all your tentacles can pry this timer open before January 1, 2027. I checked the math twice! 😌',
    tag: 'KRAKEN BLOCKED',
  },
  {
    headline: 'HEY SHORTY, STEP AWAY FROM THE SURPRISE. 🚨',
    body: 'Tiptoeing on your toes will NOT reach the midnight switch. Wait for IST to hit 00:00:00 like everyone else!',
    tag: 'HEIGHT CHECK FAILED',
  },
  {
    headline: 'You really thought you could outsmart your naughty guy? 😏',
    body: 'Nice effort clicking around, My Love. Unfortunately this lock runs on real Indian Standard Time, not Piggy Time.',
    tag: 'NICE TRY DARLING',
  },
  {
    headline: 'WAIT A SECOND… IS MY LITTLE WIFE PEEKING EARLY?!',
    body: 'I am calling the birthday police right now. Charge: being illegally adorable AND refusing to wait for midnight.',
    tag: 'BIRTHDAY POLICE',
  },
  {
    headline: 'Stop refreshing the page, Sweetie! 😂❤️',
    body: 'Refreshing 47 times will not make 2027 arrive faster. Just smile, drink water, and think about how lucky you are to have me.',
    tag: 'ANTI-REFRESH SHIELD',
  },
  {
    headline: 'Ooh, look at you trying to steal your gift early. 👉👈',
    body: 'Don’t worry, Dear — the second midnight strikes, this page opens by itself with fireworks, roses, and a lot of nonsense from me.',
    tag: 'COUNTING DOWN',
  },
  {
    headline: 'Hands off the ribbon, Miss Trouble! 🎀',
    body: 'You can keep poking this screen for giggles, but the real magic belongs to January 1, 2027 at 00:00:00 IST. Almost there, Baby!',
    tag: 'ALMOST MIDNIGHT',
  },
]

export const ROSE_CATEGORIES = [
  'All',
  'Compliments',
  'Cute Confessions',
  'Emotional Love',
  'Marriage Fantasies',
  'Naughty Teasing',
  'Spicy & Sweet',
  'Future Dreams',
]

export const ROSE_CATEGORY_STYLES = {
  Compliments: { color: '#ff7eb6', glow: 'rgba(255, 126, 182, 0.55)' },
  'Cute Confessions': { color: '#ffb3d1', glow: 'rgba(255, 179, 209, 0.55)' },
  'Emotional Love': { color: '#ff3b6b', glow: 'rgba(255, 59, 107, 0.6)' },
  'Marriage Fantasies': { color: '#ffd1a6', glow: 'rgba(255, 209, 166, 0.5)' },
  'Naughty Teasing': { color: '#ff4da6', glow: 'rgba(255, 77, 166, 0.6)' },
  'Spicy & Sweet': { color: '#ff2442', glow: 'rgba(255, 36, 66, 0.65)' },
  'Future Dreams': { color: '#d98bff', glow: 'rgba(217, 139, 255, 0.55)' },
}

// 39 completely unique, deeply personal rose messages across all 7 categories.
export const ROSE_MESSAGES = [
  // Compliments (6)
  {
    id: 1,
    category: 'Compliments',
    text: "You're the cutest tiny human I have ever seen.",
  },
  {
    id: 2,
    category: 'Compliments',
    text: "Your laugh genuinely rewires my entire brain from grumpy idiot mode to hopelessly-in-love mode in half a second.",
  },
  {
    id: 3,
    category: 'Compliments',
    text: "Even when you are half asleep, cranky, and threatening to fight everyone, you still look illegally pretty, Piggy.",
  },
  {
    id: 4,
    category: 'Compliments',
    text: "Shorty, the way you talk about random things you love is my absolute favorite soundtrack on planet Earth.",
  },
  {
    id: 5,
    category: 'Compliments',
    text: "How did nature pack this much kindness, chaos, beauty, and attitude into one tiny girl? Honestly unfair to everyone else.",
  },
  {
    id: 6,
    category: 'Compliments',
    text: "You make ordinary days feel golden just by existing in them, Sweetheart.",
  },

  // Cute Confessions (6)
  {
    id: 7,
    category: 'Cute Confessions',
    text: "My future wife, my favorite baby, and the person who makes me smile at my phone like an idiot.",
  },
  {
    id: 8,
    category: 'Cute Confessions',
    text: "Little Kraken, even when you destroy my peace, I still want you to destroy it tomorrow, the day after, and forever.",
  },
  {
    id: 9,
    category: 'Cute Confessions',
    text: "One day I want to annoy you in person instead of typing all these nonsense messages.",
  },
  {
    id: 10,
    category: 'Cute Confessions',
    text: "Sometimes I re-read our old chats from the very beginning just because I miss you even when we talked two minutes ago. 👉👈",
  },
  {
    id: 11,
    category: 'Cute Confessions',
    text: "Every time my phone buzzes and it's your name, I pretend to be chill for 0.2 seconds before opening it immediately.",
  },
  {
    id: 12,
    category: 'Cute Confessions',
    text: "I collect your weirdest questions and sweetest moments in my head like they are actual treasure, Kiddo.",
  },

  // Emotional Love (6)
  {
    id: 13,
    category: 'Emotional Love',
    text: "My favorite troublemaker, my sweetest weakness, and the only person I willingly surrender my peace to.",
  },
  {
    id: 14,
    category: 'Emotional Love',
    text: "You turned a boring guy's quiet little routine into a life I actually wake up excited for. I will never stop thanking God for March 20.",
  },
  {
    id: 15,
    category: 'Emotional Love',
    text: "Right from the start, you made me feel wanted, safe, and special in a way nobody else ever did.",
  },
  {
    id: 16,
    category: 'Emotional Love',
    text: "Loving you makes me want to be gentler, stronger, smarter, and actually worthy of the heart you trusted me with, Dear.",
  },
  {
    id: 17,
    category: 'Emotional Love',
    text: "If you ever doubt yourself on a heavy day, borrow my eyes for five minutes so you can see how breathtakingly precious you are to me.",
  },
  {
    id: 18,
    category: 'Emotional Love',
    text: "No matter how loud the world gets, your voice is the place my heart calls home, My Love.",
  },

  // Marriage Fantasies (6)
  {
    id: 19,
    category: 'Marriage Fantasies',
    text: "The woman whose face I want to see first every morning.",
  },
  {
    id: 20,
    category: 'Marriage Fantasies',
    text: "You're the girl I want to kiss goodnight and wake up beside every single day.",
  },
  {
    id: 21,
    category: 'Marriage Fantasies',
    text: "I keep daydreaming about putting a ring on your finger and casually dropping 'my wife' into every single conversation like a proud idiot.",
  },
  {
    id: 22,
    category: 'Marriage Fantasies',
    text: "I want our kitchen to have two mismatched mugs, your hair ties magically appearing everywhere, and you stealing my oversized hoodies forever.",
  },
  {
    id: 23,
    category: 'Marriage Fantasies',
    text: "Wait till we're married and I get legal permission to annoy you, pamper you, and hug you for 24 hours a day. No escapes, Little Wife. 😌",
  },
  {
    id: 24,
    category: 'Marriage Fantasies',
    text: "Even when we're eighty and wrinkly, I'm still going to call you Shorty, Piggy, and Kiddo while arguing over who makes better tea.",
  },

  // Naughty Teasing (5)
  {
    id: 25,
    category: 'Naughty Teasing',
    text: "You're so tiny and cute that sometimes I genuinely wonder how such a naughty creature contains so much trouble. 😭",
  },
  {
    id: 26,
    category: 'Naughty Teasing',
    text: "I am officially warning you: the moment I get my hands on those squishy cheeks, I am NOT letting go without a ransom of ten kisses.",
  },
  {
    id: 27,
    category: 'Naughty Teasing',
    text: "Calling you Piggy is my love language, calling you Shorty is a factual observation, and calling you My Wife is my endgame.",
  },
  {
    id: 28,
    category: 'Naughty Teasing',
    text: "Half the time you act like an innocent little angel, and the other half you say something that leaves me staring at the ceiling like 😳.",
  },
  {
    id: 29,
    category: 'Naughty Teasing',
    text: "You owe me infinite hugs, dramatic forehead kisses, and zero complaints when I tickle you for breathing too cutely.",
  },

  // Spicy & Sweet (5)
  {
    id: 30,
    category: 'Spicy & Sweet',
    text: "I want to hug you from behind while you're cooking and steal little kisses until you threaten to kick me out of the kitchen.",
  },
  {
    id: 31,
    category: 'Spicy & Sweet',
    text: "You're my favorite distraction, my favorite weakness, and my favorite person to have completely inappropriate thoughts about. 😏",
  },
  {
    id: 32,
    category: 'Spicy & Sweet',
    text: "Let's be honest, Darling — one slow kiss from you and all my self-control, productivity, and remaining brain cells vanish immediately.",
  },
  {
    id: 33,
    category: 'Spicy & Sweet',
    text: "My hands are very patiently waiting for the day they get to pull you close by your waist instead of holding this stupid glowing phone.",
  },
  {
    id: 34,
    category: 'Spicy & Sweet',
    text: "Careful how sweetly you say my name, Sweetie… you have no idea how fast you turn your cute guy into a dangerously clingy romantic.",
  },

  // Future Dreams (5)
  {
    id: 35,
    category: 'Future Dreams',
    text: "I want lazy Sunday sunrises where neither of us checks the clock and the only urgent task is pulling you closer under the blanket.",
  },
  {
    id: 36,
    category: 'Future Dreams',
    text: "One day we'll raise the most spoiled little puppy on earth, and yes, I'll probably be jealous whenever the puppy gets more cuddles than me.",
  },
  {
    id: 37,
    category: 'Future Dreams',
    text: "Two passports full of stamps, bad travel selfies, street food at midnight, and me holding your hand through every airport gate.",
  },
  {
    id: 38,
    category: 'Future Dreams',
    text: "Coming home after a tiring day, locking out the whole noisy world, and listening to every tiny detail of your day over warm dinner.",
  },
  {
    id: 39,
    category: 'Future Dreams',
    text: "Someday a tiny little family with your smile and my stubbornness — and me falling in love with you all over again every single chapter.",
  },
]

export const FUTURE_DREAMS = [
  {
    id: 'morning',
    title: 'Waking up beside you',
    tag: 'EVERY MORNING',
    illustration: 'morning',
    text: "Half-open sleepy eyes, messy hair, soft sunlight sneaking past the curtains, and me realizing — wait, I really got to keep my Little Piggy forever? Zero alarms allowed on Sundays.",
    whisper: "First kiss of the day belongs to me, non-negotiable.",
  },
  {
    id: 'kitchen-hug',
    title: 'Hugging you from behind',
    tag: 'KITCHEN CHAOS',
    illustration: 'kitchenHug',
    text: "While you're seriously stirring something delicious, I'll sneak right behind you, wrap both arms around your tiny waist, rest my chin on your shoulder, and steal kisses until you threaten me with a spoon. 😏",
    whisper: "Worth getting kicked out of the kitchen every single time.",
  },
  {
    id: 'cooking',
    title: 'Cooking dinner together',
    tag: 'LATE NIGHTS',
    illustration: 'cooking',
    text: "Soft playlist in the background, flour on your nose, me pretending to be a professional chef while actually just taste-testing and staring at you like an idiot. Even burnt pasta tastes like five-star magic with you.",
    whisper: "You chop, I taste-test & distract you. Fair deal!",
  },
  {
    id: 'puppy',
    title: 'Playing with our puppy',
    tag: 'PURE CHAOS',
    illustration: 'puppy',
    text: "One floppy-eared little troublemaker chasing both of us across the living room. You'll baby-talk it for hours while I act jealous — and then secretly spoil it even more than you do.",
    whisper: "Two little creatures ruining my peace at the same time. 😭❤️",
  },
  {
    id: 'after-work',
    title: 'Coming home to you',
    tag: 'SAFE PLACE',
    illustration: 'home',
    text: "After long, exhausting workdays, I just want to open our door, drop everything, pull you into the longest hug, and trade every silly story, complaint, and random thought about our day.",
    whisper: "No bad day survives five minutes of talking to you.",
  },
  {
    id: 'sunrise',
    title: 'Watching sunrises together',
    tag: 'QUIET MAGIC',
    illustration: 'sunrise',
    text: "Still half asleep, wrapped in one hoodie and one blanket, watching the sky melt from deep purple into pastel pink while my Little Kraken complains that it's too cold — then curls right into my chest.",
    whisper: "The sky is gorgeous, but I'll still look at you more.",
  },
  {
    id: 'travel',
    title: 'Trips around the world',
    tag: 'OUR MAP',
    illustration: 'travel',
    text: "Rainy hill stations, glowing neon cities, beaches at sunset, lost luggage, funny accents, matching snacks, and a thousand blurry photos we'll laugh at forever. Wherever we land, you're the destination.",
    whisper: "Window seat for you, hand-holding duty for me.",
  },
  {
    id: 'married',
    title: 'Getting married',
    tag: 'THE BIG DAY',
    illustration: 'married',
    text: "My hands shaking slightly, trying so hard not to cry like a baby the second I see you walk toward me — knowing the naughty little girl from my phone is officially becoming My Little Wife.",
    whisper: "Spoiler: I am 100% going to cry happy tears.",
  },
  {
    id: 'growing-old',
    title: 'Growing old together',
    tag: 'LIFETIME',
    illustration: 'growingOld',
    text: "Silver hair, rocking chairs, slow evening walks, creaky jokes, and me still teasing you about being tiny and impatient just like I did on January 1, 2027. Some loves never fade; they just get warmer.",
    whisper: "Still obsessed with you at age 85. Watch me.",
  },
  {
    id: 'family',
    title: 'Building a family someday',
    tag: 'OUR LEGACY',
    illustration: 'family',
    text: "A loud, cozy home overflowing with giggles, bedtime stories, warm hugs, and tiny footsteps. Watching you be a loving mama someday might actually break my heart from how proud and lucky I'll feel.",
    whisper: "A whole little world built from the evening of March 20.",
  },
]

export const LOVE_STORY_TIMELINE = [
  {
    date: 'Evening of March 20',
    title: 'The moment everything quietly changed',
    paragraphs: [
      "Before that evening, life was honestly pretty ordinary. Days looked the same, nights were quiet, and I had zero clue that one tiny decision was about to flip my whole world upside down.",
      "And then I sent you a request.",
      "Looking back now, it feels funny how something so small — just a single click, a tiny digital knock — became the exact doorway that brought you into my life.",
    ],
  },
  {
    date: 'First Conversations',
    title: 'Memories, weird questions & effortless chaos',
    paragraphs: [
      "Somehow talking to you never felt forced or awkward. One conversation stretched into another, then another, until I was catching myself grinning at the screen for no logical reason.",
      "We shared old memories, threw the weirdest questions at each other, discovered little common interests that felt suspiciously meant to be, and turned completely random hours into some of the best memories of my life.",
    ],
  },
  {
    date: 'Falling Hard',
    title: 'How a tiny naughty baby stole all my peace',
    paragraphs: [
      "Right from the start, you made me feel genuinely special. Not like an option, not like background noise — like somebody worth smiling for.",
      "And honestly? Half the time I still sit here blinking in disbelief wondering how I got this lucky. Did I do something heroic in a past life to deserve a girl this loving, this tiny, this hilarious, and this wonderfully naughty? 😭",
    ],
  },
  {
    date: 'Right Here, Right Now',
    title: 'The guy I want to become for you',
    paragraphs: [
      "I am deeply, endlessly grateful for your love, Karen. Every teasing nickname, every soft moment, every late-night laugh means more to me than I know how to put cleanly into paragraphs.",
      "You make me want to become the strongest, kindest, steadiest man you deserve — the one who protects your peace, chases away your worries, and keeps making you laugh even on the toughest days.",
      "Because the honest truth is simple: I can't imagine my life without you anymore. And I really, really don't ever want to try.",
    ],
  },
]

export const FINAL_LETTER_PARAGRAPHS = [
  "My dearest Karen Blessie — my Piggy, my Sweetie, my Sweetheart, my Kiddo, my chaotic Little Kraken, my Darling, my Shorty, my Love, and the girl I desperately want to call My Little Wife... 👉👈❤️",
  "HAPPY TWENTY-FIRST BIRTHDAY, BABY!! Wait — pause and think about that for a second. You're officially 21 now, and somehow I am the ridiculously lucky idiot who gets to celebrate both your birthday AND the start of a brand-new year loving you.",
  "I don't think you realize how absurdly happy you make me. Before March 20, I was just a boring guy drifting through ordinary days. Then you barged in with your tiny size, huge heart, dangerous cuteness, weird questions, and zero respect for my sanity — and suddenly life turned colorful, warm, funny, and worth dreaming about.",
  "Thank you for loving me the way you do. Thank you for making me feel special, for staying sweet even when I'm annoying, for laughing at my dumb jokes, and for letting me build these ridiculous little dreams about waking up beside you, hugging you in the kitchen, getting a goofy puppy, traveling everywhere, and eventually dragging you into marriage with me. 😭",
  "In 2027, I want to love you even better than I did before. I want to show up for you properly, grow into a man you're fiercely proud to hold hands with, tease you until you threaten to block me, protect your soft heart, and give you a lifetime of memories that make your eyes sparkle.",
  "I know I say crazy, exaggerated, slightly naughty things to you half the time — okay, maybe 85% of the time — but underneath every joke is the most serious feeling I have ever carried in my chest: I adore you completely, deeply, and hopelessly.",
  "So tonight, make the biggest birthday wish while all 21 candles fade into smoke. Smile your brightest smile, enjoy the very first hours of your new year, and never forget that somewhere right now there's a slightly crazy guy smiling like a fool because you're his favorite human being on earth.",
]

export const FINAL_SIGNATURE_LINES = [
  'Happy Birthday, my Sweetie.',
  'Happy New Year, my Love.',
  'Happy 21st to the girl I want to call my wife someday.',
  'I love you more than I can ever explain.',
  'Your naughty guy, who is still waiting for his tiny wife. 👉👈❤️',
]
