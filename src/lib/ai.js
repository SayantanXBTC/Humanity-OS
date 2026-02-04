import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const roleMap = {
  user: "user",
  bot: "model",
  therapist: "model",
};

export async function therapistReply(history, userMessage) {
  try {
    if (!apiKey) {
      console.error("Missing VITE_GEMINI_API_KEY");
      return "I'm having trouble connecting right now. Please check that the API key is configured properly.";
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",  
      systemInstruction: `
You are NeuraCare — an empathetic, warm therapist.
Provide reflective, supportive responses.
Avoid generic advice or medical claims.
Give natural 4–6 sentence replies.
`
    });


    let cleanedHistory = history
      .map(m => {
        const role = roleMap[m.from];
        if (!role) return null;

        return {
          role,
          parts: [{ text: m.text }]
        };
      })
      .filter(Boolean);


    while (cleanedHistory.length && cleanedHistory[0].role === "model") {
      cleanedHistory.shift();
    }

    const chat = model.startChat({ history: cleanedHistory });


    const result = await chat.sendMessage([{ text: userMessage }]);

    const response = await result.response.text();

    return response;

  } catch (error) {
    console.error("GEMINI ERROR:", error);
    
    if (error.message?.includes('API_KEY_INVALID')) {
      return "I'm having trouble with my connection. The API key might need to be updated.";
    }
    if (error.message?.includes('QUOTA_EXCEEDED')) {
      return "I'm temporarily unavailable due to usage limits. Please try again later.";
    }
    
    return "I'm here with you. Something interrupted my reflection — try sharing that again?";
  }
}
