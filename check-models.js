require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("No API key found!");
        return;
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        // List models is not directly on genAI in all versions, let's try fetch-based if SDK doesn't expose it well
        // Actually, let's try the REST approach or just try common names
        const modelNames = [
            "gemini-2.0-flash",
            "gemini-1.5-flash",
            "gemini-1.5-flash-8b",
            "gemini-pro"
        ];

        console.log("Checking models (v1 and v1beta)...");
        for (const name of modelNames) {
            for (const apiVersion of ["v1", "v1beta"]) {
                try {
                    const model = genAI.getGenerativeModel({ model: name }, { apiVersion });
                    // Using a very short prompt to save tokens
                    const result = await model.generateContent("hi");
                    console.log(`✅ [${name}] (${apiVersion}) is VALID and accessible.`);
                } catch (e) {
                    const status = e.message.includes("404") ? "404" : (e.message.includes("429") ? "429" : e.message.split('\n')[0]);
                    console.log(`❌ [${name}] (${apiVersion}) failed: ${status}`);
                }
            }
        }
    } catch (err) {
        console.error("Listing failed:", err.message);
    }
}

listModels();
