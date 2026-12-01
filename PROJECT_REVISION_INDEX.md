# PROJECT REVISION INDEX — SHORT-URL

**Project Directory:** `c:\Users\apurv\OneDrive\Desktop\SHORT-URL`  
**Generated Date:** September 2026  
**Primary Tech Stack:** Node.js, Express.js, MongoDB (Mongoose), EJS, Cookie-Parser, UUID, ShortID  

---

## 1. Quick Stats & Inspection Overview

- **Total Meaningful Source Files Inspected:** 15 files
- **Architecture Pattern:** Model-View-Controller (MVC) + Server-Side Rendering (SSR)
- **Database Collections:** `users`, `urls` (Local MongoDB: `mongodb://localhost:27017/short-url`)
- **Authentication Strategy:** Stateful Session Auth (UUID Session Tokens + In-Memory `Map` + HTTP Cookies)
- **Machine Learning / AI Status:** Not implemented in this codebase.

---

## 2. File-by-File Master Map

| File Path | Component Category | Primary Responsibility | Key Imports / Dependencies |
| :--- | :--- | :--- | :--- |
| `index.js` | Server Entry Point | Initializes Express app, connects MongoDB, configures body/cookie parsers, mounts routers, handles `GET /:shortId` redirect route. | `express`, `cookie-parser`, `./connect`, `./routes/*` |
| `connect.js` | Database Helper | Establishes MongoDB connection via `mongoose.connect()`. | `mongoose` |
| `models/user.js` | Mongoose Model | Defines User schema (`name`, `email`, `password`, `timestamps`). Model name: `"user"`. | `mongoose` |
| `models/url.js` | Mongoose Model | Defines URL schema (`shortId`, `redirectURL`, `visitHistory`, `createdBy` ObjectId ref `"users"`). Model name: `"url"`. | `mongoose` |
| `controllers/user.js` | Auth Controller | Handles signup (`User.create`) and login (`uuidv4()`, `setUser`, `res.cookie('uid')`). | `uuid`, `../models/user`, `../service/auth` |
| `controllers/url.js` | URL Controller | Handles URL shortening (`shortid()`), attaches `createdBy: req.user._id`, renders `home.ejs`. | `shortid`, `../models/url` |
| `service/auth.js` | Session Service | Maintains in-memory `sessionIdToUserMap = new Map()`, exports `setUser`, `getUser`. | None (Built-in JS `Map`) |
| `middlewares/auth.js` | Auth Middleware | `restrictToLoginnedUserOnly`: Reads `req.cookies.uid`, verifies in `service/auth`, binds `req.user`. | `../service/auth` |
| `routes/user.js` | Express Router | Router handling `POST /` (signup) and `POST /login` (login). | `express`, `../controllers/user` |
| `routes/url.js` | Express Router | Router handling `POST /` (short URL creation). | `express`, `../controllers/url` |
| `routes/staticRouter.js` | Express Router | Router serving static HTML views (`/`, `/signup`, `/login`) guarded by auth middleware. | `express`, `../models/url`, `../middlewares/auth` |
| `views/home.ejs` | EJS View | Renders URL shortening form and link analytics table (`shortId`, `redirectURL`, `clicks`). | EJS Engine |
| `views/login.ejs` | EJS View | Renders HTML login form posting to `/user/login`. | Standard HTML |
| `views/signup.ejs` | EJS View | Renders HTML signup form posting to `/user`. | Standard HTML |
| `package.json` | Project Manifest | Configures scripts (`start: nodemon index.js`) and dependencies. | `express`, `mongoose`, `ejs`, etc. |

---

## 3. Recommended Relearning Order

1. **Architecture & Project Purpose:** Read `PROJECT_REVISION_INDEX.md` section 1 and 2 to get the big picture.
2. **Database Schema Design:** Study `models/user.js` and `models/url.js` to understand schema fields and `createdBy` ObjectId referencing.
3. **Session Authentication Flow:** Study `service/auth.js`, `controllers/user.js`, and `middlewares/auth.js` to understand how UUID cookies and in-memory maps establish login state.
4. **URL Shortening & Analytics:** Inspect `controllers/url.js` (`shortid()`) and `index.js` (`$push: { visitHistory }` atomic array updates).
5. **Server-Side Rendering:** Inspect `routes/staticRouter.js` and `views/home.ejs` to see how MongoDB documents render into EJS tables.

---

## 4. Hardest Concepts & Things You Probably Forgot

1. **Mongosh Pluralization Trap:** Mongoose automatically lowercases and pluralizes model names. Model `'url'` creates MongoDB collection `'urls'`. Querying `db.url.find({})` in MongoDB shell returns empty; run `db.urls.find({})`.
2. **In-Memory Session Loss:** Because `service/auth.js` uses an in-memory `Map()`, restarting the Node server wipes active sessions, forcing users to re-login.
3. **Route Precedence:** `app.use('/url', ...)` must be registered BEFORE `app.get('/:shortId')` in `index.js` so wildcard param route doesn't catch `/url`.

---

## 5. 2-Minute Interview Pitch

> "I built a full-stack URL shortener web application using Node.js, Express, MongoDB, and EJS following the MVC architectural pattern. I implemented stateful authentication using UUID-backed session tokens stored in an in-memory Map service and transmitted via HTTP-only client cookies. For URL shortening, the application generates unique short IDs, associates each link with the user's MongoDB ObjectId, and tracks click analytics by atomically pushing timestamp objects into a document array whenever a short link is visited. The dashboard dynamically renders user-specific links and click metrics on the server using EJS."

---

## 6. Comprehensive PDF Manual

The complete learning textbook has been compiled to:  
`c:\Users\apurv\OneDrive\Desktop\SHORT-URL\SHORT_URL_Complete_Learning_and_Revision_Guide.pdf`