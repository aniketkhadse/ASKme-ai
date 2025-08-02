import axios from "axios";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;


export const getGeminiResponse = async (text) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: text,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const result = response.data.candidates[0]?.content?.parts[0]?.text;
    return result || "No response from Gemini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error talking to Gemini.";
  }
};
