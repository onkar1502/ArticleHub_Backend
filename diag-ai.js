require('dotenv').config();
const aiService = require('./services/ai.service');

async function test() {
    console.log("Testing AI Service...");
    try {
        console.log("1. Testing Suggest Title...");
        const title = await aiService.suggestTitle("<p>Python is a great language for data science and AI.</p>");
        console.log("Result Title:", title);

        console.log("\n2. Testing Suggest Tags...");
        const tags = await aiService.suggestTags("<p>React, Node.js, and Express are popular for web dev.</p>");
        console.log("Result Tags:", tags);

        console.log("\n3. Testing Summary...");
        const summary = await aiService.generateSummary("This is a long article about the history of computer science from the early days of Babbage to modern quantum computing.");
        console.log("Result Summary:", summary);

    } catch (err) {
        console.error("CATASTROPHIC ERROR:", err);
    }
}

test();
