# Secure Backend API

## What It Does

This project is a secure REST backend for authentication and movie management.
It includes signup/login, JWT-protected routes, password hashing, and validation.

## Tech Stack

- Node.js
- Express
- MongoDB
- JWT (`jsonwebtoken`)
- `bcrypt`
- Joi

## How To Run

1. Install dependencies:
   - `npm install`
2. Create environment file:
   - Copy `.env.example` to `.env`
   - Fill in real values for MongoDB and JWT secret
3. Start development server:
   - `npm run dev`
4. Or start production mode:
   - `npm start`

Default API base URL: `http://localhost:3000`

## Screenshots

- Add screenshots to a local `screenshots/` folder (optional), for example:
  - `screenshots/login-request.png`
  - `screenshots/protected-endpoint.png`
