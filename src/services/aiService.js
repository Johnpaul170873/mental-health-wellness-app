import { fallbackMessages } from './fallbackMessages'



export async function getAiMessage(prompt) {
  // Check muna kung may key, kung wala, diretso Fallback agad
  if (!GROQ_API_KEY) {
    console.warn("⚠️ No API Key found. Using fallback.");
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];
  }

  try {
    console.log("🚀 Connecting to Groq Cloud (Llama 3)...");
    
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", 
        messages: [
          {
            role: "system",
            content: "You are a supportive mental health assistant named MindWell. Give short, calming, and empathetic responses in 1 or 2 sentences."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 150
      })
    });

    if (!response.ok) {
        const errDetails = await response.json();
        console.error("🔍 Groq Error Details:", errDetails);
        throw new Error(`Groq API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices[0].message.content) {
      return data.choices[0].message.content;
    }

    throw new Error("Invalid format from Groq");

  } catch (error) {
    console.warn("⚠️ Error encountered:", error.message);
    const random = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];
    return random;
  }
}