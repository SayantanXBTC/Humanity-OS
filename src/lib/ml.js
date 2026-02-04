
const emotionMap = {
  joy: [
    "happy", "joy", "joyful", "excited", "amazing", "great",
    "good", "love", "wonderful", "fantastic", "glad",
    "delighted", "ecstatic", "cheerful", "blessed"
  ],
  calm: [
    "calm", "relaxed", "peaceful", "serene", "chill",
    "rested", "unbothered", "okay", "fine"
  ],
  sadness: [
    "sad", "down", "unhappy", "depressed", "hopeless",
    "heartbroken", "lonely", "cry", "crying", "upset"
  ],
  anger: [
    "angry", "mad", "furious", "pissed", "irritated",
    "annoyed", "rage", "frustrated"
  ],
  stress: [
    "stressed", "pressure", "overworked", "exhausted",
    "tired", "burned", "burnt", "drained"
  ],
  anxiety: [
    "anxious", "worried", "scared", "fearful", "nervous",
    "panicking", "overthinking", "uneasy"
  ]
};
const emojiMap = {
  joy: ["😁","😊","😄","😍","🤗","🙂"],
  sadness: ["😢","😭","🥺","😞","😔"],
  anger: ["😡","😠","🤬"],
  anxiety: ["😰","😨","😥"],
  stress: ["😫","😩","😓"],
  calm: ["😌","🙏"]
};

// NEGATION WORDS
const negations = ["not","never","no","dont","don't","isn't","wasn't"];

// STRONG INTENSIFIERS
const intensifiers = ["very","really","super","extremely","so","too","incredibly"];

// CONTEXT PHRASES
const contextPhrases = [
  { key: "i feel like giving up", emotion: "sadness", boost: 50 },
  { key: "im overwhelmed", emotion: "stress", boost: 40 },
  { key: "panic attack", emotion: "anxiety", boost: 45 },
  { key: "i feel amazing", emotion: "joy", boost: 40 },
  { key: "everything is fine", emotion: "calm", boost: 30 },
  { key: "i hate my life", emotion: "sadness", boost: 60 },
  { key: "i feel so lost", emotion: "sadness", boost: 35 }
];

export function analyzeMood(text = "") {
  if (!text.trim())
    return { mood: "Neutral", score: 50, emotion: "neutral", confidence: 0.5 };

  const lower = text.toLowerCase();
  const tokens = lower.split(/[\s.,!?]+/).filter(Boolean);

  let emotionScores = {
    joy: 0, calm: 0, sadness: 0, anger: 0, stress: 0, anxiety: 0
  };

  // ---------------------------------------------------------
  // TOKEN EMOTION MATCHING
  // ---------------------------------------------------------
  tokens.forEach((word, i) => {
    for (const emo in emotionMap) {
      if (emotionMap[emo].includes(word)) {
        let boost = 15; 

        // Intensifier support
        if (tokens[i - 1] && intensifiers.includes(tokens[i - 1])) {
          boost += 10;
        }

        emotionScores[emo] += boost;
      }
    }
  });

  // ---------------------------------------------------------
  // NEGATION HANDLING
  // ---------------------------------------------------------
  tokens.forEach((w, i) => {
    if (negations.includes(w) && tokens[i + 1]) {
      for (const emo in emotionMap) {
        if (emotionMap[emo].includes(tokens[i + 1])) {
          emotionScores[emo] -= 20; // stronger negation
        }
      }
    }
  });

  // ---------------------------------------------------------
  // EMOJI EMOTION DETECTION
  // ---------------------------------------------------------
  for (const emo in emojiMap) {
    emojiMap[emo].forEach(emoji => {
      if (text.includes(emoji)) emotionScores[emo] += 20;
    });
  }

  // ---------------------------------------------------------
  // CONTEXT PHRASES
  // ---------------------------------------------------------
  contextPhrases.forEach(p => {
    if (lower.includes(p.key)) {
      emotionScores[p.emotion] += p.boost;
    }
  });

  const sorted = Object.entries(emotionScores).sort((a,b) => b[1] - a[1]);
  const [dominantEmotion, domScore] = sorted[0];

  // Avoid "Neutral for everything"
  if (domScore === 0) {
    return {
      mood: "Neutral",
      score: 50,
      emotion: "neutral",
      confidence: 0.3
    };
  }

  // ---------------------------------------------------------
  // SCORE MAPPING 
  // ---------------------------------------------------------
  const moodScoreBoost = {
    joy: +35,
    calm: +20,
    sadness: -35,
    anger: -40,
    stress: -30,
    anxiety: -32
  };

  let score = 50 + moodScoreBoost[dominantEmotion];

  // Normalize
  score = Math.max(0, Math.min(100, score));

  const mood =
    score >= 65 ? "Positive" :
    score <= 45 ? "Negative" :
    "Neutral";

  return {
    mood,
    score,
    emotion: dominantEmotion,
    confidence: Math.min(1, domScore / 60).toFixed(2)
  };
}
