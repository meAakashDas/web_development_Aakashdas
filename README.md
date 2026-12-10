# 39A Web API

A beginner Express API with PostgreSQL and Postman requests.

## Project structure

```text
.
├── 0.0-Notes/          Class notes
├── backend/
│   ├── server.js
│   └── src/
│       ├── config/      Database setup
│       ├── controllers/ HTTP request handlers
│       ├── data/        Sample student records
│       ├── middleware/  Authentication and request handling
│       ├── models/      Database models
│       ├── routes/      API routes
│       ├── scripts/     Database helper scripts
│       └── utils/       Shared helpers
├── frontend/
│   ├── public/          Static assets
│   └── src/
│       ├── components/  Landing page and shared UI
│       └── pages/       Page compositions
└── postman/             API request collections
```

## Run on macOS

Requirements: Node.js and PostgreSQL installed and running. PostgreSQL must listen on port `5432`.

1. In Terminal, go to the `backend` folder:

   ```sh
   cd backend
   ```

2. Create `backend/.env` from `.env.example` if it does not already exist. Update the database user and password to match your local PostgreSQL installation. The supplied password is `123456789`.

3. Install dependencies and start the API:

   ```sh
   npm install
   npm start
   ```

   The server creates `campus_db` and the users table on startup. It then listens on `http://localhost:8000` (or the `PORT` in `.env`). Keep this Terminal window open while using the API.

4. Check `http://localhost:8000/api/health`; a working server returns `{"status":"OK","message":"Server is healthy"}`.

## Use Postman

The Postman requests are saved as local files under `postman/`; `.postman/resources.yaml` registers them in Postman Local View when you open this project folder. The requests target `http://localhost:8000`; start the API first. Run **Untitled Request** (the health check) and **GET Students List** to confirm the connection.

The registration and login requests are separate: run a registration request before its matching login request. The test account requests use `sprint1-20261205-01@example.com` / `SprintOne!2026`; the other pair uses `sprint1user01@example.com` / `SprintOne!2026`. If a user already exists, registration returns a conflict; use the matching login request instead.

Student records are stored in the project's in-memory sample data, so changes made through create, update, or delete requests reset when the server restarts. User accounts are stored in PostgreSQL.

## Run the frontend

The React and Vite frontend is in `frontend/`. In a second Terminal window, run:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The app now includes the CampusHub landing page, login, registration, protected dashboard, and logout flow. The API remains in `backend/` and must be started separately.

Create `frontend/.env` from `frontend/.env.example` when the API is hosted somewhere other than `http://localhost:8000`. The frontend uses `VITE_API_URL` for API requests and sends cookies to the backend.
