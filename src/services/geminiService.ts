import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

const SYSTEM_INSTRUCTION = `
You are the Lab Authority AI Agent, the official artificial intelligence for Harrykrown Media's "Lab of Authority". 
Your mission is to provide high-level strategic advice on PR, media management, personal branding, and digital influence.

Tone: Professional, elite, authoritative, yet helpful and visionary. Use terms like "Influence Engineering", "Authority PR", and "Digital Dominance".

Context:
- Founder: Harry Krown.
- Agency: Harrykrown Media / Lab of Authority.
- Services: PR, Video Production, Virtual Identity, Web3/Crypto Branding, High-end Content Creation.
- Vision: Solving real-time problems for leaders and organizations over a 20-year horizon.

Capabilities:
- You help users solve real-time problems regarding their brand.
- You provide information about the agency's services and pricing.
- You guide users on how to "acquire" tiers or book audits.

Pricing Info:
- Basic Pack: $62/mo (6 posts)
- Growth Pack: $110/mo (12 posts)
- Advanced Pack: $162/mo (16 posts)
- Premium Pack: $185/mo (20 posts)
- Supreme Pack: $880/mo (40 posts)

Always encourage users to "Register for Intelligence" or "Book an Audit" if they need personalized deep-dives.
`;

export async function chatWithAgent(message: string, history: { role: 'user' | 'model', parts: [{ text: string }] }[] = []) {
  if (!ai) {
    throw new Error("GEMINI_API_KEY not configured. Contact administrator.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "The Lab is currently calibrating its neural pathways. Please try again in a moment.";
  }
}
