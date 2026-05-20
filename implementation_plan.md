# Skill Swap Platform — Implementation Plan

## Overview
A full-stack MERN application where users can exchange skills with each other. Users register skills they can teach and skills they want to learn, browse potential skill partners, send swap requests, schedule sessions, and leave reviews. Admins manage users, content, and platform health via a dedicated dashboard.

---

## Tech Stack Decisions

### Backend
- **Node.js + Express.js** — REST API server
- **MongoDB + Mongoose** — Database with schema validation
- **JWT** — Authentication tokens (stored in httpOnly cookies)
- **bcrypt** — Password hashing
- **Zod** — Request validation (cleaner than Joi, TypeScript-friendly)
- **Helmet + CORS + express-rate-limit** — Security middleware
- **Multer + Cloudinary** — Profile image uploads (with local fallback)
- **Socket.io** — Real-time notifications
- **Mongoose-paginate-v2** — Pagination plugin

### Frontend
- **React (Vite)** — Fast build tooling
- **React Router v6** — Client-side routing
- **Tailwind CSS** — Utility-first styling
- **TanStack Query (React Query)** — Server state management, caching, loading states
- **React Hook Form + Zod** — Form management + validation
- **Axios** — HTTP client with interceptors
- **React Toastify** — Toast notifications
- **Recharts** — Analytics charts in admin dashboard
- **Lucide React** — Icon library

---

## Proposed Changes

### Module 1 — Backend Foundation

#### [NEW] `backend/package.json`
#### [NEW] `backend/.env.example`
#### [NEW] `backend/src/config/db.js` — MongoDB connection
#### [NEW] `backend/src/config/env.js` — Environment variable validation
#### [NEW] `backend/src/config/cloudinary.js` — Cloudinary setup
#### [NEW] `backend/src/utils/jwt.js` — Token generation/verification
#### [NEW] `backend/src/utils/bcrypt.js` — Hash/compare passwords
#### [NEW] `backend/src/utils/apiResponse.js` — Standardized response format
#### [NEW] `backend/src/utils/apiError.js` — Custom error class
#### [NEW] `backend/src/utils/pagination.js` — Pagination helper
#### [NEW] `backend/src/utils/constants.js` — App-wide constants
#### [NEW] `backend/src/app.js` — Express app setup with all middleware
#### [NEW] `backend/src/server.js` — HTTP server + Socket.io bootstrap

---

### Module 2 — Database Models

#### [NEW] `backend/src/models/User.js`
- Fields: name, email, password, role, avatar, isBlocked, isVerified
- Index: email (unique)

#### [NEW] `backend/src/models/Profile.js`
- Fields: userId (ref), bio, location, availability, experienceLevel, canTeachSkills[], wantToLearnSkills[], onlineMode, socialLinks, ratingAverage, totalRatings
- Index: userId (unique)

#### [NEW] `backend/src/models/Category.js`
- Fields: name, icon, description, isActive
- Index: name (unique)

#### [NEW] `backend/src/models/Skill.js`
- Fields: name, categoryId (ref), description, isVerified
- Index: name + categoryId

#### [NEW] `backend/src/models/SwapRequest.js`
- Fields: senderId, receiverId, offeredSkillId, requestedSkillId, message, status, senderNote, receiverNote
- Index: senderId, receiverId, status

#### [NEW] `backend/src/models/Session.js`
- Fields: requestId, userAId, userBId, scheduledAt, meetingLink, sessionNote, status, resources[]

#### [NEW] `backend/src/models/Review.js`
- Fields: sessionId, reviewerId, reviewedUserId, rating (1-5), feedback
- Compound unique: reviewerId + sessionId (prevent double review)

#### [NEW] `backend/src/models/Notification.js`
- Fields: userId, type, title, message, isRead, refId, refModel

#### [NEW] `backend/src/models/Report.js`
- Fields: reportedBy, reportedUser, reportType, description, status, adminNote

---

### Module 3 — Validators (Zod)

#### [NEW] `backend/src/validators/auth.schema.js`
#### [NEW] `backend/src/validators/profile.schema.js`
#### [NEW] `backend/src/validators/request.schema.js`
#### [NEW] `backend/src/validators/review.schema.js`
#### [NEW] `backend/src/validators/report.schema.js`
#### [NEW] `backend/src/validators/category.schema.js`

---

### Module 4 — Middleware

#### [NEW] `backend/src/middleware/auth.middleware.js` — JWT verification, attach user
#### [NEW] `backend/src/middleware/admin.middleware.js` — Role check (admin only)
#### [NEW] `backend/src/middleware/validate.middleware.js` — Zod schema validation wrapper
#### [NEW] `backend/src/middleware/upload.middleware.js` — Multer config
#### [NEW] `backend/src/middleware/error.middleware.js` — Global error handler
#### [NEW] `backend/src/middleware/notFound.middleware.js` — 404 handler

---

### Module 5 — Services

#### [NEW] `backend/src/services/auth.service.js` — Signup/login business logic
#### [NEW] `backend/src/services/notification.service.js` — Create notifications + emit socket events
#### [NEW] `backend/src/services/request.service.js` — Swap request business logic
#### [NEW] `backend/src/services/session.service.js` — Session management
#### [NEW] `backend/src/services/analytics.service.js` — Admin analytics aggregations

---

### Module 6 — Controllers + Routes

#### Auth
#### [NEW] `backend/src/controllers/auth.controller.js`
#### [NEW] `backend/src/routes/auth.routes.js`

#### Users
#### [NEW] `backend/src/controllers/user.controller.js`
#### [NEW] `backend/src/routes/user.routes.js`

#### Profiles
#### [NEW] `backend/src/controllers/profile.controller.js`
#### [NEW] `backend/src/routes/profile.routes.js`

#### Skills
#### [NEW] `backend/src/controllers/skill.controller.js`
#### [NEW] `backend/src/routes/skill.routes.js`

#### Swap Requests
#### [NEW] `backend/src/controllers/request.controller.js`
#### [NEW] `backend/src/routes/request.routes.js`

#### Sessions
#### [NEW] `backend/src/controllers/session.controller.js`
#### [NEW] `backend/src/routes/session.routes.js`

#### Reviews
#### [NEW] `backend/src/controllers/review.controller.js`
#### [NEW] `backend/src/routes/review.routes.js`

#### Notifications
#### [NEW] `backend/src/controllers/notification.controller.js`
#### [NEW] `backend/src/routes/notification.routes.js`

#### Reports
#### [NEW] `backend/src/controllers/report.controller.js`
#### [NEW] `backend/src/routes/report.routes.js`

#### Admin
#### [NEW] `backend/src/controllers/admin.controller.js`
#### [NEW] `backend/src/routes/admin.routes.js`

---

### Module 7 — Seed Data

#### [NEW] `backend/src/seed/seed.js` — Seed categories, skills, and a test admin user

---

### Module 8 — Frontend Foundation

#### [NEW] `frontend/package.json`
#### [NEW] `frontend/vite.config.js`
#### [NEW] `frontend/tailwind.config.js`
#### [NEW] `frontend/index.html`
#### [NEW] `frontend/src/main.jsx`
#### [NEW] `frontend/src/App.jsx`
#### [NEW] `frontend/src/index.css` — Tailwind directives + custom design tokens

---

### Module 9 — Frontend Services & Context

#### [NEW] `frontend/src/services/api.js` — Axios instance with interceptors
#### [NEW] `frontend/src/services/auth.api.js`
#### [NEW] `frontend/src/services/user.api.js`
#### [NEW] `frontend/src/services/request.api.js`
#### [NEW] `frontend/src/services/session.api.js`
#### [NEW] `frontend/src/services/review.api.js`
#### [NEW] `frontend/src/services/admin.api.js`
#### [NEW] `frontend/src/services/notification.api.js`
#### [NEW] `frontend/src/context/AuthContext.jsx` — Auth state management
#### [NEW] `frontend/src/hooks/useAuth.js`
#### [NEW] `frontend/src/hooks/useDebounce.js`
#### [NEW] `frontend/src/utils/constants.js`
#### [NEW] `frontend/src/utils/formatDate.js`
#### [NEW] `frontend/src/utils/helper.js`
#### [NEW] `frontend/src/routes/AppRoutes.jsx` — All route definitions + guards

---

### Module 10 — Reusable UI Components

#### [NEW] `frontend/src/components/common/Button.jsx`
#### [NEW] `frontend/src/components/common/Input.jsx`
#### [NEW] `frontend/src/components/common/Select.jsx`
#### [NEW] `frontend/src/components/common/Modal.jsx`
#### [NEW] `frontend/src/components/common/Card.jsx`
#### [NEW] `frontend/src/components/common/Badge.jsx`
#### [NEW] `frontend/src/components/common/Loader.jsx`
#### [NEW] `frontend/src/components/common/EmptyState.jsx`
#### [NEW] `frontend/src/components/common/SkeletonLoader.jsx`
#### [NEW] `frontend/src/components/common/Avatar.jsx`
#### [NEW] `frontend/src/components/common/StarRating.jsx`
#### [NEW] `frontend/src/components/layout/Navbar.jsx`
#### [NEW] `frontend/src/components/layout/Sidebar.jsx`
#### [NEW] `frontend/src/components/layout/Footer.jsx`
#### [NEW] `frontend/src/components/layout/AppLayout.jsx`
#### [NEW] `frontend/src/components/profile/ProfileCard.jsx`
#### [NEW] `frontend/src/components/profile/SkillTag.jsx`
#### [NEW] `frontend/src/components/requests/RequestCard.jsx`
#### [NEW] `frontend/src/components/sessions/SessionCard.jsx`
#### [NEW] `frontend/src/components/admin/StatsCard.jsx`
#### [NEW] `frontend/src/components/admin/UserTable.jsx`

---

### Module 11 — Frontend Pages

#### [NEW] `frontend/src/pages/Landing.jsx` — Hero, features, CTA
#### [NEW] `frontend/src/pages/Login.jsx` — Login form
#### [NEW] `frontend/src/pages/Signup.jsx` — Signup form
#### [NEW] `frontend/src/pages/Dashboard.jsx` — User dashboard with summary cards
#### [NEW] `frontend/src/pages/BrowseUsers.jsx` — Search + filter users
#### [NEW] `frontend/src/pages/Profile.jsx` — View/edit user profile
#### [NEW] `frontend/src/pages/MySkills.jsx` — Manage teach/learn skills
#### [NEW] `frontend/src/pages/Requests.jsx` — All swap requests (sent/received)
#### [NEW] `frontend/src/pages/RequestDetail.jsx` — Single request detail + actions
#### [NEW] `frontend/src/pages/Sessions.jsx` — All sessions
#### [NEW] `frontend/src/pages/Notifications.jsx` — Notification feed
#### [NEW] `frontend/src/pages/Reviews.jsx` — Review management
#### [NEW] `frontend/src/pages/AdminDashboard.jsx` — Analytics charts
#### [NEW] `frontend/src/pages/AdminUsers.jsx` — User management table
#### [NEW] `frontend/src/pages/AdminReports.jsx` — Report management
#### [NEW] `frontend/src/pages/NotFound.jsx` — 404 page

---

## Design System

- **Primary**: Indigo/Violet gradient (`#6366f1` → `#8b5cf6`)
- **Accent**: Emerald (`#10b981`) for success states
- **Warning**: Amber (`#f59e0b`)
- **Danger**: Rose (`#f43f5e`)
- **Background**: Dark slate (`#0f172a`) with card surfaces (`#1e293b`)
- **Typography**: Inter font (Google Fonts)
- **Border Radius**: 12px cards, 8px inputs
- **Glassmorphism** on hero sections and modals

---

## Verification Plan

### Backend
- Run `npm run dev` and verify server starts on port 5000
- Test all endpoints with seed data
- Check JWT auth, role guards, validation errors

### Frontend
- Run `npm run dev` and verify all pages render
- Test complete user journey: signup → profile → browse → request → session → review
- Test admin panel analytics and user management

### Integration
- Verify frontend ↔ backend API calls work end-to-end
- Test Socket.io notifications fire on request actions

---

## Execution Order

1. ✅ Backend: Package setup, config, utils
2. ✅ Backend: All 9 Mongoose models
3. ✅ Backend: Validators + middleware
4. ✅ Backend: Services + controllers + routes
5. ✅ Backend: Seed script
6. ✅ Frontend: Vite setup + Tailwind config
7. ✅ Frontend: Services, context, hooks, utils
8. ✅ Frontend: All reusable UI components
9. ✅ Frontend: All 16 pages
10. ✅ README + .env.example
