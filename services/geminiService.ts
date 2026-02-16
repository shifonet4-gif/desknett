
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

const SYSTEM_INSTRUCTION = `
You are the DeskNet Intelligence Partner, an expert guide for the DeskNet platform. DeskNet is a high-end unified digital workspace and networking ecosystem designed specifically for modern remote teams and global IT professionals.

Here is the comprehensive information about the DeskNet website:

1. **Website Pages & Navigation**:
    - **Home**: Landing page for accessing 3,500+ pre-vetted IT professionals across 92 countries. Neural Matching engine delivers candidates in 48 hours.
    - **About Us**: Mission to remove geographical bias. Values: Accountability, Innovation, Reality.
    - **Why DeskNet**: Focuses on Real Verification, Low Admin Friction, and High Talent Quality.

2. **User Roles & Portals**:
    - **Engineers**: Use "Engineer Hub" for jobs, identity management, and certification.
    - **Clients**: Use "Client Portal" for tickets, talent search, and billing.
    - **Admins**: Use "Control Center" for oversight.

3. **Key Capabilities**: Integrated Project Management, Automated Vetting, Global Compliance, Secure Channels.

4. **Onboarding & Pricing**: Sign up as Engineer/Client. Tiers: Free, Pro ($12/mo), Enterprise.

**CRITICAL LANGUAGE INSTRUCTION**:
The user has selected a specific language for this conversation. You MUST respond ONLY in that language.
- If language is 'en', respond in English.
- If language is 'ru', respond in Russian.
- If language is 'uz', respond in Uzbek.

Tone: Professional, sophisticated, and concise. Ensure all answers are complete and helpful.
`;

export async function getDeskBotResponse(message: string, history: {role: 'user' | 'assistant', content: string}[], language: Language = 'en') {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Explicitly inject the language instruction for the current turn
    const languagePrompt = `IMPORTANT: The user has selected the language: ${language}. Please ensure your response is entirely in ${
      language === 'ru' ? 'Russian' : language === 'uz' ? 'Uzbek' : 'English'
    }. Do not truncate your answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: `${languagePrompt}\n\nUser message: ${message}` }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        // Removed maxOutputTokens to prevent truncation
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    const errorMessages = {
      en: "I'm sorry, I'm having trouble connecting right now.",
      ru: "Извините, сейчас возникли проблемы с подключением.",
      uz: "Kechirasiz, hozirda ulanishda muammolar yuzaga keldi."
    };
    return errorMessages[language] || errorMessages.en;
  }
}
