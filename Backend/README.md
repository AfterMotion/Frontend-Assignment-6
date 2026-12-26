# HarborAid: Post-Disaster Relief Donation Platform (Server)

Express and MongoDB REST API powering the HarborAid Post-Disaster Relief Donation Platform. Handles user registration, JWT authentication, relief donation campaign CRUD operations, donor pledge recording, and aggregated category statistics for the dashboard PieChart.

## Technology Stack

- Node.js & Express
- MongoDB & Mongoose
- JSON Web Tokens (`jsonwebtoken`)
- Password Hashing (`bcryptjs`)
- CORS & Environment Config (`cors`, `dotenv`)

## API Endpoints

- `GET /` : Health check and active storage mode (`mongodb` or `local-json`)
- `POST /api/v1/auth/register` : Register a new user (`name`, `email`, `password`)
- `POST /api/v1/auth/login` : Authenticate user and issue JWT token
- `GET /api/v1/donations` : List all relief donation posts
- `GET /api/v1/donations/stats` : Get category totals, post counts, and recent pledges for the dashboard PieChart
- `GET /api/v1/donations/:id` : Get a single donation post by ID
- `POST /api/v1/donations` : Create a new donation post (JWT required)
- `POST /api/v1/donations/:id/pledge` : Confirm a donor pledge and increment campaign total (JWT required)
- `PATCH /api/v1/donations/:id` : Update an existing donation post (JWT required)
- `DELETE /api/v1/donations/:id` : Permanently delete a donation post (JWT required)

## Local Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your MongoDB connection string:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/harboraid
   JWT_SECRET=your_secure_jwt_secret
   CLIENT_URL=http://localhost:5173
   ```
   If `MONGODB_URI` is left blank during local testing, the server automatically stores seeded data in `./data/store.json` so all routes remain immediately functional.

3. **Run the server:**
   ```bash
   npm run dev
   ```
   The API listens on `http://localhost:5000`.

## Demo Credentials

On startup with an empty database, the server seeds 12 relief donation posts and a demo coordinator account:

- **Email:** `demo@harboraid.org`
- **Password:** `HarborAid2026!`
