# PrepForge — Interview Prep App

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** web app that helps
students and fresh graduates prepare for technical interviews — a question bank
with answers, timed mock quizzes with self-rating, and progress tracking.


## Features

- **Question bank** — search, filter by category and difficulty, pagination
- **Question detail** — reveal answer after login, favourite, mark as studied
- **Mock quiz** — pick category, difficulty, number of questions and a timer;
  answers are hidden, you rate each one (knew it / still learning / missed it),
  and you get a score with a breakdown at the end
- **Practice mode** — study questions at your own pace
- **Dashboard** — completion %, average quiz score, progress by category,
  weak categories, recent quizzes
- **Quiz history & favourites**
- **Question of the Day**
- **Admin panel** — add, edit and delete questions; manage users and roles
- **Auth** — register/login with JWT, passwords hashed with bcryptjs,
  admin-only routes protected on the server

## Tech stack

- **Frontend:** React 19 + Vite, React Router 7, Axios, plain CSS
- **Backend:** Node.js, Express 5, Mongoose, JWT
- **Database:** MongoDB (Atlas)

## Project structure

```text
intrview-preparation-app/
├── client/            # React frontend (Vite)
│   ├── src/
│   │   ├── api/       # axios calls, one file per area (auth, questions, quiz...)
│   │   ├── components/
│   │   ├── context/   # AuthContext (logged-in user)
│   │   ├── layouts/
│   │   └── pages/     # public, app (logged in), admin, auth
│   ├── index.html
│   └── package.json
├── SERVER/            # Express backend
│   ├── config/        # database connection
│   ├── controllers/
│   ├── middleware/    # auth + error handling
│   ├── models/        # Question, User, QuizAttempt
│   ├── routes/
│   ├── questions-seed-data.js   # 300 seed questions (JavaScript + React)
│   ├── seed.js        # seed questions + create the first admin
│   └── package.json
└── README.md
```

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/zuhair-swe/interview-preparation-app.git
cd interview-preparation-app
```

### 2. Backend

```bash
cd SERVER
npm install
```

Copy `.env.example` to `.env` and fill in your own values:

```bash
cp .env.example .env
```

| Variable | What it is |
|---|---|
| `PORT` | Backend port (5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | A long random line, used to sign login tokens |
| `JWT_EXPIRE` | How long a login lasts (30d) |
| `NODE_ENV` | `development` locally, `production` on Render |
| `FRONTEND_URL` | Frontend address (`http://localhost:5173` locally) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | First admin account, created by the seed script |


### 3. Seed the database (once)

```bash
npm run seed
```

This adds 300 questions and creates the admin user
from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Running it again deletes all questions
and adds them fresh, so only run it again if you want a clean start.

### 4. Start the backend

```bash
npm run dev
```

The API runs at `http://localhost:5000` — open it in the browser, you should
see `{"message":"Interview Prep API is running"}`.

### 5. Frontend (new terminal)

```bash
cd client
npm install
npm run dev
```

The app runs at the address Vite prints (usually `http://localhost:5173`).

The frontend talks to the backend through `VITE_API_URL` in `client/.env`
(default: `http://localhost:5000/api`).

## API

| Route | What it does |
|---|---|
| `GET /` | Health check — "Interview Prep API is running" |
| `/api/auth` | Register, login, get current user |
| `/api/questions` | List questions (search, category, difficulty, page), get one question |
| `/api/users` | Favourites, mark as studied, my stats |
| `/api/quiz` | Start a quiz, submit answers, quiz history |
| `/api/admin` | Admin only — manage questions and users |

## Deploy

**Backend — Render:**

1. Render → New Web Service → this repo → Root Directory `SERVER`
   → Build `npm install` → Start `npm start`.
2. Set these env vars in Render: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`,
   `FRONTEND_URL` (your Vercel address), `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. Run the seed once from your own computer (step 3 above) with the same
   `MONGO_URI`, so the live database gets the questions and the admin user.

**Frontend — Vercel:**

1. Vercel → Import this repo → Root Directory `client` → Framework Vite.
2. Set env var `VITE_API_URL=https://<your-render-service>.onrender.com/api`.
3. Deploy, then test: register → browse → quiz → results → admin login.

## Ideas for later

- More seed questions 
- Code blocks inside answers (```js ... ```)
- Resume an unfinished quiz
- "Missed questions" revision list
- Manual dark-mode switch

## Author

**Zuhair Hussain** — Software Engineering Graduate | MERN Stack Developer

- GitHub: https://github.com/zuhair-swe
- LinkedIn: https://linkedin.com/in/zuhair-swe/

## License

Built for learning, portfolio, and educational purposes.
