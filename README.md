# SkillSwap Platform

> **A production-ready MERN application where users exchange skills — no money, just knowledge.**

## 🚀 Features

- 🔐 **Authentication** — Signup, Login, JWT-based sessions, Role-based access (user/admin)
- 👤 **User Profiles** — Bio, skills, location, availability, social links, experience level
- 🔍 **Skill Discovery** — Browse users, search, filter by skill/location/availability, sort by rating
- 🔄 **Swap Requests** — Send/Accept/Reject/Cancel requests with duplicate prevention
- 📅 **Session Management** — Schedule sessions, add meeting links/notes, mark complete
- ⭐ **Reviews & Ratings** — Post-session reviews, star ratings, auto-update profile ratings
- 🔔 **Real-time Notifications** — Socket.io powered alerts for all key events
- 🛡️ **Admin Panel** — Analytics dashboard (charts), user management, report moderation, category management

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite, Tailwind CSS, TanStack Query |
| Forms | React Hook Form + Zod validation |
| HTTP | Axios with interceptors |
| Routing | React Router v6 |
| Charts | Recharts |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + httpOnly cookies |
| Security | Helmet, CORS, rate-limiting |
| Real-time | Socket.io |
| Images | Multer + Cloudinary |

---

## 📁 Project Structure

```
Skill Swap Platform/
├── backend/
│   └── src/
│       ├── config/       # DB, env, cloudinary
│       ├── models/       # Mongoose schemas (9 models)
│       ├── controllers/  # Request handlers (10 controllers)
│       ├── routes/       # Express routes (10 route files)
│       ├── services/     # Business logic (5 services)
│       ├── middleware/   # Auth, admin, validation, upload, errors
│       ├── validators/   # Zod schemas
│       ├── utils/        # JWT, bcrypt, apiResponse, pagination
│       └── seed/         # Seed data script
└── frontend/
    └── src/
        ├── pages/        # 16 full pages
        ├── components/   # Reusable UI components
        ├── services/     # API service layer
        ├── context/      # AuthContext
        ├── hooks/        # useDebounce, useAuth
        └── utils/        # Constants, formatDate, helpers
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- npm

### 1. Clone and navigate

```bash
cd "Skill Swap Platform"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update values:

```bash
copy .env.example .env
```

**Key environment variables:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_secret_here_change_in_production
CLIENT_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

### 3. Seed the database

```bash
npm run seed
```

This creates:
- 8 skill categories (Programming, Design, Marketing, etc.)
- 29+ pre-verified skills
- **Admin user**: `admin@skillswap.com` / `admin123`
- **Demo user**: `demo@skillswap.com` / `demo123`

### 4. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**
Backend API runs on: **http://localhost:5000**

---

## 🌐 API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/profiles` | Browse all profiles |
| PATCH | `/api/profiles/me` | Update my profile |
| GET | `/api/skills` | List all skills |
| POST | `/api/requests` | Send swap request |
| PATCH | `/api/requests/:id/accept` | Accept request |
| PATCH | `/api/requests/:id/reject` | Reject request |
| GET | `/api/sessions/mine` | My sessions |
| PATCH | `/api/sessions/:id/complete` | Complete session |
| POST | `/api/reviews` | Leave a review |
| GET | `/api/notifications` | Get notifications |
| GET | `/api/admin/analytics` | Admin analytics |

---

## 👤 User Journey

1. **Sign Up** → Create account
2. **Set Up Profile** → Add bio, location, availability
3. **Add Skills** → What you teach + want to learn
4. **Browse Users** → Find matching skill partners
5. **Send Request** → Propose a skill swap
6. **Accept/Reject** → Receiver decides
7. **Schedule Session** → Set time, meeting link, notes
8. **Mark Complete** → Finalize the session
9. **Leave Review** → Rate your swap partner

---

## 🛡️ Admin Panel

Log in with admin credentials, then access `/admin`:

- **Dashboard** — Charts: requests/month, new users/month, top skills, most active users
- **Users** — Search, block/unblock users
- **Reports** — Review and resolve user reports

---

## 🔒 Security Features

- JWT tokens stored in httpOnly cookies + localStorage fallback
- bcrypt password hashing (12 salt rounds)
- Helmet.js security headers
- CORS restricted to frontend origin
- Rate limiting (100 requests / 15 min window)
- Input validation with Zod on all endpoints
- Role-based route protection (user/admin)
- Blocked user detection on every request

---

## 📊 Database Models

| Model | Purpose |
|-------|---------|
| User | Authentication, role, avatar |
| Profile | Skills, bio, location, ratings |
| Category | Skill categories |
| Skill | Individual skills (linked to category) |
| SwapRequest | Swap workflow state machine |
| Session | Accepted swap sessions |
| Review | Ratings and feedback |
| Notification | In-app alerts |
| Report | Abuse/spam reports |

---

## 🎨 Design System

- **Theme**: Dark mode (Slate-900 base)
- **Primary**: Indigo/Violet gradient
- **Typography**: Inter font
- **Animations**: Fade-in, slide-up, pulse
- **Components**: Cards, badges, modals, skeleton loaders, star ratings, avatars

---

## 🤝 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@skillswap.com | admin123 |
| User | demo@skillswap.com | demo123 |

---

*Built with ❤️ for skill learners everywhere.*
