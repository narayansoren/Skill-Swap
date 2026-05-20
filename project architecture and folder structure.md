# 1) Exact Folder Structure

## Backend

```bash
backend/
├─ src/
│  ├─ config/
│  │  ├─ db.js
│  │  ├─ env.js
│  │  └─ cloudinary.js
│  │
│  ├─ models/
│  │  ├─ User.js
│  │  ├─ Profile.js
│  │  ├─ Skill.js
│  │  ├─ SwapRequest.js
│  │  ├─ Session.js
│  │  ├─ Review.js
│  │  ├─ Notification.js
│  │  ├─ Report.js
│  │  └─ Category.js
│  │
│  ├─ controllers/
│  │  ├─ auth.controller.js
│  │  ├─ user.controller.js
│  │  ├─ profile.controller.js
│  │  ├─ skill.controller.js
│  │  ├─ request.controller.js
│  │  ├─ session.controller.js
│  │  ├─ review.controller.js
│  │  ├─ notification.controller.js
│  │  ├─ report.controller.js
│  │  └─ admin.controller.js
│  │
│  ├─ routes/
│  │  ├─ auth.routes.js
│  │  ├─ user.routes.js
│  │  ├─ profile.routes.js
│  │  ├─ skill.routes.js
│  │  ├─ request.routes.js
│  │  ├─ session.routes.js
│  │  ├─ review.routes.js
│  │  ├─ notification.routes.js
│  │  ├─ report.routes.js
│  │  └─ admin.routes.js
│  │
│  ├─ middleware/
│  │  ├─ auth.middleware.js
│  │  ├─ admin.middleware.js
│  │  ├─ error.middleware.js
│  │  ├─ notFound.middleware.js
│  │  ├─ validate.middleware.js
│  │  └─ upload.middleware.js
│  │
│  ├─ services/
│  │  ├─ auth.service.js
│  │  ├─ notification.service.js
│  │  ├─ request.service.js
│  │  ├─ session.service.js
│  │  └─ analytics.service.js
│  │
│  ├─ validators/
│  │  ├─ auth.schema.js
│  │  ├─ profile.schema.js
│  │  ├─ request.schema.js
│  │  ├─ review.schema.js
│  │  ├─ report.schema.js
│  │  └─ category.schema.js
│  │
│  ├─ utils/
│  │  ├─ jwt.js
│  │  ├─ bcrypt.js
│  │  ├─ apiResponse.js
│  │  ├─ apiError.js
│  │  ├─ pagination.js
│  │  └─ constants.js
│  │
│  ├─ app.js
│  └─ server.js
│
├─ .env
├─ .env.example
├─ package.json
└─ README.md
```

---

## Frontend

```bash
frontend/
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Navbar.jsx
│  │  │  ├─ Sidebar.jsx
│  │  │  └─ Footer.jsx
│  │  ├─ common/
│  │  │  ├─ Button.jsx
│  │  │  ├─ Input.jsx
│  │  │  ├─ Select.jsx
│  │  │  ├─ Modal.jsx
│  │  │  ├─ Card.jsx
│  │  │  ├─ Badge.jsx
│  │  │  ├─ Loader.jsx
│  │  │  └─ EmptyState.jsx
│  │  ├─ profile/
│  │  ├─ requests/
│  │  ├─ sessions/
│  │  └─ admin/
│  │
│  ├─ pages/
│  │  ├─ Landing.jsx
│  │  ├─ Login.jsx
│  │  ├─ Signup.jsx
│  │  ├─ Dashboard.jsx
│  │  ├─ BrowseUsers.jsx
│  │  ├─ Profile.jsx
│  │  ├─ MySkills.jsx
│  │  ├─ Requests.jsx
│  │  ├─ RequestDetail.jsx
│  │  ├─ Sessions.jsx
│  │  ├─ Notifications.jsx
│  │  ├─ Reviews.jsx
│  │  ├─ AdminDashboard.jsx
│  │  ├─ AdminUsers.jsx
│  │  ├─ AdminReports.jsx
│  │  └─ NotFound.jsx
│  │
│  ├─ hooks/
│  │  ├─ useAuth.js
│  │  ├─ useFetch.js
│  │  └─ useDebounce.js
│  │
│  ├─ services/
│  │  ├─ api.js
│  │  ├─ auth.api.js
│  │  ├─ user.api.js
│  │  ├─ request.api.js
│  │  ├─ session.api.js
│  │  ├─ review.api.js
│  │  └─ admin.api.js
│  │
│  ├─ context/
│  │  └─ AuthContext.jsx
│  │
│  ├─ routes/
│  │  └─ AppRoutes.jsx
│  │
│  ├─ utils/
│  │  ├─ constants.js
│  │  ├─ formatDate.js
│  │  └─ helper.js
│  │
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
│
├─ index.html
├─ package.json
└─ vite.config.js
```

---

# 2) Database Schema Summary

## 1. User

Basic login + role info.

```js
{
  name,
  email,
  password,
  role: "user" | "admin",
  avatar,
  isBlocked,
  createdAt,
  updatedAt
}
```

### Important fields:

* `email` unique
* `password` hashed
* `role` for admin access
* `isBlocked` for moderation

---

## 2. Profile

User ka detailed skill profile.

```js
{
  userId,
  bio,
  location,
  availability,
  experienceLevel,
  canTeachSkills: [skillId],
  wantToLearnSkills: [skillId],
  onlineMode,
  socialLinks,
  ratingAverage,
  totalRatings,
  createdAt,
  updatedAt
}
```

---

## 3. Skill

Master skill list ya user skills.

```js
{
  name,
  categoryId,
  description,
  createdAt,
  updatedAt
}
```

---

## 4. Category

Skill groups ke liye.

```js
{
  name,
  icon,
  description,
  createdAt,
  updatedAt
}
```

Example:

* Programming
* Design
* Marketing
* Language

---

## 5. SwapRequest

Main request flow.

```js
{
  senderId,
  receiverId,
  offeredSkillId,
  requestedSkillId,
  message,
  status: "pending" | "accepted" | "rejected" | "cancelled" | "completed",
  senderNote,
  receiverNote,
  createdAt,
  updatedAt
}
```

---

## 6. Session

Accepted request ke baad session record.

```js
{
  requestId,
  userAId,
  userBId,
  scheduledAt,
  meetingLink,
  sessionNote,
  status: "upcoming" | "completed" | "cancelled",
  resources: [],
  createdAt,
  updatedAt
}
```

---

## 7. Review

Feedback and ratings.

```js
{
  sessionId,
  reviewerId,
  reviewedUserId,
  rating,
  feedback,
  createdAt,
  updatedAt
}
```

---

## 8. Notification

User alerts.

```js
{
  userId,
  type: "request" | "accept" | "reject" | "session" | "review" | "report",
  title,
  message,
  isRead,
  refId,
  createdAt,
  updatedAt
}
```

---

## 9. Report

Abuse/spam reporting.

```js
{
  reportedBy,
  reportedUser,
  reportType,
  description,
  status: "open" | "reviewed" | "resolved",
  createdAt,
  updatedAt
}
```

---

# 3) API List

## Auth APIs

* `POST /api/auth/signup`
* `POST /api/auth/login`
* `POST /api/auth/logout`
* `GET /api/auth/me`

---

## User APIs

* `GET /api/users/me`
* `PATCH /api/users/me`
* `GET /api/users/:id`
* `GET /api/users`
* `DELETE /api/users/:id`  *(admin only if needed)*

---

## Profile APIs

* `POST /api/profiles`
* `GET /api/profiles/me`
* `PATCH /api/profiles/me`
* `GET /api/profiles`
* `GET /api/profiles/:userId`

---

## Skill APIs

* `POST /api/skills`
* `GET /api/skills`
* `GET /api/skills/:id`
* `PATCH /api/skills/:id`
* `DELETE /api/skills/:id`

---

## Request APIs

* `POST /api/requests`
* `GET /api/requests/mine`
* `GET /api/requests/sent`
* `GET /api/requests/received`
* `GET /api/requests/:id`
* `PATCH /api/requests/:id/accept`
* `PATCH /api/requests/:id/reject`
* `PATCH /api/requests/:id/cancel`
* `PATCH /api/requests/:id/complete`

---

## Session APIs

* `GET /api/sessions/mine`
* `GET /api/sessions/:id`
* `PATCH /api/sessions/:id`
* `PATCH /api/sessions/:id/complete`
* `DELETE /api/sessions/:id`

---

## Review APIs

* `POST /api/reviews`
* `GET /api/reviews/user/:userId`
* `GET /api/reviews/me`
* `DELETE /api/reviews/:id`

---

## Notification APIs

* `GET /api/notifications`
* `PATCH /api/notifications/:id/read`
* `PATCH /api/notifications/read-all`
* `DELETE /api/notifications/:id`

---

## Report APIs

* `POST /api/reports`
* `GET /api/reports/mine`
* `GET /api/reports`
* `PATCH /api/reports/:id`
* `DELETE /api/reports/:id`

---

## Admin APIs

* `GET /api/admin/analytics`
* `GET /api/admin/users`
* `PATCH /api/admin/users/:id/block`
* `PATCH /api/admin/users/:id/unblock`
* `GET /api/admin/requests`
* `GET /api/admin/reports`
* `PATCH /api/admin/reports/:id/resolve`
* `GET /api/admin/categories`
* `POST /api/admin/categories`
* `PATCH /api/admin/categories/:id`
* `DELETE /api/admin/categories/:id`

---

# 4) Best workflow logic for the app

## User journey

1. Signup
2. Login
3. Profile create/update
4. Add teach/learn skills
5. Browse users
6. Send request
7. Accept/reject
8. Session create
9. Complete session
10. Rating/review
11. Notifications update

---

## Admin journey

1. View dashboard analytics
2. Monitor requests
3. Check reports
4. Block abusive users
5. Manage categories
6. Track active platform usage

---


```text
Use this exact folder structure and generate clean, modular code accordingly. Do not flatten everything into one file. Separate models, controllers, routes, middleware, services, validators, and reusable frontend components properly.
```