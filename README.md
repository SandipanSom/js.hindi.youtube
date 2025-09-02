# Bloggg

A simple blog application named Bloggg built with Node.js and Express. This README explains how to set up and run the project, how to configure environment variables, and how to add screenshots to the README or documentation.

## Quick summary

- Project: Bloggg
- Purpose: Basic blog platform (routes, views, authentication middleware, file uploads)

## Prerequisites

- Node.js (v14+ recommended)
- npm (bundled with Node.js)
- MongoDB (local or remote) running and reachable via a connection string

## Setup (PowerShell)

1. Install dependencies

```powershell
npm install
```

2. Configure environment

```powershell
Copy-Item .env.example .env
```

Edit the `.env` file to set your environment variables.

```powershell
notepad .env
```

```properties
MONGO_URL= mongodb://localhost:27017/bloggg
PORT= 3000
```

3. Start the app

Run with npm or Node directly (PowerShell):
Copy or edit the `.env` file in the project root and set the following values:

```properties
MONGO_URL= mongodb://localhost:27017/bloggg
PORT= 3000
```

3. Start the app

Run with npm or Node directly (PowerShell):

```powershell
npm start
# or
node app.js
```

If `npm start` is not defined in `package.json`, use `node app.js`.

## Project structure (important files/folders)

- `app.js` — application entry point
- `package.json` — dependencies and scripts
- `routes/` — Express route handlers (`blog.js`, `user.js`)
- `models/` — Mongoose models (`blog.js`, `users.js`)
- `middlewares/` and `services/` — authentication and helpers
- `views/` — EJS templates (`home.ejs`, `blog.ejs`, `addBlog.ejs`, `signinPage.ejs`, `signupPage.ejs`)
- `public/` — static assets (images, uploads)


## Running notes & troubleshooting

- Make sure MongoDB is running and the `MONGO_URL` in `.env` is correct.
- If ports are in use, change `PORT` in `.env`.
- Check console logs (PowerShell) for startup errors.



## Images

<figure>
	<img src="./images/default.png" alt="default" width="700" />
</figure>

<figure>
	<img src="./images/Screenshot%202025-09-03%20013458.png" alt="Screenshot 2025-09-03 013458" width="700" />
</figure>

<figure>
	<img src="./images/Screenshot%202025-09-03%20013535.png" alt="Screenshot 2025-09-03 013535" width="700" />
</figure>

<figure>
	<img src="./images/Screenshot%202025-09-03%20013543.png" alt="Screenshot 2025-09-03 013543" width="700" />
</figure>

