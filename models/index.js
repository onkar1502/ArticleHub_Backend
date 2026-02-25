const User = require('./user.model');
const Article = require('./article.model');

// One-to-Many: User has many Articles
User.hasMany(Article, {
    foreignKey: 'authorId',
    as: 'articles',
});

Article.belongsTo(User, {
    foreignKey: 'authorId',
    as: 'author',
});

module.exports = {
    User,
    Article,
};
