const axios = require('axios');
require('dotenv').config();

const geminiApiKey = process.env.GEMINI_API_KEY;
const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
const geminiBaseUrl = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/models';

/**
 * Port of Java getAiAssistance using axios (mirroring RestTemplate).
 * Returns null on any error to prevent error strings being placed in UI fields.
 */
const getAiAssistance = async (prompt) => {
    if (!geminiApiKey || geminiApiKey.trim() === "") {
        console.error("AI assistance is currently unavailable (API Key missing).");
        return null;
    }

    const modelName = geminiModel.trim();
    const baseUrl = geminiBaseUrl.trim();
    const apiKey = geminiApiKey.trim();

    const url = `${baseUrl}/${modelName}:generateContent?key=${apiKey}`;

    console.log(`Calling Gemini API on model: ${modelName}`);

    const requestBody = {
        contents: [
            {
                parts: [
                    {
                        text: prompt
                    }
                ]
            }
        ]
    };

    try {
        const response = await axios.post(url, requestBody, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.data) {
            console.error("Received null response from Gemini API");
            return null;
        }

        return extractResponseText(response.data);
    } catch (err) {
        // Log the error on the server for debugging, but return null to caller
        if (err.response && err.response.data && err.response.data.error) {
            console.error("Gemini API Error:", err.response.data.error.message);
        } else {
            console.error("Failed to call AI service:", err.message);
        }
        return null; // IMPORTANT: return null, not an error string, to avoid showing it in UI
    }
};

/**
 * Port of Java extractResponseText
 */
const extractResponseText = (response) => {
    try {
        if (response.error) {
            console.error("Gemini response contained an error:", response.error.message);
            return null; // Return null, not an error string
        }

        const candidates = response.candidates;
        if (!candidates || candidates.length === 0) {
            console.warn("No candidates returned from Gemini.");
            return null;
        }

        const content = candidates[0].content;
        const parts = content ? content.parts : null;
        if (!parts || parts.length === 0) {
            return null;
        }

        return parts[0].text;
    } catch (e) {
        console.error("Failed to parse AI response:", e.message);
        return null;
    }
};

/**
 * Port of Java searchOnline
 */
exports.searchOnline = async (query) => {
    const prompt = `Act as a technical knowledge assistant. Provide a high-quality technical summary about '${query}' from online sources. Focus on architecture, best practices, and trends. Output in markdown format.`;
    return await getAiAssistance(prompt) || "Information currently unavailable.";
};

/**
 * Port of Java summarize
 */
exports.generateSummary = async (content) => {
    const prompt = `Summarize the following technical article in 2-3 concise sentences. Content: ${content}`;
    return await getAiAssistance(prompt) || content.substring(0, 150) + "...";
};

/**
 * Port of Java expandBullets
 */
exports.expandBullets = async (bullets) => {
    const prompt = `Expand the following bullet points into a professional, well-structured paragraph for a technical article: ${bullets}`;
    return await getAiAssistance(prompt) || bullets;
};

/**
 * Port of Java suggestTags
 */
exports.suggestTags = async (content) => {
    const prompt = `Suggest 3-5 technical tags (comma-separated) for the following content. Only return the tags: ${content}`;
    return await getAiAssistance(prompt) || "Tech, Software";
};

/**
 * Port of Java improveContent with type-specific prompts
 */
exports.improveContent = async (content, type) => {
    let instruction = "Rewrite the following technical content to be clearer, more concise, and grammatically perfect, while maintaining its professional tone. Focus on technical accuracy: ";

    if (type === 'grammar') {
        instruction = "Fix all grammar, spelling, and punctuation errors in this technical content while maintaining its professional tone: ";
    } else if (type === 'concise') {
        instruction = "Rewrite this technical content to be as concise as possible while retaining all professional meaning: ";
    } else if (type === 'clearer') {
        instruction = "Rewrite this to be easier to read while maintaining technical correctness: ";
    }

    return await getAiAssistance(instruction + content) || content;
};

/**
 * Port of Java suggestTitle
 */
exports.suggestTitle = async (content) => {
    const prompt = `Based on the following technical content, suggest a compelling, high-signal, and SEO-friendly title that would appeal to software engineers and tech leaders. Only return the title: ${content}`;
    return await getAiAssistance(prompt) || null; // Return null to let frontend handle the empty case
};

// Legacy support
exports.getTitle = exports.suggestTitle;
