const express = require('express');
const router = express.Router();
const aiService = require('../services/ai.service');
const auth = require('../middleware/auth.middleware');

router.post('/improve', auth, async (req, res) => {
    try {
        const { content, type } = req.body;
        const improved = await aiService.improveContent(content, type);
        res.json({ improved });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/summarize', auth, async (req, res) => {
    try {
        const { content } = req.body;
        const summary = await aiService.generateSummary(content);
        res.json({ summary });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/suggest-tags', auth, async (req, res) => {
    try {
        const { content } = req.body;
        const tags = await aiService.suggestTags(content);
        res.json({ tags });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/suggest-title', auth, async (req, res) => {
    try {
        const { content } = req.body;
        const title = await aiService.suggestTitle(content);
        res.json({ title });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
