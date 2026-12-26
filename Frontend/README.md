# HarborAid: Post-Disaster Relief Donation Platform (Client)

HarborAid is a responsive post-disaster humanitarian relief donation platform built with React, TypeScript, Redux Toolkit, RTK Query, React Router DOM, Framer Motion, Recharts, and Tailwind CSS. It connects donors and local emergency response hubs across six essential relief sectors: Food, Shelter, Medical, Clean Water, Clothing, and Hygiene.

## Project Links

- **Project Name:** HarborAid Post-Disaster Relief Donation Platform
- **Assignment Track:** Assignment 06 Frontend Path 1 (Student ID ending in 1)
- **Live Deployment URL:** Deploy to Vercel and add your live URL here
- **Backend Repository:** Companion Express and MongoDB API (`Backend-Assignment-6`)

## Key Features

1. **Public Landing Page (`/`)**
   - Responsive navigation bar adapting to authentication state (`All Donations`, `Login` when signed out; `All Donations`, `Dashboard`, `Logout` when signed in).
   - Asymmetric mission hero section with staggered Framer Motion entrance animations.
   - Six featured relief donation cards linked to full campaign detail pages, plus a `View All Donations` button.
   - Interactive `Top Donor Testimonials` slider with six donor stories, directional motion transitions, pause/play toggle, and keyboard-accessible controls.
   - `Field Relief Gallery` carousel with thumbnail navigation and regional captions.
   - `Who We Are and What We Do` overview explaining warehouse verification and direct supply chains.
   - Two dedicated post-disaster sections: `Active Field Corridors` operations table and `Volunteer & Field Coordination Network`.
   - Grounded footer with 24/7 coordination desk contact details and resource links.

2. **All Donations Catalog (`/donations`)**
   - Full grid of 12+ seeded relief campaigns plus newly created entries.
   - Live filtering by relief category (`Food`, `Shelter`, `Medical`, `Clean Water`, `Clothing`, `Hygiene`) and keyword search.

3. **Donation Detail & Confirmation Modal (`/donations/:id`)**
   - Displays full image, title, category badge, allocated amount, and detailed field description.
   - `Donate Now` opens an accessible confirmation modal showing user credentials and campaign data. Confirming records the pledge via RTK Query and navigates directly to `/dashboard` to display updated PieChart analytics.

4. **Authentication (`/login`, `/register`)**
   - Registration (`User Name`, `Email`, `Password`) and Login (`Email`, `Password`) connected to JWT authentication endpoints.
   - Includes a one-click demo credential filler (`demo@harboraid.org` / `HarborAid2026!`) for rapid testing.

5. **Private Dashboard (`/dashboard`)**
   - Protected by `PrivateRoute` so unauthenticated users are redirected cleanly to `/login`.
   - **Dashboard Overview (`/dashboard`):** Live Recharts `PieChart` visualizing category allocation shares alongside KPI cards, a percentage breakdown list, and recent confirmed pledges.
   - **All Donation Posts (`/dashboard/donations`):** Structured management table with `Edit` modal form, `Delete` confirmation modal, and `Add Donation Post` button.
   - **Create Donation Post (`/dashboard/create-donation`):** Form for publishing new relief campaigns (`Image`, `Category`, `Title`, `Amount`, `Description`) with curated photo presets and live image preview.

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite
- **State & Data Fetching:** Redux Toolkit, React Redux, RTK Query
- **Routing:** React Router DOM v7
- **Charts & Motion:** Recharts, Framer Motion (`MotionConfig reducedMotion="user"`)
- **Styling & Icons:** Tailwind CSS v4, Lucide React

## Local Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api/v1
   ```

3. **Start the backend server (optional for fallback mode, recommended for full persistence):**
   Follow the setup steps in `../Backend-Assignment-6/README.md` so the API runs at `http://localhost:5000`. If the backend is offline, the client automatically falls back to `localStorage` seeded data so every UI workflow remains testable.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

5. **Build for production:**
   ```bash
   npm run build
   ```
