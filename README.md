# ArticleHub - Backend (Node.js/Express)

Knowledge Sharing Platform with AI-assisted features.

## 🚀 Approach & Architecture
- **Framework**: Node.js with Express.js for RESTful API.
- **ORM**: Sequelize for MySQL database management.
- **Authentication**: JWT (JSON Web Tokens) with `bcryptjs` for secure password hashing.
- **Architecture**: Controller-Service-Route pattern for clean separation of concerns.
- **AI Integration**: Modular service for content improvement and summarization.

## 📁 Folder Structure
```
backend/
├── config/             # Database connection configuration
├── controllers/        # Business logic for Auth, Articles, AI
├── middleware/         # Auth verification middleware
├── models/             # Sequelize models (User, Article)
├── routes/             # API route definitions
├── services/           # External services (AI)
├── .env                # Environment variables
└── server.js           # Entry point
```

## 🤖 AI Usage
- **AI Tools Used**: ChatGPT, Cursor for code generation and API design.
- **Where AI Helped**:
  - Initial boilerplate generation for Express and Sequelize.
  - Designing the RESTful API endpoints for Article CRUD.
  - Implementing the logic for search and filtering using Sequelize operators.
  - Architecting the AI Service module for content improvement.
- **Manual Review**: Handled error response formatting, JWT expiration logic, and refined database relationships manually.

## 🛠️ Setup Instructions
1. **Prerequisites**: Node.js, MySQL.
2. **Database**: Create a MySQL database named `article_hub`.
3. **Environment Variables**:
   Update `.env` file:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=your_user
   DB_PASS=your_password
   DB_NAME=article_hub
   JWT_SECRET=your_secret_key
   ```
4. **Install Dependencies**:
   ```bash
   npm install
   ```
5. **Run Server**:
   ```bash
   npm start
   ```
   (Server runs on `http://localhost:5000`)
