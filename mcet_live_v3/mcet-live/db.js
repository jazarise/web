// ================================================================
//  MCET Hub — SQLite Database  (db.js)
//  better-sqlite3 · Auto-creates mcet_hub.sqlite on first run
// ================================================================
'use strict';
const Database = require('better-sqlite3');
const md5      = require('md5');
const path     = require('path');

const DB_PATH = path.join(__dirname, 'mcet_hub.sqlite');
const db      = new Database(DB_PATH);

// WAL mode — allows concurrent reads while writing
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.pragma('synchronous = NORMAL');

// ── Schema ───────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id               TEXT PRIMARY KEY,
    name             TEXT NOT NULL,
    role             TEXT NOT NULL CHECK(role IN ('student','staff','admin')),
    password_hash    TEXT NOT NULL,
    year             INTEGER DEFAULT 1,
    sem              INTEGER DEFAULT 2,
    dept             TEXT    DEFAULT 'B.E. Cyber Security',
    dept_short       TEXT    DEFAULT 'CYS',
    section          TEXT    DEFAULT 'A',
    batch            TEXT    DEFAULT '2025-29',
    dob              TEXT,
    college_email    TEXT,
    personal_email   TEXT,
    phone            TEXT,
    address          TEXT,
    blood            TEXT    DEFAULT 'O+',
    hostel           INTEGER DEFAULT 0,
    hostel_room      TEXT,
    parent_name      TEXT,
    parent_phone     TEXT,
    parent_relation  TEXT,
    parent_email     TEXT,
    cgpa             TEXT,
    sgpa             TEXT,
    active_backlogs  INTEGER DEFAULT 0,
    wallet           INTEGER DEFAULT 0,
    roll_no          TEXT,
    mentor           TEXT,
    linkedin_url     TEXT,
    github_url       TEXT,
    leetcode_url     TEXT,
    tryhackme_url    TEXT,
    designation      TEXT,
    subjects         TEXT,
    qualification    TEXT,
    experience       TEXT,
    is_locked        INTEGER DEFAULT 0,
    is_deleted       INTEGER DEFAULT 0,
    photo_verified   INTEGER DEFAULT 0,
    created_at       TEXT    DEFAULT (datetime('now')),
    updated_at       TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS marks (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id   TEXT NOT NULL,
    subject_name TEXT NOT NULL,
    subject_code TEXT,
    max_ia       INTEGER DEFAULT 50,
    ia1          INTEGER DEFAULT 0,
    ia2          INTEGER DEFAULT 0,
    model        INTEGER DEFAULT 0,
    grade        TEXT,
    semester     INTEGER DEFAULT 2,
    UNIQUE(student_id, subject_code, semester)
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id    TEXT NOT NULL,
    subject_name  TEXT NOT NULL,
    subject_code  TEXT,
    total_classes INTEGER DEFAULT 0,
    present       INTEGER DEFAULT 0,
    absent        INTEGER DEFAULT 0,
    od            INTEGER DEFAULT 0,
    pct           REAL    DEFAULT 0,
    semester      INTEGER DEFAULT 2,
    UNIQUE(student_id, subject_code, semester)
  );

  CREATE TABLE IF NOT EXISTS fees (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id  TEXT NOT NULL,
    description TEXT NOT NULL,
    amount      REAL NOT NULL,
    due_date    TEXT,
    paid_date   TEXT,
    mode        TEXT,
    receipt     TEXT,
    status      TEXT DEFAULT 'pending',
    fine        REAL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    title     TEXT NOT NULL,
    body      TEXT,
    priority  TEXT DEFAULT 'medium',
    posted_by TEXT,
    posted_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS otp_tokens (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    TEXT NOT NULL,
    otp        TEXT NOT NULL,
    purpose    TEXT NOT NULL,
    contact    TEXT,
    expires_at TEXT NOT NULL,
    used       INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS login_attempts (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      TEXT NOT NULL,
    ip_address   TEXT,
    status       TEXT NOT NULL,
    attempted_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activity_log (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    TEXT NOT NULL,
    user_name  TEXT,
    user_role  TEXT,
    action     TEXT NOT NULL,
    details    TEXT,
    ip_address TEXT,
    logged_at  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS od_requests (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id   TEXT NOT NULL,
    student_name TEXT,
    type         TEXT DEFAULT 'OD',
    reason       TEXT,
    dates        TEXT,
    status       TEXT DEFAULT 'Pending',
    mentor_id    TEXT,
    submitted_at TEXT DEFAULT (datetime('now')),
    updated_at   TEXT DEFAULT (datetime('now'))
  );
`);

// ── Seed helpers ─────────────────────────────────────────────
const insUser = db.prepare(`
  INSERT OR IGNORE INTO users
    (id,name,role,password_hash,year,sem,dept,dept_short,section,batch,
     dob,college_email,personal_email,phone,address,blood,hostel,hostel_room,
     parent_name,parent_phone,parent_relation,parent_email,cgpa,sgpa,
     active_backlogs,wallet,roll_no,mentor,designation,subjects,qualification,experience)
  VALUES
    (@id,@name,@role,@password_hash,@year,@sem,@dept,@dept_short,@section,@batch,
     @dob,@college_email,@personal_email,@phone,@address,@blood,@hostel,@hostel_room,
     @parent_name,@parent_phone,@parent_relation,@parent_email,@cgpa,@sgpa,
     @active_backlogs,@wallet,@roll_no,@mentor,@designation,@subjects,@qualification,@experience)
`);

const seedData = db.transaction(() => {
  const users = [
    { id:'ADMIN001', name:'System Administrator', role:'admin', password_hash:md5('admin123'),
      year:1,sem:1,dept:'Administration',dept_short:'ADMIN',section:'A',batch:'—',
      dob:null,college_email:'admin@mcet.in',personal_email:'admin@mcet.in',
      phone:'04259-236091',address:'MCET Campus, Pollachi',blood:'O+',hostel:0,hostel_room:null,
      parent_name:null,parent_phone:null,parent_relation:null,parent_email:null,
      cgpa:null,sgpa:null,active_backlogs:0,wallet:0,roll_no:'ADMIN001',mentor:null,
      designation:'System Administrator',subjects:null,qualification:null,experience:null },

    { id:'727625BSC023', name:'Jaishanth R', role:'student', password_hash:md5('jai123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2005-03-14',college_email:'727625bsc023@mcet.in',personal_email:'jaishanth.r2005@gmail.com',
      phone:'9159563637',address:'12, Anna Nagar, Namakkal - 637001',blood:'O+',hostel:1,hostel_room:'B-214',
      parent_name:'R. Kumar',parent_phone:'9876540001',parent_relation:'Father',parent_email:'rkumar@gmail.com',
      cgpa:'8.4',sgpa:'8.6',active_backlogs:0,wallet:450,roll_no:'727625BSC023',mentor:'STAFF001',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'727625BSC035', name:'Muthukannan S', role:'student', password_hash:md5('muthu123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2005-07-22',college_email:'727625bsc035@mcet.in',personal_email:'muthukannan.s@gmail.com',
      phone:'8220942075',address:'45, Gandhi Road, Salem - 636001',blood:'A+',hostel:0,hostel_room:null,
      parent_name:'S. Mani',parent_phone:'9876540002',parent_relation:'Father',parent_email:'smani@gmail.com',
      cgpa:'7.8',sgpa:'7.9',active_backlogs:0,wallet:210,roll_no:'727625BSC035',mentor:'STAFF001',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'727625BSC034', name:'Muthuraja K', role:'student', password_hash:md5('muthuraja123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2005-01-10',college_email:'727625bsc034@mcet.in',personal_email:'muthuraja.k@gmail.com',
      phone:'7904257832',address:'88, KK Nagar, Erode - 638011',blood:'B+',hostel:0,hostel_room:null,
      parent_name:'K. Rajan',parent_phone:'9876540003',parent_relation:'Father',parent_email:'krajan@gmail.com',
      cgpa:'6.9',sgpa:'7.1',active_backlogs:1,wallet:320,roll_no:'727625BSC034',mentor:'STAFF002',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'727625BSC037', name:'Naveen S', role:'student', password_hash:md5('nav123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2004-11-30',college_email:'727625bsc037@mcet.in',personal_email:'naveen.s2004@gmail.com',
      phone:'8072779531',address:'3, Periyar St, Rasipuram - 637408',blood:'AB+',hostel:1,hostel_room:'B-208',
      parent_name:'S. Arumugam',parent_phone:'9876540004',parent_relation:'Father',parent_email:'sarumugam@gmail.com',
      cgpa:'9.2',sgpa:'9.4',active_backlogs:0,wallet:175,roll_no:'727625BSC037',mentor:'STAFF001',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'727625BSC056', name:'Sripathi Selvan', role:'student', password_hash:md5('sri123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2005-05-17',college_email:'727625bsc056@mcet.in',personal_email:'sripathi.selvan@gmail.com',
      phone:'9486536998',address:'21, Nehru Nagar, Karur - 639001',blood:'O-',hostel:0,hostel_room:null,
      parent_name:'Selvan P',parent_phone:'9876540005',parent_relation:'Father',parent_email:'selvanp@gmail.com',
      cgpa:'7.1',sgpa:'7.3',active_backlogs:0,wallet:560,roll_no:'727625BSC056',mentor:'STAFF002',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'727625BSC012', name:'Aishwarya T', role:'student', password_hash:md5('aish123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'2025-29',
      dob:'2005-08-03',college_email:'727625bsc012@mcet.in',personal_email:'aishwarya.t@gmail.com',
      phone:'9842311122',address:'5, VGP Nagar, Coimbatore - 641001',blood:'B-',hostel:0,hostel_room:null,
      parent_name:'T. Shankar',parent_phone:'9876540006',parent_relation:'Father',parent_email:'tshankar@gmail.com',
      cgpa:'8.1',sgpa:'8.3',active_backlogs:0,wallet:300,roll_no:'727625BSC012',mentor:'STAFF003',
      designation:'Student',subjects:null,qualification:null,experience:null },

    { id:'STAFF001', name:'Dr. J. Johnson William', role:'staff', password_hash:md5('john123'),
      year:1,sem:2,dept:'B.E. Cyber Security',dept_short:'CYS',section:'A',batch:'—',
      dob:null,college_email:'johnsonwilliam@mcet.in',personal_email:'johnson.w@gmail.com',
      phone:'9876500001',address:'Faculty Quarters, MCET',blood:'O+',hostel:0,hostel_room:null,
      parent_name:null,parent_phone:null,parent_relation:null,parent_email:null,
      cgpa:null,sgpa:null,active_backlogs:0,wallet:0,roll_no:'STAFF001',mentor:null,
      designation:'Associate Professor & Class Coordinator',subjects:'Data Structures',
      qualification:'Ph.D (Computer Science)',experience:'12 years' },

    { id:'STAFF002', name:'Ms. V. Shanmugaveni', role:'staff', password_hash:md5('shan123'),
      year:1,sem:2,dept:'Electronics',dept_short:'ECE',section:'A',batch:'—',
      dob:null,college_email:'shanmugaveni@mcet.in',personal_email:'shanmugaveni.v@gmail.com',
      phone:'9876500002',address:'Faculty Quarters, MCET',blood:'B+',hostel:0,hostel_room:null,
      parent_name:null,parent_phone:null,parent_relation:null,parent_email:null,
      cgpa:null,sgpa:null,active_backlogs:0,wallet:0,roll_no:'STAFF002',mentor:null,
      designation:'Assistant Professor',subjects:'Digital System Design',
      qualification:'M.E (VLSI Design)',experience:'8 years' },

    { id:'STAFF003', name:'Dr. R. Ramesh', role:'staff', password_hash:md5('ram123'),
      year:1,sem:2,dept:'Mathematics',dept_short:'MATH',section:'A',batch:'—',
      dob:null,college_email:'ramesh@mcet.in',personal_email:'ramesh.r@gmail.com',
      phone:'9876500003',address:'Faculty Quarters, MCET',blood:'O+',hostel:0,hostel_room:null,
      parent_name:null,parent_phone:null,parent_relation:null,parent_email:null,
      cgpa:null,sgpa:null,active_backlogs:0,wallet:0,roll_no:'STAFF003',mentor:null,
      designation:'Assistant Professor',subjects:'Calculus & Transforms',
      qualification:'Ph.D (Mathematics)',experience:'6 years' },
  ];
  users.forEach(u => insUser.run(u));

  // Marks
  const im = db.prepare(`INSERT OR IGNORE INTO marks
    (student_id,subject_name,subject_code,max_ia,ia1,ia2,model,grade,semester)
    VALUES(?,?,?,?,?,?,?,?,?)`);
  [
    ['727625BSC023','Data Structures','23ITT201',50,38,41,44,'A',2],
    ['727625BSC023','Digital System Design','23EEI201',50,34,37,39,'A',2],
    ['727625BSC023','Calculus & Transforms','23MAI203',50,40,43,45,'A+',2],
    ['727625BSC023','Communication Skills','23ENI201',50,42,44,46,'A+',2],
    ['727625BSC023','Professional Skills','23ESL201',50,36,39,41,'A',2],
    ['727625BSC035','Data Structures','23ITT201',50,32,34,36,'B+',2],
    ['727625BSC035','Digital System Design','23EEI201',50,28,31,33,'B',2],
    ['727625BSC035','Calculus & Transforms','23MAI203',50,35,37,39,'A',2],
    ['727625BSC037','Data Structures','23ITT201',50,47,49,50,'O',2],
    ['727625BSC037','Digital System Design','23EEI201',50,44,46,47,'A+',2],
    ['727625BSC037','Calculus & Transforms','23MAI203',50,45,47,48,'A+',2],
    ['727625BSC034','Data Structures','23ITT201',50,24,26,28,'C',2],
    ['727625BSC034','Digital System Design','23EEI201',50,22,24,26,'C',2],
    ['727625BSC056','Data Structures','23ITT201',50,30,33,35,'B+',2],
    ['727625BSC012','Data Structures','23ITT201',50,38,40,42,'A',2],
    ['727625BSC012','Communication Skills','23ENI201',50,41,43,45,'A+',2],
  ].forEach(r => im.run(...r));

  // Attendance
  const ia = db.prepare(`INSERT OR IGNORE INTO attendance
    (student_id,subject_name,subject_code,total_classes,present,absent,od,pct,semester)
    VALUES(?,?,?,?,?,?,?,?,?)`);
  [
    ['727625BSC023','Data Structures','23ITT201',42,38,4,0,90.5,2],
    ['727625BSC023','Digital System Design','23EEI201',40,35,4,1,90.0,2],
    ['727625BSC023','Calculus & Transforms','23MAI203',40,36,4,0,90.0,2],
    ['727625BSC023','Communication Skills','23ENI201',20,17,3,0,85.0,2],
    ['727625BSC023','Professional Skills','23ESL201',20,16,3,1,85.0,2],
    ['727625BSC037','Data Structures','23ITT201',42,41,1,0,97.6,2],
    ['727625BSC037','Communication Skills','23ENI201',20,19,1,0,95.0,2],
    ['727625BSC034','Data Structures','23ITT201',42,27,15,0,64.3,2],
    ['727625BSC035','Data Structures','23ITT201',42,35,7,0,83.3,2],
    ['727625BSC056','Data Structures','23ITT201',42,33,9,0,78.6,2],
    ['727625BSC012','Data Structures','23ITT201',42,39,3,0,92.9,2],
  ].forEach(r => ia.run(...r));

  // Announcements
  db.prepare(`INSERT OR IGNORE INTO announcements(id,title,body,priority,posted_by) VALUES
    (1,'CCET-1 Schedule Released','CCET-1 internal assessment: March 23–27, 2026. All students must appear.','high','ADMIN001'),
    (2,'Placement Week 2026','Placement Week: April 5–10. Register through the placement portal.','high','ADMIN001'),
    (3,'MCET TechnoFest 2026','TechnoFest 2026 registrations open. Hackathons, paper presentations and more.','medium','ADMIN001')`).run();
});

// Seed only if DB is empty
if (db.prepare('SELECT COUNT(*) as c FROM users').get().c === 0) {
  seedData();
  console.log('✅  Database seeded with initial data');
} else {
  console.log('✅  Database already initialised');
}

module.exports = db;
