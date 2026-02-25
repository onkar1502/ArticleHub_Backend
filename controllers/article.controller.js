const { Article, User } = require('../models');
const { Op } = require('sequelize');

exports.createArticle = async (req, res) => {
    try {
        const { title, content, summary, category, tags, coverImage } = req.body;
        const article = await Article.create({
            title,
            content,
            summary,
            category,
            tags,
            coverImage,
            authorId: req.user.id,
        });
        res.status(201).json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllArticles = async (req, res) => {
    try {
        const { search, category, tags } = req.query;
        let where = {};

        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { content: { [Op.like]: `%${search}%` } },
            ];
        }

        if (category) {
            where.category = category;
        }

        if (tags) {
            where.tags = { [Op.like]: `%${tags}%` };
        }

        const articles = await Article.findAll({
            where,
            include: [{ model: User, as: 'author', attributes: ['username'] }],
            order: [['createdAt', 'DESC']],
        });
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getArticleById = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id, {
            include: [{ model: User, as: 'author', attributes: ['username', 'email'] }],
        });
        if (!article) return res.status(404).json({ message: 'Article not found' });
        res.json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateArticle = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ message: 'Article not found' });

        if (article.authorId !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized to edit this article' });
        }

        await article.update(req.body);
        res.json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteArticle = async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ message: 'Article not found' });

        if (article.authorId !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized to delete this article' });
        }

        await article.destroy();
        res.json({ message: 'Article deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getUserArticles = async (req, res) => {
    try {
        const articles = await Article.findAll({
            where: { authorId: req.user.id },
            order: [['createdAt', 'DESC']],
        });
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
