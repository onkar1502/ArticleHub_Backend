require('dotenv').config();
const mysql = require('mysql2/promise');
const sequelize = require('../config/db.config');
require('../models'); // Load models

async function initDB() {
    const { DB_HOST, DB_USER, DB_PASS, DB_NAME } = process.env;

    try {
        // 1. Create database if it doesn't exist
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASS,
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        console.log(`Database "${DB_NAME}" ensures/created.`);
        await connection.end();

        // 2. Sync models
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        await sequelize.sync({ alter: true });
        console.log('All models were synchronized successfully.');

        process.exit(0);
    } catch (error) {
        console.error('Unable to create or sync database:', error);
        process.exit(1);
    }
}

initDB();
