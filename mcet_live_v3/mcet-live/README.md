# MCET Hub — Live Real-Time Portal v3.0
# Node.js + SQLite + MD5 + Server-Sent Events

## Quick Start (3 commands)

```bash
npm install
npm start
# Open http://localhost:3000
```

---

## Default Logins

| Role    | ID             | Password     |
|---------|----------------|--------------|
| Admin   | ADMIN001       | admin123     |
| Student | 727625BSC023   | jai123       |
| Student | 727625BSC037   | nav123       |
| Student | 727625BSC035   | muthu123     |
| Staff   | STAFF001       | john123      |
| Staff   | STAFF002       | shan123      |

---

## Architecture

```
Browser A (Admin)                    Browser B (Student)
    |                                      |
    |── PUT /api/users/:id ──► server.js   |
                                    │      |
                              SQLite DB    |
                                    │      |
                              broadcast()  |
                                    │      |
                    ◄── SSE event ──┘──────►
                    (user_updated)   (user_updated)
                         ↓                ↓
                   Table refreshes   Profile refreshes
                   INSTANTLY         INSTANTLY
```

Every write → `broadcast(event, data)` → all connected browsers update in real-time via Server-Sent Events. **No polling. No page refresh.**

---

## File Structure

```
mcet-live/
├── server.js          (516 lines)  — Express + 22 API routes + SSE broadcaster
├── db.js              (315 lines)  — SQLite schema + seed data
├── package.json                    — npm dependencies
├── README.md
├── mcet_hub.sqlite                 — Auto-created on first run
└── public/
    ├── api.js         (291 lines)  — Theme + MD5 + OTP Modal + LiveDB SSE client
    ├── login.html                  — Login with MD5 hash display
    ├── student.html   (4084 lines) — Full student portal (live-patched)
    ├── admin.html     (1882 lines) — Admin portal (live-patched)
    ├── staff.html                  — Staff portal (theme-patched)
    ├── data.js                     — Original data (offline fallback)
    └── logo.png
```

---

## Features

### MD5 Password Hashing
- Client hashes password with `md5(password)` **before** sending
- Login page shows live MD5 hash as you type (transparency)
- Server stores `password_hash` in SQLite — never plain text
- Admin can reset passwords; hash computed server-side with `md5(newPassword)`

### Live Real-Time Database
All DB writes push SSE events to connected browsers:

| Event | Triggered by | Who receives |
|-------|-------------|-------------|
| `user_added` | Admin adds user | All admin windows refresh |
| `user_updated` | Admin edits / student updates profile | Student profile refreshes instantly |
| `marks_updated` | Admin edits marks | Student marks section refreshes |
| `attendance_updated` | Admin edits attendance | Student dashboard + attendance refreshes |
| `announcement_added` | Admin posts | All student announcement pages refresh |
| `announcement_deleted` | Admin deletes | All connected browsers remove it |
| `od_request_updated` | Staff approves OD | Student OD portal refreshes |
| `user_deleted` | Admin deletes account | That student is auto-logged-out |

### 2FA OTP for Sensitive Actions
1. **Password change** → OTP sent to college email → verified → password saved
2. **Certificate download** → OTP modal → verified → PDF generates
3. OTP expires in 10 minutes; stored in `otp_tokens` table

### Social Platform Profiles
Students can add:
- 🔗 LinkedIn
- ⌨ GitHub  
- ⚡ LeetCode
- 🔴 TryHackMe

Admin can edit these in the Edit User modal. All saved live to SQLite.

### Dual Email Display
- **College email**: `727625bsc023@mcet.in` — set by admin, shown prominently
- **Personal email**: editable by the student

### Activity Log (Admin)
- Full log from SQLite `activity_log` table
- Per-student login statistics: total attempts, successes, failures, last seen
- Lock/Unlock buttons directly from the login stats table

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/login | MD5 auth + attempt tracking |
| GET | /api/user/:id | Full user + marks + attendance |
| GET | /api/users | Admin list (with login stats) |
| POST | /api/users | Admin add user |
| PUT | /api/users/:id | Admin edit user |
| DELETE | /api/users/:id | Admin soft-delete |
| PATCH | /api/users/:id/profile | Student updates own profile |
| PUT | /api/marks/:id | Admin update marks → live push |
| PUT | /api/attendance/:id | Admin update attendance → live push |
| POST | /api/otp/send | Generate OTP (email if configured) |
| POST | /api/otp/verify | Verify OTP |
| POST | /api/change-password | Change password (OTP required) |
| GET | /api/announcements | List announcements |
| POST | /api/announcements | Admin post → live push |
| DELETE | /api/announcements/:id | Admin delete → live push |
| POST | /api/od-requests | Student submits OD |
| PUT | /api/od-requests/:id | Staff approve/reject OD |
| GET | /api/activity-log | Full log + login stats |
| GET | /api/events | SSE stream (keep-alive) |

---

## Email OTP Setup (Optional)

By default OTPs are shown on-screen (demo mode).

To send real emails, set environment variables:
```bash
EMAIL_USER=your@gmail.com EMAIL_PASS=your_app_password npm start
```

Get a Gmail App Password at: https://myaccount.google.com/apppasswords

To hide demo OTPs in production:
```bash
NODE_ENV=production npm start
```

---

## Production Deployment

```bash
# With PM2
npm install -g pm2
NODE_ENV=production pm2 start server.js --name mcet-hub
pm2 save && pm2 startup

# With nginx reverse proxy (HTTPS required for SSE in production)
# Add to nginx config:
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Connection '';       # Critical for SSE
    proxy_buffering off;                  # Critical for SSE
    proxy_cache off;
    proxy_set_header X-Forwarded-For $remote_addr;
}
```

---

## How the Live DB Works (Technical)

```
server.js
  ├── sseClients = new Set()          — all connected browsers
  ├── broadcast(event, data)          — sends to ALL clients
  │     └── res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
  │
  ├── PUT /api/users/:id
  │     ├── UPDATE users SET ... WHERE id=?    ← SQLite write
  │     └── broadcast('user_updated', user)    ← instant push
  │
  └── GET /api/events                 — SSE endpoint
        └── res.write('event: connected\ndata: ...\n\n')

api.js (browser)
  └── LiveDB.connect()
        └── new EventSource('/api/events')
              ├── .addEventListener('user_updated', data => ...)
              ├── .addEventListener('marks_updated', data => ...)
              └── auto-reconnects on disconnect
```
