require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db.config');
const { User, Article } = require('./models');

const authRoutes = require('./routes/auth.routes');
const articleRoutes = require('./routes/article.routes');
const aiRoutes = require('./routes/ai.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/ai', aiRoutes);
app.get('/', (req, res) => {
    res.send('ArticleHub API is running...');
});

const PORT = process.env.PORT || 5000;

sequelize.sync() // Use standard sync to avoid 'Too many keys' error
    .then(() => {
        console.log('Database synced successfully.');
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to sync database:', err);
    });
