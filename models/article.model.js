const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const Article = sequelize.define('Article', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT('long'),
        allowNull: false,
    },
    summary: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    category: {
        type: DataTypes.ENUM('Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'General'),
        defaultValue: 'General',
    },
    tags: {
        type: DataTypes.STRING, // Comma-separated tags as per requirement
        allowNull: true,
    },
    coverImage: {
        type: DataTypes.STRING(1000),
        allowNull: true,
    },
});

module.exports = Article;
