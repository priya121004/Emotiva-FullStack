# Emotiva – Full-stack Mood & Creative Journal

A personal mood-tracking and digital art journaling website.

## Requirements
- Node.js 20+
- MongoDB Atlas account (or local MongoDB)

## 1. Configure the backend
Open a terminal in `backend`:
```bash
npm install
```
Copy `.env.example` to `.env` and fill in your MongoDB connection string and a long JWT secret.
```bash
npm run dev
```
Backend runs at http://localhost:5000.

## 2. Configure the frontend
Open a second terminal in `frontend`:
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Features
- JWT registration/login with hashed passwords
- Create, list and delete mood journal entries
- Draw on a canvas and save the artwork with an entry
- Gallery, calendar, mood insights and profile
- Entries are private to the signed-in user

## Important
Never share your `.env` file or commit it to Git. The canvas image is stored as a data URL in MongoDB, so keep drawings reasonably small.
