# Vitality Hub

A wellness and fitness app with React + Vite frontend and Node.js + Express + MongoDB backend. 

## Project Structure

```
vitality-hub/
├── frontend/          # React + Vite + TypeScript
├── backend/           # Node.js + Express + MongoDB
└── README.md
```

## Prerequisites

- **Node.js** 18+ (and npm)
- **MongoDB** (local or MongoDB Atlas)

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
```

Create a `.env` file:

```bash
copy .env.example .env
# On Mac/Linux: cp .env.example .env
```

Install dependencies and start:

```bash
npm install
npm run dev
```

The backend runs at **http://localhost:5000**

### 2. Frontend Setup

```bash
cd frontend
```

Create a `.env` file:

Install dependencies and start:

```bash
npm install
npm run dev
```

The frontend runs at **http://localhost:8080**

### 3. Running Both

Open two terminals:

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
```

Then open http://localhost:8080 in your browser.

## .env File Reference

### Frontend (`frontend/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

## Making a User Admin

By default, new users are not admins. To give a user admin access:

1. Start MongoDB and create a user.
2. In MongoDB shell or Compass, add a document to the `userroles` collection:

```javascript
db.userroles.insertOne({
  user_id: "USER_MONGODB_ID_HERE",  // The user's _id from the users collection
  role: "admin"
})
```

Or use MongoDB Compass to add the document manually.

## Features

- **Auth**: Sign up / Sign in with JWT
- **Dashboard**: BMI calculator, water tracker, mood tracker, step counter, workout log
- **Workouts**: Browse workout library
- **AI Plans**: Generate diet & workout plans 
- **Community**: Forum posts and comments
- **Appointments**: Book with nearby specialists (uses Google Maps client-side)
- **Shop**: Products and orders
- **Leaderboard & Challenges**: Points and challenges
- **Admin Panel**: Stats and product management (admin role required)

## Tech Stack

**Frontend:** React, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Router

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## License

Private project.
