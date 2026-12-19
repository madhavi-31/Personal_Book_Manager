# Personal Book Manager

A full-stack personal reading tracker built with Next.js, Express, MongoDB, JWT, bcryptjs, and Tailwind CSS.

## Repository structure

```text
Personal_Book_Manager/
├── frontend/   # Next.js App Router client
└── backend/    # Express/Mongoose API
```

Backend folders: `config/`, `models/`, `controllers/`, `routes/`, and `middleware/`.

## Local prerequisites

- Node.js 20+
- npm
- MongoDB running locally or MongoDB Atlas

## Backend setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `.env` values, especially `MONGODB_URI` and a strong `JWT_SECRET`.

Health check:

```text
GET http://localhost:5000/api/health
```

## Frontend setup

```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## MongoDB Atlas

1. Create an Atlas cluster and database user.
2. Allow the deployment application's IP address (or Atlas Network Access policy appropriate for the environment).
3. Copy the connection string.
4. Set `MONGODB_URI` in the backend environment.

Example URI shape:

```text
mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
```

Never commit Atlas credentials.

## Deployment

### Frontend on Vercel

1. Import the repository in Vercel.
2. Set the project root directory to `frontend`.
3. Set `NEXT_PUBLIC_API_URL` to the public backend URL.
4. Deploy.

### Backend

The Express API can be deployed to a Node-compatible host such as Render or Railway, or adapted to a Vercel serverless entry point. Configure:

- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL` set to the frontend's deployed origin

If deploying the backend to Vercel, Express must be exposed through a serverless function and `server.js` should not unconditionally listen when imported. The repository should be updated and tested in that environment before relying on this layout.

## API documentation

See [API.md](docs/API.md).

## Security notes

- Passwords are hashed with bcryptjs.
- JWTs authenticate protected routes.
- Book queries and mutations are scoped to the authenticated owner.
- Secrets belong in environment variables.
- Do not commit `.env`, `.env.local`, or Atlas credentials.
