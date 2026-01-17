import { pipeline, env } from '@xenova/transformers';

// 1. CONFIG: Tell the library where to look for models
// We allow remote models so it can download from Hugging Face if not in cache
env.allowLocalModels = false; 
env.useBrowserCache = true;

let localPipe = null;

/**
 * Runs inference using a local browser-based model.
 * Falls back here if the school network blocks the API.
 */
async function runLocalInference(text) {
  try {
    if (!localPipe) {
      console.log("📥 Loading local model (this may take a minute)...");
      // Use 'small' version for speed and reliability in browser
      localPipe = await pipeline('text2text-generation', 'Xenova/flan-t5-small');
    }

    const output = await localPipe(text, { 
      max_new_tokens: 50,
      temperature: 0.7 
    });

    return output[0].generated_text;
  } catch (err) {
    console.error("❌ Local inference failed:", err);
    return "Error: Local AI could not initialize.";
  }
}

/**
 * PRIMARY FUNCTION: Tries the Online API, then falls back to Local.
 */
export async function getAIResponse(userPrompt) {
  const API_URL = "https://router.huggingface.co/hf-inference/models/google/flan-t5-large";

  try {
    console.log("🌐 Attempting Online API...");
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: userPrompt }),
      // Timeout after 5 seconds if school network is hanging
      signal: AbortSignal.timeout(5000) 
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const result = await response.json();
    return result[0].generated_text;

  } catch (error) {
    console.warn("⚠️ Online AI failed/blocked. Switching to LOCAL FALLBACK...", error.message);
    return await runLocalInference(userPrompt);
  }
}