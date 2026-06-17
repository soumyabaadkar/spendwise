# SpendWise — Track Smart, Save More

A full-stack expense management application that helps users track spending, categorize expenses, and visualize their financial habits through an interactive analytics dashboard.

## Features

- **Authentication** — Secure user registration and login with JWT and bcrypt password hashing
- **Expense Management** — Full CRUD operations to add, view, edit, and delete expenses
- **Category Tracking** — Organize expenses into categories (Food, Transport, Shopping, etc.)
- **Analytics Dashboard** — Visual breakdown of spending by category using Recharts
- **Protected Routes** — Route-level authentication ensures only logged-in users access their data
- **Data Ownership** — Users can only access and modify their own expenses

## Tech Stack

**Frontend:** React, Vite, React Router, Axios, Recharts
**Backend:** Node.js, Express.js
**Database:** MongoDB with Mongoose
**Authentication:** JWT, bcryptjs

## Project Structure

spendwise/

├── backend/
│   ├── controllers/    # Business logic
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API route definitions
│   ├── middleware/      # JWT auth middleware
│   └── index.js
└── frontend/
└── src/
├── pages/       # Login, Register, Dashboard
├── components/  # ExpenseForm, ProtectedRoute
├── api/         # Axios configuration
└── App.jsx

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|--------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |
| GET | `/api/expenses` | Get all expenses for logged-in user |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Getting Started

### Backend
```bash
cd backend
npm install
# Create a .env file with MONGO_URI, JWT_SECRET, PORT
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Live Demo

- **Frontend:** [https://spendwise-fullstack-expense-tracker.netlify.app/]
- **Backend API:** [https://spendwise-s151.onrender.com]

> Note: The backend is hosted on Render's free tier, so the first request after inactivity may take 30-50 seconds to wake up.

## Author

Built by Soumya 
