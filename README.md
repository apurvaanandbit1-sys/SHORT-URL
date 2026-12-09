# URL Shortener Web Application

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=flat-square&logo=ejs&logoColor=black)

A full-stack, server-side rendered (SSR) URL shortener web application built with Node.js, Express, MongoDB, and EJS following the Model-View-Controller (MVC) pattern. It provides stateless JWT authentication via `httpOnly` cookies, `bcryptjs` password hashing, user-specific link dashboards, automatic protocol handling, and real-time click analytics.

---

## Features

- **Custom Short ID Generation:** Generates unique, URL-friendly short identifiers for submitted URLs using `shortid`.
- **Automatic Protocol Handling:** Automatically prepends `https://` to submitted URLs if `http://` or `https://` is omitted so external redirects work reliably.
- **Stateless JWT Authentication:** Issues signed JSON Web Tokens (`jsonwebtoken`) stored in `httpOnly` cookies (`uid`), persisting login sessions across server restarts.
- **Password Hashing:** Secures user credentials with salted one-way hashing (`bcryptjs`) during registration and verifies passwords during login.
- **User-Specific Link Dashboards:** Associates each generated short URL with the authenticated user's MongoDB `ObjectId` (`createdBy`) and renders only their own links.
- **Real-Time Click Analytics:** Tracks every redirect in a timestamped `visitHistory` array via atomic `$push` updates, displaying total clicks in the UI and exposing detailed visit timestamps via a JSON API endpoint.

---

## Tech Stack

- **Backend:** Node.js, Express (`^5.2.1`), `shortid`
- **Database:** MongoDB, Mongoose (`^9.9.4`)
- **Authentication & Security:** `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `dotenv`
- **Templating:** EJS (`^6.0.1`)
- **Development Tooling:** `nodemon`

---

## Project Structure (MVC)

```text
SHORT-URL/
├── controllers/
│   ├── url.js            # Handles short URL creation and JSON click analytics
│   └── user.js           # Handles user signup, login, and logout logic
├── middlewares/
│   └── auth.js           # Verifies JWT cookies (restrictToLoginnedUserOnly & checkAuth)
├── models/
│   ├── url.js            # Mongoose schema for shortId, redirectURL, visitHistory, and createdBy
│   └── user.js           # Mongoose schema for user name, email, and hashed password
├── routes/
│   ├── staticRouter.js   # Serves EJS views for /, /signup, and /login
│   ├── url.js            # Defines POST /url and GET /url/analytics/:shortId
│   └── user.js           # Defines POST /user, POST /user/login, and GET /user/logout
├── service/
│   └── auth.js           # Signs and verifies stateless JWT tokens
├── views/
│   ├── home.ejs          # Authenticated dashboard with URL form, links table, and logout button
│   ├── login.ejs         # User login page with error display
│   └── signup.ejs        # User registration page with error display
├── connect.js            # Exports async MongoDB connection helper using Mongoose
├── index.js              # App entrypoint, middleware registration, router mounting, and /:shortId redirect
├── .env.example          # Sample environment variables template
└── package.json          # Project metadata, dependencies, and npm scripts
```

---

## API & Route Reference

| Route | Method | Auth Required | Description |
| :--- | :---: | :---: | :--- |
| `/` | `GET` | Yes (redirects to `/login`) | Renders the logged-in user's dashboard (`home.ejs`) with their shortened URLs and click counts. |
| `/signup` | `GET` | No (redirects to `/` if logged in) | Renders the user registration form (`signup.ejs`). |
| `/login` | `GET` | No (redirects to `/` if logged in) | Renders the user login form (`login.ejs`). |
| `/user` | `POST` | No | Registers a new user with a `bcryptjs`-hashed password and redirects to `/login`. |
| `/user/login` | `POST` | No | Validates credentials, signs a JWT into an `httpOnly` `uid` cookie, and redirects to `/`. |
| `/user/logout` | `GET` | No | Clears the `uid` cookie and redirects to `/login`. |
| `/url` | `POST` | Yes (`restrictToLoginnedUserOnly`) | Prepends `https://` if needed, generates a `shortId`, saves the URL for `req.user._id`, and renders `home.ejs`. |
| `/:shortId` | `GET` | No | Atomically appends a visit timestamp to `visitHistory` and issues an HTTP 302 redirect to `redirectURL`. |
| `/url/analytics/:shortId` | `GET` | Yes (`restrictToLoginnedUserOnly`) | Returns JSON containing `shortId`, `redirectURL`, `totalClicks`, and the `analytics` timestamp array. |

---

## Local Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) running locally (or a remote MongoDB connection string)

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/apurvaanandbit1-sys/SHORT-URL.git
   cd SHORT-URL
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and update the values for your local environment:
   - Windows (PowerShell):
     ```powershell
     Copy-Item .env.example .env
     ```
   - macOS / Linux:
     ```bash
     cp .env.example .env
     ```

   Documented variables in `.env`:
   - `PORT` — Port number for the Express server (e.g., `8001`).
   - `MONGO_URI` — MongoDB connection string (e.g., `mongodb://localhost:27017/short-url`).
   - `JWT_SECRET` — **(Required)** Secret key used to sign and verify JWT authentication tokens (the server refuses to start if unset).

4. **Start the server:**
   ```bash
   npm start
   ```
   The application runs via `nodemon index.js` and listens on `http://localhost:8001` (or your configured `PORT`).
