# Dhaniyasri S. — Vercel-ready Full-Stack Portfolio

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

The site works in demo mode without MongoDB. Contact submissions are printed in the local terminal. To persist project and contact data, create a MongoDB Atlas database, copy `.env.example` to `.env`, set `MONGODB_URI`, and restart.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the project root as the repository root. Vercel detects the Node.js function from `api/index.js` and uses `vercel.json`.
5. If using MongoDB, open **Project Settings → Environment Variables**, add `MONGODB_URI` with your Atlas connection string, and redeploy.
6. Click **Deploy**. Vercel will provide your public `*.vercel.app` URL.

## Before submitting
- Replace `YOUR_EMAIL@example.com` in `public/index.html` with your actual email.
- Add your real GitHub and LinkedIn profile URLs.
- Add your own photo if you want one; the current circular portrait is a designed initials placeholder.
- Check all personal details and project descriptions.
- Do not commit `.env` or expose your MongoDB password.

## API
- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects` (MongoDB required)
- `POST /api/contact`

## Submission summary
This full-stack personal portfolio uses HTML, CSS and JavaScript for the frontend, Node.js and Express for backend API routes, and MongoDB with Mongoose for persistent project and contact data. It is configured for deployment on Vercel.
