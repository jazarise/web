// ================================================================
//  MCET Hub — Live Server  v3.0   (server.js)
//  Node.js + Express + SQLite (better-sqlite3) + MD5
//  Real-time: Server-Sent Events push every DB change instantly
//
//  Run:  npm install && npm start
//  URL:  http://localhost:3000
// ================================================================
'use strict';
const express    = require('express');
const cors       = require('cors');
const path       = require('path');
const md5        = require('md5');
const db         = require('./db');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ───────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ================================================================
//  LIVE PUSH — Server-Sent Events
//  Every write calls broadcast(event, payload) which pushes to
//  ALL connected browsers instantly — no polling needed.
// ================================================================
const sseClients = new Set();

function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try { res.write(msg); } catch(e) { sseClients.delete(res); }
  }
}

// SSE endpoint — browsers connect once and receive all future pushes
app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type',  'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection',    'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.flushHeaders();

  // Send a heartbeat every 25s to keep connection alive
  const heartbeat = setInterval(() => {
    try { res.write(': heartbeat\n\n'); } catch(e) { clearInterval(heartbeat); }
  }, 25_000);

  sseClients.add(res);
  res.write('event: connected\ndata: {"ok":true}\n\n');

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
  });
});

// ── Helpers ──────────────────────────────────────────────────
const clientIP  = req => (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
const safeUser  = u => { if (!u) return null; const { password_hash: _, ...rest } = u; return rest; };

function logActivity(userId, userName, userRole, action, details = '', ip = '') {
  try {
    db.prepare(`INSERT INTO activity_log(user_id,user_name,user_role,action,details,ip_address)
                VALUES(?,?,?,?,?,?)`).run(userId, userName, userRole, action, details, ip);
  } catch(_) {}
}

function verifyAdmin(adminId) {
  const a = db.prepare("SELECT role FROM users WHERE id=? AND is_deleted=0").get(adminId);
  return a?.role === 'admin';
}

// ================================================================
//  POST /api/login
//  Body: { id, password_hash (MD5), role }
// ================================================================
app.post('/api/login', (req, res) => {
  const { id = '', password_hash = '', role = 'student' } = req.body;
  const ip = clientIP(req);

  const user = db.prepare("SELECT * FROM users WHERE id=? AND is_deleted=0").get(id.toUpperCase());
  if (!user) {
    db.prepare("INSERT INTO login_attempts(user_id,ip_address,status) VALUES(?,?,'failed')").run(id, ip);
    return res.json({ success: false, error: 'Invalid credentials' });
  }

  if (user.is_locked) {
    logActivity(id, id, role, 'LOGIN_BLOCKED', 'Account locked', ip);
    return res.json({ success: false, error: 'Account locked by administrator. Contact admin.' });
  }

  // Count recent failed attempts (last 30 min)
  const fails = db.prepare(`SELECT COUNT(*) as c FROM login_attempts
    WHERE user_id=? AND status='failed' AND attempted_at > datetime('now','-30 minutes')`).get(id).c;

  if (fails >= 5) {
    db.prepare("UPDATE users SET is_locked=1 WHERE id=?").run(id);
    db.prepare("INSERT INTO login_attempts(user_id,ip_address,status) VALUES(?,?,'locked')").run(id, ip);
    logActivity(id, id, role, 'ACCOUNT_LOCKED', 'Auto-locked: 5 failed attempts', ip);
    broadcast('user_updated', { id, is_locked: 1 });
    return res.json({ success: false, error: 'Account locked after 5 failed attempts.' });
  }

  if (user.password_hash !== password_hash || user.role !== role) {
    db.prepare("INSERT INTO login_attempts(user_id,ip_address,status) VALUES(?,?,'failed')").run(id, ip);
    logActivity(id, id, role, 'LOGIN_FAILED', `Attempt #${fails + 1}`, ip);
    return res.json({ success: false, error: `Invalid credentials. ${Math.max(0, 4 - fails)} attempt(s) left.` });
  }

  db.prepare("INSERT INTO login_attempts(user_id,ip_address,status) VALUES(?,?,'success')").run(id, ip);
  logActivity(id, user.name, user.role, 'LOGIN_SUCCESS', 'Logged in', ip);

  // Enrich with marks & attendance for student
  const marks = user.role === 'student'
    ? db.prepare("SELECT * FROM marks WHERE student_id=? ORDER BY subject_name").all(id) : [];
  const att   = user.role === 'student'
    ? db.prepare("SELECT * FROM attendance WHERE student_id=? ORDER BY subject_name").all(id) : [];
  const overall = att.length ? +(att.reduce((s,a)=>s+a.pct,0)/att.length).toFixed(1) : 0;

  res.json({ success: true, user: safeUser(user), marks, attendance: { overall, subjects: att } });
});

// ================================================================
//  GET /api/user/:id  — full user data (live)
// ================================================================
app.get('/api/user/:id', (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id=? AND is_deleted=0").get(req.params.id);
  if (!user) return res.json({ success: false, error: 'Not found' });

  const marks = db.prepare("SELECT * FROM marks WHERE student_id=? ORDER BY subject_name").all(req.params.id);
  const att   = db.prepare("SELECT * FROM attendance WHERE student_id=? ORDER BY subject_name").all(req.params.id);
  const overall = att.length ? +(att.reduce((s,a)=>s+a.pct,0)/att.length).toFixed(1) : 0;
  const fees_paid    = db.prepare("SELECT * FROM fees WHERE student_id=? AND status='paid' ORDER BY paid_date DESC").all(req.params.id);
  const fees_pending = db.prepare("SELECT * FROM fees WHERE student_id=? AND status='pending'").all(req.params.id);

  res.json({
    success: true,
    user: safeUser(user),
    marks,
    attendance: { overall, subjects: att },
    fees: { paid: fees_paid, pending: fees_pending }
  });
});

// ================================================================
//  GET /api/users  — admin: all users with login stats
// ================================================================
app.get('/api/users', (req, res) => {
  const { admin_id, role = 'all', search = '' } = req.query;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  let sql = `SELECT id,name,role,year,sem,dept,dept_short,section,batch,college_email,personal_email,
    phone,blood,hostel,hostel_room,cgpa,sgpa,active_backlogs,wallet,roll_no,designation,
    linkedin_url,github_url,leetcode_url,tryhackme_url,is_locked,photo_verified,created_at
    FROM users WHERE is_deleted=0`;
  const params = [];
  if (role !== 'all') { sql += ' AND role=?'; params.push(role); }
  if (search) {
    sql += ' AND (name LIKE ? OR id LIKE ? OR college_email LIKE ?)';
    const q = `%${search}%`; params.push(q, q, q);
  }
  sql += ' ORDER BY role, name';

  const statsStmt = db.prepare(`SELECT COUNT(*) total,
    SUM(CASE WHEN status='success' THEN 1 ELSE 0 END) success_count,
    SUM(CASE WHEN status='failed'  THEN 1 ELSE 0 END) fail_count,
    MAX(attempted_at) last_login
    FROM login_attempts WHERE user_id=?`);

  const users = db.prepare(sql).all(...params).map(u => ({
    ...u, login_stats: statsStmt.get(u.id)
  }));

  res.json({ success: true, users });
});

// ================================================================
//  POST /api/users  — admin: add user  →  broadcasts 'user_added'
// ================================================================
app.post('/api/users', (req, res) => {
  const data = req.body;
  if (!verifyAdmin(data.admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  const id = (data.id || '').toUpperCase();
  if (!id || !data.name) return res.json({ success: false, error: 'ID and Name required' });
  if (db.prepare("SELECT id FROM users WHERE id=?").get(id)) return res.json({ success: false, error: 'ID already exists' });

  db.prepare(`INSERT INTO users(id,name,role,password_hash,year,sem,dept,dept_short,section,batch,
    college_email,personal_email,phone,blood,hostel,cgpa,sgpa,active_backlogs,wallet,roll_no,designation)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
    id, data.name, data.role||'student', md5(data.password||'changeme123'),
    data.year||1, data.sem||2, data.dept||'B.E. Cyber Security', data.dept_short||'CYS',
    data.section||'A', data.batch||'2025-29',
    data.college_email || `${id.toLowerCase()}@mcet.in`,
    data.personal_email||'', data.phone||'', data.blood||'O+', data.hostel||0,
    data.cgpa||'', data.sgpa||'', data.active_backlogs||0, data.wallet||0,
    data.roll_no||id, data.designation||(data.role==='staff'?'Assistant Professor':'Student')
  );

  logActivity(data.admin_id,'Admin','admin','ADD_USER',`Added: ${id} (${data.name})`, clientIP(req));

  const newUser = safeUser(db.prepare("SELECT * FROM users WHERE id=?").get(id));
  broadcast('user_added', newUser);                    // ← LIVE PUSH
  res.json({ success: true, message: 'User added', user: newUser });
});

// ================================================================
//  PUT /api/users/:id  — admin: edit  →  broadcasts 'user_updated'
// ================================================================
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const data   = req.body;
  if (!verifyAdmin(data.admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  const allowed = ['name','year','sem','dept','dept_short','section','batch',
    'college_email','personal_email','phone','address','blood','hostel','hostel_room',
    'parent_name','parent_phone','parent_relation','parent_email','cgpa','sgpa',
    'active_backlogs','wallet','roll_no','designation','subjects',
    'linkedin_url','github_url','leetcode_url','tryhackme_url',
    'is_locked','photo_verified'];

  const sets = [], vals = [];
  allowed.forEach(f => { if (data[f] !== undefined) { sets.push(`${f}=?`); vals.push(data[f]); } });
  if (data.new_password) { sets.push('password_hash=?'); vals.push(md5(data.new_password)); }
  if (!sets.length) return res.json({ success: false, error: 'Nothing to update' });

  vals.push(id);
  db.prepare(`UPDATE users SET ${sets.join(',')},updated_at=datetime('now') WHERE id=?`).run(...vals);

  const target = safeUser(db.prepare("SELECT * FROM users WHERE id=?").get(id));
  logActivity(data.admin_id,'Admin','admin','EDIT_USER',`Updated: ${id} (${target?.name})`, clientIP(req));

  broadcast('user_updated', target);                   // ← LIVE PUSH
  res.json({ success: true, message: 'User updated', user: target });
});

// ================================================================
//  DELETE /api/users/:id  — soft-delete  →  broadcasts 'user_deleted'
// ================================================================
app.delete('/api/users/:id', (req, res) => {
  const { id }   = req.params;
  const admin_id = req.body?.admin_id || req.query?.admin_id;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  const target = db.prepare("SELECT name,role FROM users WHERE id=?").get(id);
  if (!target) return res.json({ success: false, error: 'User not found' });

  db.prepare("UPDATE users SET is_deleted=1 WHERE id=?").run(id);
  logActivity(admin_id,'Admin','admin','DELETE_USER',`Deleted: ${id} (${target.name})`, clientIP(req));

  broadcast('user_deleted', { id });                   // ← LIVE PUSH
  res.json({ success: true, message: 'User deleted' });
});

// ================================================================
//  PATCH /api/users/:id/profile — student updates own profile
// ================================================================
app.patch('/api/users/:id/profile', (req, res) => {
  const { id } = req.params;
  const data   = req.body;
  const user   = db.prepare("SELECT name,role FROM users WHERE id=? AND is_deleted=0").get(id);
  if (!user) return res.json({ success: false, error: 'User not found' });

  const allowed = ['personal_email','phone','address','linkedin_url','github_url','leetcode_url','tryhackme_url'];
  const sets = [], vals = [];
  allowed.forEach(f => { if (data[f] !== undefined) { sets.push(`${f}=?`); vals.push(data[f]); } });
  if (!sets.length) return res.json({ success: false, error: 'Nothing to update' });

  vals.push(id);
  db.prepare(`UPDATE users SET ${sets.join(',')},updated_at=datetime('now') WHERE id=?`).run(...vals);

  logActivity(id, user.name, user.role, 'PROFILE_UPDATED', sets.map(s=>s.split('=')[0]).join(', '), clientIP(req));

  const updated = safeUser(db.prepare("SELECT * FROM users WHERE id=?").get(id));
  broadcast('user_updated', updated);                  // ← LIVE PUSH
  res.json({ success: true, message: 'Profile updated', user: updated });
});

// ================================================================
//  PUT /api/marks/:id  — admin: update marks  →  broadcasts 'marks_updated'
// ================================================================
app.put('/api/marks/:id', (req, res) => {
  const { id } = req.params;
  const { admin_id, subject_code, ia1, ia2, model, grade } = req.body;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  db.prepare(`UPDATE marks SET ia1=?,ia2=?,model=?,grade=?,
    pct=CAST(ROUND((ia1+ia2)/2.0/50*100,1) AS REAL)
    WHERE student_id=? AND subject_code=?`).run(ia1, ia2, model, grade, id, subject_code);

  const marks = db.prepare("SELECT * FROM marks WHERE student_id=?").all(id);
  logActivity(admin_id,'Admin','admin','MARKS_UPDATED', `${id} — ${subject_code}`, clientIP(req));

  broadcast('marks_updated', { student_id: id, marks });  // ← LIVE PUSH
  res.json({ success: true, marks });
});

// ================================================================
//  PUT /api/attendance/:id  — admin: update attendance
// ================================================================
app.put('/api/attendance/:id', (req, res) => {
  const { id } = req.params;
  const { admin_id, subject_code, present, total, od } = req.body;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  const absent = total - present - (od || 0);
  const pct    = total ? +(present / total * 100).toFixed(1) : 0;
  db.prepare(`UPDATE attendance SET present=?,absent=?,od=?,total_classes=?,pct=? WHERE student_id=? AND subject_code=?`)
    .run(present, absent, od||0, total, pct, id, subject_code);

  const att = db.prepare("SELECT * FROM attendance WHERE student_id=?").all(id);
  const overall = att.length ? +(att.reduce((s,a)=>s+a.pct,0)/att.length).toFixed(1) : 0;

  broadcast('attendance_updated', { student_id: id, attendance: { overall, subjects: att } }); // ← LIVE PUSH
  res.json({ success: true, attendance: { overall, subjects: att } });
});

// ================================================================
//  OTP — Send
//  POST /api/otp/send  { user_id, purpose }
// ================================================================
app.post('/api/otp/send', (req, res) => {
  const { user_id, purpose } = req.body;
  if (!user_id || !purpose) return res.json({ success: false, error: 'Missing fields' });

  const user = db.prepare("SELECT name,college_email,personal_email,phone FROM users WHERE id=? AND is_deleted=0").get(user_id);
  if (!user) return res.json({ success: false, error: 'User not found' });

  const otp     = String(Math.floor(100000 + Math.random() * 900000));
  const contact = user.college_email || user.personal_email || user.phone || 'unknown';

  // Invalidate previous OTPs
  db.prepare("UPDATE otp_tokens SET used=1 WHERE user_id=? AND purpose=? AND used=0").run(user_id, purpose);
  // Store new OTP (expires in 10 min)
  db.prepare(`INSERT INTO otp_tokens(user_id,otp,purpose,contact,expires_at)
    VALUES(?,?,?,?,datetime('now','+10 minutes'))`).run(user_id, otp, purpose, contact);

  logActivity(user_id, user.name, '', 'OTP_SENT', `Purpose: ${purpose} → ${contact}`, clientIP(req));

  // Send real email if configured
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const nodemailer = require('nodemailer');
      const t = nodemailer.createTransport({ service:'gmail', auth:{ user:process.env.EMAIL_USER, pass:process.env.EMAIL_PASS } });
      t.sendMail({
        from: `"MCET Hub" <${process.env.EMAIL_USER}>`, to: contact,
        subject: `MCET Hub OTP — ${purpose.replace(/_/g,' ')}`,
        html: `<h2 style="color:#f97316">MCET Hub Security Code</h2>
               <p>Your OTP for <b>${purpose.replace(/_/g,' ')}</b>:</p>
               <h1 style="font-family:monospace;letter-spacing:8px;color:#111;font-size:36px">${otp}</h1>
               <p>Valid for <b>10 minutes</b>. Never share this code.</p>`
      }).catch(e => console.warn('Email error:', e.message));
    } catch(_) {}
  }

  res.json({
    success: true, message: `OTP sent to ${contact}`, contact, expires_in: 600,
    // DEMO ONLY — remove in production
    demo_otp: process.env.NODE_ENV === 'production' ? undefined : otp
  });
});

// ================================================================
//  OTP — Verify
//  POST /api/otp/verify  { user_id, otp, purpose }
// ================================================================
app.post('/api/otp/verify', (req, res) => {
  const { user_id, otp, purpose } = req.body;
  if (!user_id || !otp || !purpose) return res.json({ success: false, error: 'Missing fields' });

  const token = db.prepare(`SELECT id FROM otp_tokens
    WHERE user_id=? AND otp=? AND purpose=? AND used=0 AND expires_at>datetime('now')
    ORDER BY created_at DESC LIMIT 1`).get(user_id, otp, purpose);

  if (!token) return res.json({ success: false, error: 'Invalid or expired OTP' });

  db.prepare("UPDATE otp_tokens SET used=1 WHERE id=?").run(token.id);
  logActivity(user_id, user_id, '', 'OTP_VERIFIED', `Purpose: ${purpose}`, clientIP(req));
  res.json({ success: true, message: 'OTP verified' });
});

// ================================================================
//  POST /api/change-password  (requires OTP)
// ================================================================
app.post('/api/change-password', (req, res) => {
  const { user_id, new_password_hash, otp } = req.body;
  if (!user_id || !new_password_hash || !otp) return res.json({ success: false, error: 'Missing fields' });

  const token = db.prepare(`SELECT id FROM otp_tokens
    WHERE user_id=? AND otp=? AND purpose='change_password' AND used=0 AND expires_at>datetime('now')
    ORDER BY created_at DESC LIMIT 1`).get(user_id, otp);

  if (!token) return res.json({ success: false, error: 'Invalid or expired OTP' });

  db.prepare("UPDATE users SET password_hash=?,updated_at=datetime('now') WHERE id=?").run(new_password_hash, user_id);
  db.prepare("UPDATE otp_tokens SET used=1 WHERE id=?").run(token.id);

  const u = db.prepare("SELECT name FROM users WHERE id=?").get(user_id);
  logActivity(user_id, u?.name||user_id, '', 'PASSWORD_CHANGED', 'Via 2FA OTP', clientIP(req));
  broadcast('user_updated', { id: user_id, passwordChanged: true }); // ← LIVE PUSH
  res.json({ success: true, message: 'Password changed successfully' });
});

// ================================================================
//  GET /api/announcements
// ================================================================
app.get('/api/announcements', (_req, res) => {
  const rows = db.prepare("SELECT * FROM announcements ORDER BY posted_at DESC LIMIT 50").all();
  res.json({ success: true, announcements: rows });
});

// ================================================================
//  POST /api/announcements  →  broadcasts 'announcement_added'
// ================================================================
app.post('/api/announcements', (req, res) => {
  const { admin_id, title, body, priority = 'medium' } = req.body;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });
  if (!title || !body) return res.json({ success: false, error: 'Title and body required' });

  const result = db.prepare("INSERT INTO announcements(title,body,priority,posted_by) VALUES(?,?,?,?)")
                   .run(title, body, priority, admin_id);
  const ann = db.prepare("SELECT * FROM announcements WHERE id=?").get(result.lastInsertRowid);

  logActivity(admin_id,'Admin','admin','ANN_POSTED', title, clientIP(req));
  broadcast('announcement_added', ann);                // ← LIVE PUSH
  res.json({ success: true, announcement: ann });
});

// ================================================================
//  DELETE /api/announcements/:id  →  broadcasts 'announcement_deleted'
// ================================================================
app.delete('/api/announcements/:id', (req, res) => {
  const admin_id = req.body?.admin_id || req.query?.admin_id;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  db.prepare("DELETE FROM announcements WHERE id=?").run(req.params.id);
  broadcast('announcement_deleted', { id: parseInt(req.params.id) }); // ← LIVE PUSH
  res.json({ success: true });
});

// ================================================================
//  GET /api/activity-log  (admin only)
// ================================================================
app.get('/api/activity-log', (req, res) => {
  const { admin_id, limit = 100, filter = '', user_id: fUser = '' } = req.query;
  if (!verifyAdmin(admin_id)) return res.json({ success: false, error: 'Unauthorized' });

  let sql = 'SELECT * FROM activity_log WHERE 1=1';
  const p = [];
  if (filter) { sql += ' AND action=?'; p.push(filter); }
  if (fUser)  { sql += ' AND user_id=?'; p.push(fUser); }
  sql += ` ORDER BY logged_at DESC LIMIT ${Math.min(parseInt(limit)||100, 500)}`;

  const logs = db.prepare(sql).all(...p);
  const loginSummary = db.prepare(`
    SELECT u.id,u.name,u.role,u.dept,u.is_locked,
      COUNT(la.id) total_attempts,
      SUM(CASE WHEN la.status='success' THEN 1 ELSE 0 END) success_logins,
      SUM(CASE WHEN la.status='failed'  THEN 1 ELSE 0 END) failed_attempts,
      MAX(la.attempted_at) last_seen
    FROM users u
    LEFT JOIN login_attempts la ON la.user_id=u.id
    WHERE u.is_deleted=0 AND u.role='student'
    GROUP BY u.id ORDER BY total_attempts DESC`).all();

  res.json({ success: true, logs, login_summary: loginSummary, total: logs.length });
});

// ================================================================
//  POST /api/od-requests  — student submits OD
// ================================================================
app.post('/api/od-requests', (req, res) => {
  const { student_id, student_name, type, reason, dates, mentor_id } = req.body;
  if (!student_id || !reason) return res.json({ success: false, error: 'Missing fields' });

  const result = db.prepare(`INSERT INTO od_requests(student_id,student_name,type,reason,dates,mentor_id)
    VALUES(?,?,?,?,?,?)`).run(student_id, student_name, type||'OD', reason, dates||'', mentor_id||'');

  const od = db.prepare("SELECT * FROM od_requests WHERE id=?").get(result.lastInsertRowid);
  broadcast('od_request_added', od);                   // ← LIVE PUSH
  res.json({ success: true, request: od });
});

// ================================================================
//  PUT /api/od-requests/:id  — staff approves/rejects
// ================================================================
app.put('/api/od-requests/:id', (req, res) => {
  const { status, staff_id } = req.body;
  db.prepare("UPDATE od_requests SET status=?,updated_at=datetime('now') WHERE id=?").run(status, req.params.id);
  const od = db.prepare("SELECT * FROM od_requests WHERE id=?").get(req.params.id);
  broadcast('od_request_updated', od);                 // ← LIVE PUSH
  res.json({ success: true, request: od });
});

// ── SPA fallback ─────────────────────────────────────────────
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/student', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'student.html')));
app.get('/admin',   (_req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════════════════════╗');
  console.log(`║  MCET Hub Live Server — http://localhost:${PORT}        ║`);
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log(`║  SQLite  : mcet_hub.sqlite (auto-created)            ║`);
  console.log(`║  SSE     : http://localhost:${PORT}/api/events           ║`);
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log('║  Default logins:                                     ║');
  console.log('║   Admin   →  ADMIN001       / admin123               ║');
  console.log('║   Student →  727625BSC023   / jai123                 ║');
  console.log('║   Staff   →  STAFF001       / john123                ║');
  console.log('╚══════════════════════════════════════════════════════╝\n');
});
