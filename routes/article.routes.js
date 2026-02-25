const express = require('express');
const router = express.Router();
const articleController = require('../controllers/article.controller');
const auth = require('../middleware/auth.middleware');

// Public routes
router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);

// Protected routes
router.post('/', auth, articleController.createArticle);
router.get('/user/my-articles', auth, articleController.getUserArticles);
router.put('/:id', auth, articleController.updateArticle);
router.delete('/:id', auth, articleController.deleteArticle);

module.exports = router;
