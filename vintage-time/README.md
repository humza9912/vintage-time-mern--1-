# Vintage Time — Classic & Vintage Watches (MERN Stack)

Complete MERN Stack E-Commerce Project featuring classic and vintage watches from **Casio, Seiko, Roamer, Timex, Camy, Zeenat, and Zenith**.

## Prerequisites
- Node.js (v18+ installed)
- MongoDB Community Server / MongoDB Compass running locally on `mongodb://127.0.0.1:27017` (or update `MONGO_URI` in `server/.env` with your MongoDB Atlas link)

## Quick Start (2 Terminals)

### 1. Start Backend (`server`)
```bash
cd server
npm install
npm run seed
npm run dev
```
Server runs on `http://localhost:5000`.

### 2. Start Frontend (`client`)
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Default Admin Account (Created by `npm run seed`)
- **Email:** `admin@vintagetime.pk`
- **Password:** `admin123`
