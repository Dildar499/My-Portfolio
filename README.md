# Dildar Hussain — Full-Stack Portfolio

A personal portfolio website with a public-facing React site and a private admin
dashboard used to manage the content.

- **Public site:** home, about, skills, projects, project details, services, blogs, blog details, contact.
- **Admin dashboard:** login, overview, home editor, skills manager, services manager, projects manager, blogs manager, messages, settings.

## Tech Stack

**Frontend**
- React 19 + Vite
- React Router
- Framer Motion / Motion
- Tailwind CSS 4 + Bootstrap
- Font Awesome + Lucide icons

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT authentication
- bcryptjs password hashing
- dotenv + CORS

## Folder Structure

```
portfolio/
├── src/                    # React frontend
│   ├── components/         # Shared public components
│   ├── dashboard/          # Admin dashboard (layout, pages, services)
│   ├── screens/            # Public pages
│   ├── lib/                # Shared helpers (API base URL, utils)
│   ├── App.jsx
│   └── main.jsx
├── public/                 # Static images, CV, favicon
├── backend/                # Express API
│   ├── config/             # DB connection + admin seed
│   ├── controller/         # Route handlers
│   ├── middleware/         # JWT auth middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── scripts/            # Admin password reset helper
│   └── server.js
├── .env.example            # Frontend environment template
├── backend/.env.example    # Backend environment template
└── README.md
```

## Environment Setup

Environment files are **not** committed. Use the example files as templates.

### Backend

```bash
cd backend
cp .env.example .env
```

Fill in `backend/.env`:

| Variable | Description |
|---|---|
| `PORT` | API port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string, at least 32 characters |
| `ADMIN_NAME` | Display name for the first admin |
| `ADMIN_EMAIL` | Login email for the first admin |
| `ADMIN_PASSWORD` | Strong password for the first admin (min 8 chars) |
| `CLIENT_URL` | Allowed frontend origin(s), comma-separated |

Generate a strong `JWT_SECRET`, for example:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend

```bash
cp .env.example .env
```

`VITE_API_URL` is the full API base URL, including `/api`:

```
VITE_API_URL=http://localhost:5000/api
```

> Anything prefixed with `VITE_` is bundled into the browser and is **public**.
> Never put secrets, API keys, or passwords in a `VITE_` variable.

The frontend falls back to `http://localhost:5000/api` during local development,
so `.env` is optional for dev but required for production builds.

## Running Locally

Install dependencies once in each folder:

```bash
npm install
cd backend && npm install
```

Start the backend (from `backend/`):

```bash
npm run dev
```

Start the frontend (from the project root, in a second terminal):

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Creating the First Admin

On the first backend start, if the `users` collection is empty, the server creates
an admin using `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` from `backend/.env`.
The password is hashed with bcrypt before it is stored.

Changing `ADMIN_PASSWORD` later does **not** update an existing admin. To rotate it:

```bash
cd backend
npm run reset-admin
```

This reads the current `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `backend/.env` and
updates (or creates) that admin user.

## Build

```bash
npm run build
```

The production bundle is written to `dist/`. The `dist/` folder is build output and
is intentionally ignored by git.

## Deployment Notes

- **Frontend (Vercel/Netlify):** build command `npm run build`, output directory `dist`.
  Set `VITE_API_URL` to the deployed backend URL (for example
  `https://your-api.example.com/api`).
- **Backend (Render/Railway/Fly/etc.):** root directory `backend`, start command
  `npm start`. Set all variables from `backend/.env.example`.
- Set `CLIENT_URL` on the backend to your deployed frontend origin, e.g.
  `https://your-portfolio.vercel.app`.

## Security

- Never commit `.env` files. Only `.env.example` files are public.
- Rotate any secret that has ever been shared or committed.
- The contact form (`POST /api/messages`) is the only public write endpoint.
  All admin mutations and `GET /api/messages` require a valid JWT.
