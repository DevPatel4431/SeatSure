# SeatSure

A movie ticket booking website (BookMyShow-style) built on the MERN stack.
Users can browse movies, pick a show, select seats, confirm the booking, and see
all their bookings in one place.

## Tech stack

- **Server:** Node.js, Express, Mongoose, JSON Web Tokens, bcryptjs
- **Client:** React (Vite), React Router, Axios, Tailwind CSS v4
- **Database:** MongoDB Atlas

## Setup

### 1. Environment variables

Create `server/.env` (this file is never committed):

```
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<any long random string>
```

`.env.example` has the same keys with empty values as a reference.

### 2. Server

```bash
cd server
npm install
npm run seed     # fills the database with 4 movies and their shows
npm run dev      # starts the server on http://localhost:5000
```

### 3. Client

```bash
cd client
npm install
npm run dev      # starts Vite on http://localhost:5173
```

Open http://localhost:5173 in the browser. The Vite dev server proxies `/api`
requests to `http://localhost:5000`.

## API

All routes start with `/api`. Errors return `{ "message": "..." }`.

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | no | Register, returns `{ token, user }` |
| POST | `/auth/login` | no | Login, returns `{ token, user }` |
| GET | `/movies` | no | All movies |
| GET | `/movies/:id` | no | One movie |
| GET | `/movies/:id/shows` | no | Shows of a movie |
| GET | `/shows/:id` | no | One show with its movie |
| POST | `/bookings` | yes | Book seats for a show |
| GET | `/bookings/mine` | yes | Logged-in user's bookings |

## Routes

| Path | Page | Login needed |
|---|---|---|
| `/` | Home: movie grid | no |
| `/movies/:id` | Movie details and shows | no |
| `/shows/:id` | Seat selection | yes |
| `/login`, `/register` | Auth | no |
| `/bookings` | My Bookings | yes |

## Project size

Current line counts (the CLAUDE.md size targets are a guideline; readability for
the viva was kept as the priority):

| Target | Limit | Actual |
|---|---|---|
| Server | 200 lines | 273 lines |
| Client JSX | 300 lines | 340 lines |
| `index.css` | 10 lines | 5 lines |

## Contributions

| Part | Member | Scope |
|---|---|---|
| 1 | Member A | Backend: server, models, auth, movie/show APIs, seed |
| 2 | Member B | Frontend: Vite app, Tailwind, router, Navbar, Login/Register, Home |
| 3 | Member A | Booking API, Movie page, Seat selection |
| 4 | Member B | My Bookings API and page, final flow, README |
