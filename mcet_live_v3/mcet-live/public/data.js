// ============================================================
//  Dr. Mahalingam College of Engineering and Technology
//  MCET Hub Data Store v5.0
//  Pollachi - 642 003 | Even Semester 2025-2026
// ============================================================

const COLLEGE={name:'Dr. Mahalingam College of Engineering and Technology',shortName:'MCET',location:'Pollachi, Tamil Nadu - 642 003',phone:'04259-236091',email:'principal@mcet.in',website:'www.mcet.in',accreditation:'NAAC A+',affiliation:'Anna University',autonomous:true,established:1999};

const ACADEMIC_SCHEDULE={
  semCommence:'28.01.2026',ccet1Start:'23.03.2026',ccet1End:'27.03.2026',
  ccet2Start:'25.05.2026',ccet2End:'30.05.2026',lastWorkingDay:'30.05.2026',
  workingDays:92,retestStart:'01.06.2026',retestEnd:'03.06.2026',
  esePractStart:'04.06.2026',esePractEnd:'06.06.2026',
  eseTheoryStart:'15.06.2026',eseTheoryEnd:'23.06.2026',
  reopening:'15.07.2026',currentSem:'II (Even)',year:'1st Year',
  events:[
    {date:'2026-01-28',name:'Semester II Commences',type:'academic'},
    {date:'2026-03-23',name:'CCET-1 Begins',type:'exam'},
    {date:'2026-03-27',name:'CCET-1 Ends',type:'exam'},
    {date:'2026-04-20',name:'IA-2 Begins',type:'exam'},
    {date:'2026-05-25',name:'CCET-2 Begins',type:'exam'},
    {date:'2026-05-30',name:'CCET-2 Ends / Last Working Day',type:'exam'},
    {date:'2026-06-01',name:'Retest Period',type:'exam'},
    {date:'2026-06-04',name:'ESE Practical Exams',type:'exam'},
    {date:'2026-06-15',name:'ESE Theory Begins',type:'exam'},
    {date:'2026-06-23',name:'ESE Theory Ends',type:'exam'},
    {date:'2026-07-15',name:'Semester III Reopening',type:'academic'},
    {date:'2026-02-20',name:'MCET TechnoFest 2026',type:'event'},
    {date:'2026-04-05',name:'Placement Week',type:'placement'},
    {date:'2026-01-26',name:'Republic Day (Holiday)',type:'holiday'},
    {date:'2026-03-07',name:'Maha Shivaratri (Holiday)',type:'holiday'},
    {date:'2026-04-14',name:'Tamil New Year (Holiday)',type:'holiday'},
    {date:'2026-05-01',name:'Labour Day (Holiday)',type:'holiday'},
  ]
};

const MCET_DATA={
  users:[
    {id:'727625BSC023',name:'Jaishanth R',role:'student',password:'jai123',year:1,sem:2,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2005-03-14',collegeEmail:'727625bsc023@mcet.in',email:'727625bsc023@mcet.in',personalEmail:'jaishanth.r2005@gmail.com',phone:'9159563637',address:'12, Anna Nagar, Namakkal - 637001',blood:'O+',wallet:450,rollNo:'727625BSC023',hostel:true,hostelRoom:'B-214',parentName:'R. Kumar',parentPhone:'9876540001',parentRelation:'Father',parentEmail:'rkumar@gmail.com',cgpa:'8.4',sgpa:'8.6',activeBacklogs:0,mentor:'STAFF001',photoVerified:false},
    {id:'727625BSC035',name:'Muthukannan S',role:'student',password:'muthu123',year:1,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2005-07-22',email:'727625bsc035@mcet.in',personalEmail:'muthukannan.s@gmail.com',phone:'8220942075',address:'45, Gandhi Road, Salem - 636001',blood:'A+',wallet:210,rollNo:'727625BSC035',hostel:false,parentName:'S. Mani',parentPhone:'9876540002',parentRelation:'Father',parentEmail:'smani@gmail.com',cgpa:'7.8',sgpa:'7.9',activeBacklogs:0,mentor:'STAFF001',photoVerified:false},
    {id:'727625BSC034',name:'Muthuraja K',role:'student',password:'muthuraja123',year:1,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2005-01-10',email:'727625bsc034@mcet.in',personalEmail:'muthuraja.k@gmail.com',phone:'7904257832',address:'88, KK Nagar, Erode - 638011',blood:'B+',wallet:320,rollNo:'727625BSC034',hostel:false,parentName:'K. Rajan',parentPhone:'9876540003',parentRelation:'Father',parentEmail:'krajan@gmail.com',cgpa:'6.9',sgpa:'7.1',activeBacklogs:1,mentor:'STAFF002',photoVerified:false},
    {id:'727625BSC037',name:'Naveen S',role:'student',password:'nav123',year:1,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2004-11-30',email:'727625bsc037@mcet.in',personalEmail:'naveen.s2004@gmail.com',phone:'8072779531',address:'3, Periyar St, Rasipuram - 637408',blood:'AB+',wallet:175,rollNo:'727625BSC037',hostel:true,hostelRoom:'B-208',parentName:'S. Arumugam',parentPhone:'9876540004',parentRelation:'Father',parentEmail:'sarumugam@gmail.com',cgpa:'9.2',sgpa:'9.4',activeBacklogs:0,mentor:'STAFF001',photoVerified:false},
    {id:'727625BSC056',name:'Sripathi Selvan',role:'student',password:'sri123',year:1,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2005-05-17',email:'727625bsc056@mcet.in',personalEmail:'sripathi.selvan@gmail.com',phone:'9486536998',address:'21, Nehru Nagar, Karur - 639001',blood:'O-',wallet:560,rollNo:'727625BSC056',hostel:false,parentName:'Selvan P',parentPhone:'9876540005',parentRelation:'Father',parentEmail:'selvanp@gmail.com',cgpa:'7.1',sgpa:'7.3',activeBacklogs:0,mentor:'STAFF002',photoVerified:false},
    {id:'727625BSC012',name:'Aishwarya T',role:'student',password:'aish123',year:1,dept:'B.E. Cyber Security',deptShort:'CYS',section:'A',batch:'2025-29',dob:'2005-08-03',email:'727625bsc012@mcet.in',personalEmail:'aishwarya.t@gmail.com',phone:'9842311122',address:'5, VGP Nagar, Coimbatore - 641001',blood:'B-',wallet:300,rollNo:'727625BSC012',hostel:false,parentName:'T. Shankar',parentPhone:'9876540006',parentRelation:'Father',cgpa:'8.1',sgpa:'8.3',activeBacklogs:0,mentor:'STAFF003',photoVerified:false},
    {id:'STAFF001',name:'Dr. J. Johnson William',role:'staff',password:'john123',dept:'CYS',designation:'Associate Professor & Class Coordinator',subject:'Data Structures',email:'johnsonwilliam@mcet.in',phone:'9876500001',experience:'12 years',cabin:'A-301',qualification:'Ph.D (Computer Science)',joinDate:'2012-06-15',specialization:'Algorithms & Data Structures',isClassCoordinator:true,isMentor:true,mentorStudents:['727625BSC023','727625BSC035','727625BSC037']},
    {id:'STAFF002',name:'Ms. V. Shanmugaveni',role:'staff',password:'shan123',dept:'CYS',designation:'Assistant Professor',subject:'Digital System Design',email:'shanmugaveni@mcet.in',phone:'9876500002',experience:'8 years',cabin:'C-332',qualification:'M.E (VLSI Design)',joinDate:'2016-07-01',specialization:'Digital Electronics & VLSI',isClassCoordinator:false,isMentor:true,mentorStudents:['727625BSC034','727625BSC056']},
    {id:'STAFF003',name:'Dr. R. Ramesh',role:'staff',password:'ram123',dept:'CYS',designation:'Assistant Professor',subject:'Calculus & Transforms',email:'ramesh@mcet.in',phone:'9876500003',experience:'6 years',cabin:'A-324',qualification:'Ph.D (Mathematics)',joinDate:'2018-08-10',specialization:'Applied Mathematics',isClassCoordinator:false,isMentor:true,mentorStudents:['727625BSC012']},
    {id:'STAFF004',name:'Mrs. K. Priya',role:'staff',password:'priya123',dept:'CYS',designation:'Assistant Professor',subject:'Professional Skills',email:'priya.k@mcet.in',phone:'9876500004',experience:'5 years',cabin:'B-210',qualification:'M.Sc (Psychology)',joinDate:'2019-06-20',specialization:'Communication & Soft Skills',isClassCoordinator:false,isMentor:false,mentorStudents:[]},
    {id:'STAFF005',name:'Mr. A. Karthick',role:'staff',password:'karthick123',dept:'CYS',designation:'Assistant Professor',subject:'Communication Skills',email:'karthick@mcet.in',phone:'9876500005',experience:'4 years',cabin:'B-220',qualification:'M.A (English)',joinDate:'2020-08-01',specialization:'Technical Communication',isClassCoordinator:false,isMentor:false,mentorStudents:[]},
    {id:'STAFF006',name:'Dr. R. Saravanakumar',role:'staff',password:'hod123',dept:'CYS',designation:'Head of Department (HOD)',subject:'All Subjects',email:'hod_cys@mcet.in',phone:'9876500006',experience:'20 years',cabin:'HOD Cabin',qualification:'Ph.D (Computer Science)',joinDate:'2004-05-12',specialization:'Network Security',isClassCoordinator:false,isMentor:false,mentorStudents:[]},
  ],

  subjects:[
    {code:'23ITT201',name:'Data Structures',credits:4,staffId:'STAFF001',type:'theory',maxIA:50,maxESE:100},
    {code:'23EEI201',name:'Digital System Design',credits:4,staffId:'STAFF002',type:'theory',maxIA:50,maxESE:100},
    {code:'23MAI203',name:'Calculus and Transforms',credits:4,staffId:'STAFF003',type:'theory',maxIA:50,maxESE:100},
    {code:'23ENI201',name:'Communication Skills II',credits:2,staffId:'STAFF005',type:'theory',maxIA:50,maxESE:100},
    {code:'23ESL201',name:'Professional Skills-I',credits:2,staffId:'STAFF004',type:'theory',maxIA:50,maxESE:100},
    {code:'23ITL201',name:'DS Lab',credits:2,staffId:'STAFF001',type:'lab',maxIA:50,maxESE:100},
    {code:'23EEL201',name:'DSD Lab',credits:2,staffId:'STAFF002',type:'lab',maxIA:50,maxESE:100},
  ],

  timetable:{
    student:{
      MON:[{p:1,t:'08:50-09:40',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:2,t:'09:40-10:30',sub:'Digital System Design',code:'23EEI201',staff:'Ms. V. Shanmugaveni',room:'C-101',type:'theory'},{p:3,t:'10:30-11:20',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:4,t:'11:20-12:10',sub:'Communication Skills',code:'23ENI201',staff:'Mr. A. Karthick',room:'A-201',type:'theory'},{p:5,t:'01:10-02:00',sub:'DS Lab',code:'23ITL201',staff:'Dr. J. Johnson William',room:'CS Lab-1',type:'lab'},{p:6,t:'02:00-02:50',sub:'DS Lab',code:'23ITL201',staff:'Dr. J. Johnson William',room:'CS Lab-1',type:'lab'},{p:7,t:'02:50-03:40',sub:'Professional Skills',code:'23ESL201',staff:'Mrs. K. Priya',room:'A-201',type:'theory'}],
      TUE:[{p:1,t:'08:50-09:40',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:2,t:'09:40-10:30',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:3,t:'10:30-11:20',sub:'Digital System Design',code:'23EEI201',staff:'Ms. V. Shanmugaveni',room:'C-101',type:'theory'},{p:4,t:'11:20-12:10',sub:'DSD Lab',code:'23EEL201',staff:'Ms. V. Shanmugaveni',room:'ECE Lab-2',type:'lab'},{p:5,t:'01:10-02:00',sub:'DSD Lab',code:'23EEL201',staff:'Ms. V. Shanmugaveni',room:'ECE Lab-2',type:'lab'},{p:6,t:'02:00-02:50',sub:'Communication Skills',code:'23ENI201',staff:'Mr. A. Karthick',room:'A-201',type:'theory'},{p:7,t:'02:50-03:40',sub:'Professional Skills',code:'23ESL201',staff:'Mrs. K. Priya',room:'A-201',type:'theory'}],
      WED:[{p:1,t:'08:50-09:40',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:2,t:'09:40-10:30',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:3,t:'10:30-11:20',sub:'Communication Skills',code:'23ENI201',staff:'Mr. A. Karthick',room:'A-201',type:'theory'},{p:4,t:'11:20-12:10',sub:'Digital System Design',code:'23EEI201',staff:'Ms. V. Shanmugaveni',room:'C-101',type:'theory'},{p:5,t:'01:10-02:00',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:6,t:'02:00-02:50',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:7,t:'02:50-03:40',sub:'Library Hour',code:'—',staff:'—',room:'Central Library',type:'free'}],
      THU:[{p:1,t:'08:50-09:40',sub:'Digital System Design',code:'23EEI201',staff:'Ms. V. Shanmugaveni',room:'C-101',type:'theory'},{p:2,t:'09:40-10:30',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:3,t:'10:30-11:20',sub:'Professional Skills',code:'23ESL201',staff:'Mrs. K. Priya',room:'A-201',type:'theory'},{p:4,t:'11:20-12:10',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:5,t:'01:10-02:00',sub:'Communication Skills',code:'23ENI201',staff:'Mr. A. Karthick',room:'A-201',type:'theory'},{p:6,t:'02:00-02:50',sub:'Mentor Hour',code:'—',staff:'Dr. J. Johnson William',room:'A-301',type:'free'},{p:7,t:'02:50-03:40',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'}],
      FRI:[{p:1,t:'08:50-09:40',sub:'Calculus & Transforms',code:'23MAI203',staff:'Dr. R. Ramesh',room:'A-201',type:'theory'},{p:2,t:'09:40-10:30',sub:'Communication Skills',code:'23ENI201',staff:'Mr. A. Karthick',room:'A-201',type:'theory'},{p:3,t:'10:30-11:20',sub:'Digital System Design',code:'23EEI201',staff:'Ms. V. Shanmugaveni',room:'C-101',type:'theory'},{p:4,t:'11:20-12:10',sub:'Data Structures',code:'23ITT201',staff:'Dr. J. Johnson William',room:'A-201',type:'theory'},{p:5,t:'01:10-02:00',sub:'Professional Skills',code:'23ESL201',staff:'Mrs. K. Priya',room:'A-201',type:'theory'},{p:6,t:'02:00-02:50',sub:'CS Lab',code:'23CSL201',staff:'Dr. J. Johnson William',room:'CS Lab-2',type:'lab'},{p:7,t:'02:50-03:40',sub:'CS Lab',code:'23CSL201',staff:'Dr. J. Johnson William',room:'CS Lab-2',type:'lab'}],
    }
  },

  marks:{
    '727625BSC023':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:38,ia2:41,model:44,grade:'A'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:34,ia2:37,model:39,grade:'A'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:40,ia2:43,model:45,grade:'A+'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:42,ia2:44,model:46,grade:'A+'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:36,ia2:39,model:41,grade:'A'}]},
    '727625BSC037':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:47,ia2:49,model:50,grade:'O'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:44,ia2:46,model:47,grade:'A+'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:45,ia2:47,model:48,grade:'A+'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:46,ia2:48,model:49,grade:'O'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:43,ia2:45,model:47,grade:'A+'}]},
    '727625BSC034':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:24,ia2:26,model:28,grade:'C'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:22,ia2:24,model:26,grade:'C'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:28,ia2:30,model:32,grade:'B'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:31,ia2:33,model:35,grade:'B+'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:26,ia2:28,model:30,grade:'B'}]},
    '727625BSC035':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:32,ia2:34,model:36,grade:'B+'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:28,ia2:31,model:33,grade:'B'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:35,ia2:37,model:39,grade:'A'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:38,ia2:40,model:42,grade:'A'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:33,ia2:35,model:37,grade:'B+'}]},
    '727625BSC056':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:30,ia2:33,model:35,grade:'B+'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:29,ia2:31,model:33,grade:'B+'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:32,ia2:34,model:36,grade:'B+'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:35,ia2:37,model:38,grade:'A'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:31,ia2:33,model:34,grade:'B+'}]},
    '727625BSC012':{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:38,ia2:40,model:42,grade:'A'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:36,ia2:38,model:40,grade:'A'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:39,ia2:41,model:43,grade:'A'},{name:'Communication Skills',code:'23ENI201',maxIA:50,ia1:41,ia2:43,model:45,grade:'A+'},{name:'Professional Skills',code:'23ESL201',maxIA:50,ia1:37,ia2:39,model:41,grade:'A'}]},
    default:{subjects:[{name:'Data Structures',code:'23ITT201',maxIA:50,ia1:30,ia2:32,model:34,grade:'B+'},{name:'Digital System Design',code:'23EEI201',maxIA:50,ia1:28,ia2:30,model:32,grade:'B'},{name:'Calculus & Transforms',code:'23MAI203',maxIA:50,ia1:31,ia2:33,model:35,grade:'B+'}]}
  },

  attendance:{
    '727625BSC023':{overall:87.5,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:38,absent:4,od:0,pct:90.5},{name:'Digital System Design',code:'23EEI201',total:40,present:35,absent:4,od:1,pct:90.0},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:36,absent:4,od:0,pct:90.0},{name:'Communication Skills',code:'23ENI201',total:20,present:17,absent:3,od:0,pct:85.0},{name:'Professional Skills',code:'23ESL201',total:20,present:16,absent:3,od:1,pct:85.0},{name:'DS Lab',code:'23ITL201',total:16,present:14,absent:2,od:0,pct:87.5},{name:'DSD Lab',code:'23EEL201',total:16,present:13,absent:2,od:1,pct:87.5}],calendar:{'2026-02':[{day:2,s:'P'},{day:3,s:'P'},{day:4,s:'P'},{day:5,s:'A'},{day:6,s:'P'},{day:9,s:'P'},{day:10,s:'P'},{day:11,s:'P'},{day:12,s:'A'},{day:13,s:'P'},{day:16,s:'P'},{day:17,s:'P'},{day:18,s:'P'},{day:19,s:'P'},{day:20,s:'OD'},{day:23,s:'P'},{day:24,s:'P'},{day:25,s:'P'},{day:26,s:'P'},{day:27,s:'P'}],'2026-03':[{day:2,s:'P'},{day:3,s:'P'},{day:4,s:'P'},{day:5,s:'A'},{day:6,s:'P'},{day:9,s:'P'},{day:10,s:'P'},{day:11,s:'P'},{day:12,s:'P'},{day:13,s:'P'}]}},
    '727625BSC037':{overall:96.2,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:41,absent:1,od:0,pct:97.6},{name:'Digital System Design',code:'23EEI201',total:40,present:39,absent:1,od:0,pct:97.5},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:39,absent:1,od:0,pct:97.5},{name:'Communication Skills',code:'23ENI201',total:20,present:19,absent:1,od:0,pct:95.0},{name:'Professional Skills',code:'23ESL201',total:20,present:19,absent:1,od:0,pct:95.0}],calendar:{}},
    '727625BSC034':{overall:67.3,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:27,absent:15,od:0,pct:64.3},{name:'Digital System Design',code:'23EEI201',total:40,present:26,absent:14,od:0,pct:65.0},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:28,absent:12,od:0,pct:70.0},{name:'Communication Skills',code:'23ENI201',total:20,present:14,absent:6,od:0,pct:70.0},{name:'Professional Skills',code:'23ESL201',total:20,present:13,absent:7,od:0,pct:65.0}],calendar:{}},
    '727625BSC035':{overall:82.1,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:35,absent:7,od:0,pct:83.3},{name:'Digital System Design',code:'23EEI201',total:40,present:33,absent:7,od:0,pct:82.5},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:33,absent:7,od:0,pct:82.5}],calendar:{}},
    '727625BSC056':{overall:79.8,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:33,absent:9,od:0,pct:78.6},{name:'Digital System Design',code:'23EEI201',total:40,present:32,absent:8,od:0,pct:80.0},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:32,absent:8,od:0,pct:80.0}],calendar:{}},
    '727625BSC012':{overall:91.4,subjects:[{name:'Data Structures',code:'23ITT201',total:42,present:39,absent:3,od:0,pct:92.9},{name:'Digital System Design',code:'23EEI201',total:40,present:36,absent:4,od:0,pct:90.0},{name:'Calculus & Transforms',code:'23MAI203',total:40,present:37,absent:3,od:0,pct:92.5}],calendar:{}},
  },

  fees:{
    structure:{tuitionPerSem:45000,hostelPerYear:52000,examFeePerSem:1200,labFeePerSem:3000,libraryFeePerYear:800,sportsFeePerYear:600,activityFee:500,devFund:2000,breakup:[{head:'Tuition Fee',amount:45000,freq:'per semester'},{head:'Exam Fee',amount:1200,freq:'per semester'},{head:'Lab Fee',amount:3000,freq:'per semester'},{head:'Hostel Fee',amount:52000,freq:'per year'},{head:'Library Fee',amount:800,freq:'per year'},{head:'Sports Fee',amount:600,freq:'per year'},{head:'Student Activity Fee',amount:500,freq:'per year'},{head:'Development Fund',amount:2000,freq:'per year'}]},
    '727625BSC023':{tuitionPerSem:45000,hostelPerYear:52000,paid:[{desc:'Tuition Fee – Semester I',amount:45000,date:'23 Jul 2025',mode:'Online Transfer',receipt:'MCET/2025/023/TF'},{desc:'Hostel Fee – 2025-26',amount:52000,date:'23 Jul 2025',mode:'DD',receipt:'MCET/2025/023/HF'},{desc:'Exam Fee – Semester I',amount:1200,date:'01 Oct 2025',mode:'Online',receipt:'MCET/2025/023/EF1'},{desc:'Tuition Fee – Semester II',amount:45000,date:'20 Jan 2026',mode:'Online Transfer',receipt:'MCET/2026/023/TF2'}],pending:[{desc:'Exam Fee – Semester II',amount:1200,due:'15 Apr 2026',fine:10},{desc:'Lab Fee – Semester II',amount:3000,due:'15 Apr 2026',fine:20}]},
    '727625BSC037':{tuitionPerSem:45000,hostelPerYear:52000,paid:[{desc:'Tuition Fee – Semester I',amount:45000,date:'23 Jul 2025',mode:'Online',receipt:'MCET/2025/037/TF'},{desc:'Hostel Fee – 2025-26',amount:52000,date:'23 Jul 2025',mode:'NEFT',receipt:'MCET/2025/037/HF'},{desc:'Exam Fee – Semester I',amount:1200,date:'28 Sep 2025',mode:'Online',receipt:'MCET/2025/037/EF1'},{desc:'Tuition Fee – Semester II',amount:45000,date:'18 Jan 2026',mode:'Online',receipt:'MCET/2026/037/TF2'},{desc:'Exam Fee – Semester II',amount:1200,date:'10 Mar 2026',mode:'Online',receipt:'MCET/2026/037/EF2'},{desc:'Lab Fee – Semester II',amount:3000,date:'10 Mar 2026',mode:'Online',receipt:'MCET/2026/037/LF2'}],pending:[]},
    default:{tuitionPerSem:45000,hostelPerYear:0,paid:[{desc:'Tuition Fee – Semester I',amount:45000,date:'24 Jul 2025',mode:'Online Transfer',receipt:'MCET/2025/DEF/TF'}],pending:[{desc:'Tuition Fee – Semester II',amount:45000,due:'31 Jan 2026',fine:50},{desc:'Exam Fee – Semester II',amount:1200,due:'15 Apr 2026',fine:10},{desc:'Lab Fee – Semester II',amount:3000,due:'15 Apr 2026',fine:20}]}
  },

  library:{
    digital:[
      {id:'DL001',title:'Introduction to Data Structures and Algorithms',author:'Mark Allen Weiss',type:'PDF',subject:'Data Structures',code:'23ITT201',year:2024,size:'8.2 MB',tags:['DSA','algorithms'],category:'Textbook',icon:'📗'},
      {id:'DL002',title:'Digital Fundamentals',author:'Thomas L. Floyd',type:'PDF',subject:'Digital System Design',code:'23EEI201',year:2023,size:'12.4 MB',tags:['digital','logic'],category:'Textbook',icon:'📘'},
      {id:'DL003',title:'Advanced Engineering Mathematics',author:'Erwin Kreyszig',type:'PDF',subject:'Calculus & Transforms',code:'23MAI203',year:2024,size:'18.7 MB',tags:['maths','transforms'],category:'Textbook',icon:'📙'},
      {id:'DL004',title:'DS Previous Year Question Papers 2019-2025',author:'MCET Internal',type:'QP',subject:'Data Structures',code:'23ITT201',year:2025,size:'2.1 MB',tags:['QP','exam'],category:'Question Papers',icon:'📋'},
      {id:'DL005',title:'Digital System Design PYQ Bank',author:'MCET Internal',type:'QP',subject:'Digital System Design',code:'23EEI201',year:2025,size:'1.8 MB',tags:['QP','digital'],category:'Question Papers',icon:'📋'},
      {id:'DL006',title:'Mathematics PYQ 2018-2025',author:'MCET Internal',type:'QP',subject:'Calculus & Transforms',code:'23MAI203',year:2025,size:'2.3 MB',tags:['QP','maths'],category:'Question Papers',icon:'📋'},
      {id:'DL007',title:'Cyber Security Fundamentals - IEEE Research Papers',author:'IEEE/ACM',type:'Research',subject:'CYS',code:'—',year:2025,size:'5.6 MB',tags:['security','research','IEEE'],category:'Research Papers',icon:'🔬'},
      {id:'DL008',title:'Data Structures Unit Notes (All 5 Units)',author:'Dr. J. Johnson William',type:'Notes',subject:'Data Structures',code:'23ITT201',year:2026,size:'3.2 MB',tags:['notes','DS'],category:'Notes',icon:'📝'},
      {id:'DL009',title:'Digital Circuits Short Notes',author:'Ms. V. Shanmugaveni',type:'Notes',subject:'Digital System Design',code:'23EEI201',year:2026,size:'2.1 MB',tags:['notes','digital'],category:'Notes',icon:'📝'},
      {id:'DL010',title:'Laplace & Fourier Transforms - Solved Problems',author:'Dr. R. Ramesh',type:'Notes',subject:'Calculus & Transforms',code:'23MAI203',year:2026,size:'1.5 MB',tags:['laplace','fourier'],category:'Notes',icon:'📝'},
      {id:'DL011',title:'GATE CS 2025 - Data Structures',author:'Made Easy',type:'PDF',subject:'Data Structures',code:'23ITT201',year:2025,size:'6.8 MB',tags:['GATE','DS'],category:'Competitive Exam',icon:'🎯'},
      {id:'DL012',title:'Introduction to Cryptography',author:'J. Hoffstein',type:'PDF',subject:'CYS',code:'—',year:2024,size:'7.1 MB',tags:['crypto','security'],category:'Textbook',icon:'🔐'},
    ],
    physical:[
      {id:'PH001',title:'Introduction to Algorithms',author:'Cormen, Leiserson, Rivest, Stein',isbn:'978-0262046305',edition:'4th',publisher:'MIT Press',subject:'Data Structures',shelfNo:'CS-A-01',section:'Computer Science',copies:5,available:3,status:'Available'},
      {id:'PH002',title:'Digital Design',author:'M. Morris Mano',isbn:'978-0132774208',edition:'5th',publisher:'Pearson',subject:'Digital System Design',shelfNo:'EC-B-03',section:'Electronics',copies:4,available:1,status:'Few Available'},
      {id:'PH003',title:'Engineering Mathematics Vol 1',author:'B.S. Grewal',isbn:'978-8174091956',edition:'44th',publisher:'Khanna Publishers',subject:'Mathematics',shelfNo:'MA-C-02',section:'Mathematics',copies:8,available:6,status:'Available'},
      {id:'PH004',title:'Computer Networks',author:'Andrew S. Tanenbaum',isbn:'978-0132126953',edition:'5th',publisher:'Pearson',subject:'Networks',shelfNo:'CS-A-04',section:'Computer Science',copies:3,available:0,status:'Not Available'},
      {id:'PH005',title:'Cryptography and Network Security',author:'William Stallings',isbn:'978-0134444284',edition:'7th',publisher:'Pearson',subject:'Cyber Security',shelfNo:'CS-C-01',section:'Cyber Security',copies:6,available:4,status:'Available'},
      {id:'PH006',title:'Operating System Concepts',author:'Silberschatz, Galvin',isbn:'978-1119800361',edition:'10th',publisher:'Wiley',subject:'OS',shelfNo:'CS-A-06',section:'Computer Science',copies:5,available:2,status:'Available'},
      {id:'PH007',title:'Database System Concepts',author:'Silberschatz, Korth',isbn:'978-0078022159',edition:'7th',publisher:'McGraw Hill',subject:'DBMS',shelfNo:'CS-B-02',section:'Computer Science',copies:4,available:3,status:'Available'},
      {id:'PH008',title:'Python Programming',author:'Mark Lutz',isbn:'978-1449355739',edition:'5th',publisher:"O'Reilly",subject:'Programming',shelfNo:'CS-D-01',section:'Programming',copies:6,available:5,status:'Available'},
    ],
    borrowedBooks:{
      '727625BSC023':[{bookId:'PH001',title:'Introduction to Algorithms',borrowDate:'2026-02-10',dueDate:'2026-03-10',status:'Active',fine:0}],
      '727625BSC037':[{bookId:'PH005',title:'Cryptography and Network Security',borrowDate:'2026-02-15',dueDate:'2026-03-15',status:'Active',fine:0}],
      default:[]
    }
  },

  lmsSubjects:{
    '23ITT201':{name:'Data Structures',code:'23ITT201',staffId:'STAFF001',color:'#6366f1',progress:65,units:[{id:1,name:'Arrays & Linked Lists',completed:true,topics:['Arrays basics','Dynamic arrays','Singly linked list','Doubly linked list','Circular linked list'],resources:['Unit1_Notes.pdf','Array_Problems.pdf']},{id:2,name:'Stacks & Queues',completed:true,topics:['Stack operations','Queue operations','Circular queue','Priority queue','Deque'],resources:['Unit2_Notes.pdf']},{id:3,name:'Trees',completed:false,topics:['Binary tree','BST','AVL tree','Heap','B-tree'],resources:['Unit3_Notes.pdf']},{id:4,name:'Graph Algorithms',completed:false,topics:['BFS','DFS','Dijkstra','Kruskal','Prim'],resources:['Unit4_Notes.pdf']},{id:5,name:'Sorting & Searching',completed:false,topics:['Bubble sort','Quick sort','Merge sort','Binary search','Hashing'],resources:['Unit5_Notes.pdf']}],codingProblems:[{id:'CP001',title:'Reverse a Linked List',difficulty:'Easy',solved:true},{id:'CP002',title:'Implement Stack using Array',difficulty:'Easy',solved:true},{id:'CP003',title:'Level Order Traversal of BT',difficulty:'Medium',solved:false},{id:'CP004',title:'Detect Cycle in Linked List',difficulty:'Medium',solved:false},{id:'CP005',title:'Implement LRU Cache',difficulty:'Hard',solved:false},{id:'CP006',title:'Two Sum',difficulty:'Easy',solved:true},{id:'CP007',title:'Valid Parentheses',difficulty:'Easy',solved:true}]},
    '23EEI201':{name:'Digital System Design',code:'23EEI201',staffId:'STAFF002',color:'#f59e0b',progress:50,units:[{id:1,name:'Boolean Algebra',completed:true,topics:['Boolean laws','De Morgan theorems','Canonical forms','Minimization'],resources:['Unit1_Digital.pdf']},{id:2,name:'Combinational Circuits',completed:true,topics:['Multiplexer','Demultiplexer','Encoder','Decoder','Adders'],resources:['Unit2_Digital.pdf']},{id:3,name:'Sequential Circuits',completed:false,topics:['Latches','Flip-flops','Registers','Counters'],resources:['Unit3_Digital.pdf']},{id:4,name:'Memory & PLDs',completed:false,topics:['ROM','RAM','PLA','PAL'],resources:[]},{id:5,name:'VLSI Basics',completed:false,topics:['CMOS logic','Cell-based design'],resources:[]}],codingProblems:[]},
    '23MAI203':{name:'Calculus and Transforms',code:'23MAI203',staffId:'STAFF003',color:'#10b981',progress:60,units:[{id:1,name:'Calculus Review',completed:true,topics:['Differentiation','Integration','Multiple integrals'],resources:['Unit1_Maths.pdf']},{id:2,name:'Laplace Transforms',completed:true,topics:['Definition','Properties','Inverse LT','ODE applications'],resources:['Unit2_Laplace.pdf']},{id:3,name:'Fourier Series',completed:false,topics:['Dirichlet conditions','Full range FS','Half range series'],resources:['Unit3_Fourier.pdf']},{id:4,name:'Z-Transforms',completed:false,topics:['Definition','Properties','Inverse ZT'],resources:[]},{id:5,name:'Applications',completed:false,topics:['Signal processing','Control systems'],resources:[]}],codingProblems:[]},
    '23ENI201':{name:'Communication Skills II',code:'23ENI201',staffId:'STAFF005',color:'#3b82f6',progress:70,units:[{id:1,name:'Business Communication',completed:true,topics:['Types of communication','Barriers','7 Cs'],resources:['Unit1_Comm.pdf']},{id:2,name:'Report Writing',completed:true,topics:['Technical reports','Lab reports'],resources:['Unit2_Comm.pdf']},{id:3,name:'Presentation Skills',completed:true,topics:['Structure','Visual aids','Delivery'],resources:['Unit3_Comm.pdf']},{id:4,name:'Interview Skills',completed:false,topics:['Resume','GD tips','Interview techniques'],resources:[]},{id:5,name:'Technical Writing',completed:false,topics:['Manuals','Email etiquette'],resources:[]}],codingProblems:[]},
    '23ESL201':{name:'Professional Skills-I',code:'23ESL201',staffId:'STAFF004',color:'#ec4899',progress:55,units:[{id:1,name:'Self Management',completed:true,topics:['Time management','Goal setting'],resources:['Unit1_PS.pdf']},{id:2,name:'Teamwork & Leadership',completed:true,topics:['Team roles','Leadership styles'],resources:['Unit2_PS.pdf']},{id:3,name:'Problem Solving',completed:false,topics:['Analytical thinking','Decision making'],resources:[]},{id:4,name:'Career Development',completed:false,topics:['Industry readiness','Networking'],resources:[]},{id:5,name:'Entrepreneurship',completed:false,topics:['Startup ecosystem','Business models'],resources:[]}],codingProblems:[]},
  },

  assignments:[
    {id:'ASGN001',title:'Array Manipulation Problems',subject:'Data Structures',subjectCode:'23ITT201',staffId:'STAFF001',dueDate:'2026-03-05',totalMarks:20,description:'Solve 5 problems: reverse, rotate, find duplicates, merge sorted arrays, Kadane algorithm. Submit as PDF.',status:'Graded',submissions:5},
    {id:'ASGN002',title:'Logic Gate Circuit Design',subject:'Digital System Design',subjectCode:'23EEI201',staffId:'STAFF002',dueDate:'2026-03-08',totalMarks:15,description:'Design circuits for given Boolean expressions. Draw truth tables and Karnaugh maps.',status:'Active',submissions:3},
    {id:'ASGN003',title:'Integration Practice Set — Unit 3',subject:'Calculus & Transforms',subjectCode:'23MAI203',staffId:'STAFF003',dueDate:'2026-02-28',totalMarks:25,description:'Complete integration problems from Unit 3 including Laplace and Fourier transforms.',status:'Graded',submissions:6},
    {id:'ASGN004',title:'Essay: Effective Communication',subject:'Professional Skills',subjectCode:'23ESL201',staffId:'STAFF004',dueDate:'2026-03-15',totalMarks:10,description:'Write a 500-word essay on Effective Communication in the Workplace.',status:'Active',submissions:2},
    {id:'ASGN005',title:'Stack Implementation in C',subject:'Data Structures',subjectCode:'23ITT201',staffId:'STAFF001',dueDate:'2026-03-20',totalMarks:30,description:'Implement a stack with push, pop, peek operations. Submit code and report.',status:'Active',submissions:0},
  ],

  studentSubmissions:{
    '727625BSC023':[{assignmentId:'ASGN001',submittedOn:'2026-03-03',file:'array_solutions.pdf',marks:18,maxMarks:20,feedback:"Excellent! Kadane's algorithm perfect.",status:'Graded'},{assignmentId:'ASGN003',submittedOn:'2026-02-26',file:'integration_set.pdf',marks:22,maxMarks:25,feedback:'Good. Check problem 4 again.',status:'Graded'}],
    '727625BSC037':[{assignmentId:'ASGN001',submittedOn:'2026-03-04',file:'array_nav.pdf',marks:20,maxMarks:20,feedback:'Perfect submission!',status:'Graded'},{assignmentId:'ASGN002',submittedOn:'2026-03-07',file:'logic_gates.pdf',marks:null,maxMarks:15,feedback:'',status:'Pending'},{assignmentId:'ASGN003',submittedOn:'2026-02-27',file:'integration_nav.pdf',marks:25,maxMarks:25,feedback:'Outstanding!',status:'Graded'}],
    default:[]
  },

  quizzes:[
    {id:'QUIZ001',title:'Data Structures Quiz 1',subject:'Data Structures',subjectCode:'23ITT201',staffId:'STAFF001',duration:30,totalMarks:20,dueDate:'2026-03-15',status:'Active',questions:[{q:'Time complexity of binary search?',options:['O(n)','O(log n)','O(n2)','O(1)'],ans:1},{q:'Which DS uses LIFO principle?',options:['Queue','Stack','Tree','Graph'],ans:1},{q:'Worst case of bubble sort?',options:['O(n)','O(n log n)','O(n2)','O(log n)'],ans:2},{q:'For random access, which is faster?',options:['Linked List','Array','Both equal','Depends'],ans:1},{q:'Height of balanced BST with n nodes?',options:['O(n)','O(log n)','O(n2)','O(1)'],ans:1},{q:'Which traversal gives sorted order in BST?',options:['Pre-order','Post-order','In-order','Level-order'],ans:2},{q:'Queue can be implemented using?',options:['Array only','Linked List only','Both','Neither'],ans:2},{q:'Min edges in connected graph n vertices?',options:['n','n-1','n+1','n2'],ans:1}]},
    {id:'QUIZ002',title:'Digital Logic Fundamentals',subject:'Digital System Design',subjectCode:'23EEI201',staffId:'STAFF002',duration:20,totalMarks:10,dueDate:'2026-03-20',status:'Active',questions:[{q:'How many inputs does a full adder have?',options:['1','2','3','4'],ans:2},{q:'Output of NOT gate with input 1?',options:['0','1','X','Z'],ans:0},{q:'AND gate: A=1, B=0. Output?',options:['0','1','X','undefined'],ans:0},{q:'Two flip-flops store how many bits?',options:['2','4','8','1'],ans:0},{q:'Which gate is a universal gate?',options:['AND','OR','NAND','XOR'],ans:2},{q:'Binary 1101 in decimal is?',options:['11','12','13','14'],ans:2},{q:'XOR gate: A=1, B=1. Output?',options:['0','1','X','depends'],ans:0},{q:'NOR gate: A=0, B=0. Output?',options:['0','1','X','undefined'],ans:1}]},
    {id:'QUIZ003',title:'Laplace Transforms Quiz',subject:'Calculus & Transforms',subjectCode:'23MAI203',staffId:'STAFF003',duration:25,totalMarks:15,dueDate:'2026-03-25',status:'Active',questions:[{q:'Laplace transform of e^(at) is?',options:['1/(s-a)','1/(s+a)','s/(s2+a2)','a/(s2+a2)'],ans:0},{q:'Laplace transform of 1 is?',options:['1/s','s','1/s2','s2'],ans:0},{q:'Laplace transform of sin(at)?',options:['s/(s2+a2)','a/(s2+a2)','1/(s+a)','s/(s-a)'],ans:1},{q:'Inverse Laplace of 1/(s+2) is?',options:['e^(-2t)','e^(2t)','sin(2t)','cos(2t)'],ans:0},{q:'Laplace transform is useful for solving?',options:['Algebraic equations','PDEs','ODEs','Integral equations'],ans:2}]},
  ],

  quizResults:{
    '727625BSC023':{'QUIZ001':{score:16,total:20,timeTaken:22,submittedOn:'2026-03-10'},'QUIZ002':{score:8,total:10,timeTaken:15,submittedOn:'2026-03-15'}},
    '727625BSC037':{'QUIZ001':{score:20,total:20,timeTaken:18,submittedOn:'2026-03-09'},'QUIZ002':{score:9,total:10,timeTaken:12,submittedOn:'2026-03-14'}},
    '727625BSC035':{'QUIZ001':{score:13,total:20,timeTaken:28,submittedOn:'2026-03-11'}},
    default:{}
  },

  placement:{
    stats:{totalPlaced:312,totalStudents:420,placedPct:74.3,avgPackage:5.2,maxPackage:18.5,minPackage:3.0,year:'2024-25',companies:48},
    companies:[
      {name:'TCS',logo:'🔷',type:'Service',package:'3.5-4.5 LPA',roles:['Software Engineer','System Engineer'],eligibility:'60%+ throughout',rounds:['Online Test','Technical Interview','HR Round'],status:'Visited 2025'},
      {name:'Infosys',logo:'🟦',type:'Service',package:'3.6-5.0 LPA',roles:['Systems Engineer','Technology Analyst'],eligibility:'65%+ throughout',rounds:['Online Test','Technical Interview','HR Round'],status:'Visiting Apr 2026'},
      {name:'Wipro',logo:'🟩',type:'Service',package:'3.5-4.0 LPA',roles:['Project Engineer','Technical Analyst'],eligibility:'60%+ throughout',rounds:['Online Test','2 Technical Interviews','HR'],status:'Visited 2025'},
      {name:'Zoho',logo:'⭕',type:'Product',package:'5-8 LPA',roles:['Software Developer','QA Engineer'],eligibility:'No CGPA cutoff - skills based',rounds:['Aptitude','Coding Round','Technical','HR'],status:'Visiting Mar 2026'},
      {name:'Cognizant',logo:'🔵',type:'Service',package:'4.0-5.5 LPA',roles:['Programmer Analyst','Associate'],eligibility:'60%+ throughout',rounds:['Online Test','Technical','HR'],status:'Visited 2025'},
      {name:'Accenture',logo:'⬛',type:'Service',package:'4.5-6.5 LPA',roles:['Associate Software Engineer','Analyst'],eligibility:'65%+ throughout',rounds:['Cognitive Test','Technical Interview','HR'],status:'Visiting May 2026'},
      {name:'HCL',logo:'🟢',type:'Service',package:'3.5-4.5 LPA',roles:['Graduate Engineer Trainee'],eligibility:'60%+ throughout',rounds:['Written Test','Technical','HR'],status:'Visited 2025'},
      {name:'Capgemini',logo:'💠',type:'Service',package:'3.8-5.2 LPA',roles:['Senior Analyst','Associate Consultant'],eligibility:'60%+ throughout',rounds:['Online Test','Behavioral Interview','HR'],status:'Visited 2025'},
    ],
    interviewPatterns:[
      {company:'Service Companies (TCS, Infosys, Wipro)',rounds:['Aptitude Test (Quantitative, Logical, Verbal)','Technical Interview (DSA, OS, DBMS, Networks)','Coding Round (1-2 problems)','HR Interview'],tips:['Revise DS & Algorithms thoroughly','Practice 100+ LeetCode problems','Prepare STAR method answers for HR','Research company culture']},
      {company:'Product Companies (Zoho, etc.)',rounds:['Online Coding Assessment (2-3 problems)','System Design Round','Technical Deep Dive','Behavioral Round'],tips:['Focus on problem solving','Learn system design basics','Revise CS fundamentals','Practice competitive programming']},
    ],
    faqs:[
      {q:'Minimum CGPA for placements?',a:'Most service companies require 60%+ (6.0 CGPA). Product companies focus more on skills. Maintaining 7.5+ CGPA opens more opportunities.'},
      {q:'When do campus placements start?',a:'Pre-placement talks start from November. Main placement season: December to March. Off-campus continues year-round.'},
      {q:'What skills for CYS placements?',a:'Core: Python/Java, DSA, Cyber Security, Networking, OS. Additional: Web Dev, Cloud (AWS), Ethical Hacking, SIEM tools.'},
      {q:'How many offers can I get?',a:'On average 1-2 offers. Top performers get 3-5. You can hold multiple but must accept one by the deadline.'},
    ],
    recentPlacements:[
      {name:'Naveen S (Batch 2025-29)',company:'Zoho',role:'Software Developer',package:'7.2 LPA',year:'2025'},
      {name:'Jaishanth R (Batch 2025-29)',company:'TCS',role:'Systems Engineer',package:'4.5 LPA',year:'2025'},
      {name:'Priya M (Batch 2021-25)',company:'Infosys',role:'Systems Engineer',package:'5.0 LPA',year:'2025'},
    ]
  },

  lostFound:[
    {id:'LF001',type:'lost',item:'Blue JBL Bluetooth Earbuds',desc:'JBL Tune 230NC, Blue colour with white case. Lost near canteen.',location:'College Canteen',date:'2026-03-10',time:'01:30 PM',contact:'9876500100',postedBy:'Arjun K (727625BSC044)',status:'Open'},
    {id:'LF002',type:'found',item:'Grey Student ID Card',desc:'Found an MCET ID card of 2nd year CSE student near sports ground.',location:'Sports Ground',date:'2026-03-11',time:'04:00 PM',contact:'9876500101',postedBy:'Security Office',status:'Open'},
    {id:'LF003',type:'lost',item:'Scientific Calculator (CASIO fx-991)',desc:'Casio fx-991EX ClassWiz. Has sticker with roll number on back.',location:'A-Block Laboratory',date:'2026-03-09',time:'11:00 AM',contact:'9486536998',postedBy:'Sripathi Selvan (727625BSC056)',status:'Open'},
    {id:'LF004',type:'found',item:'Red Backpack with Laptop',desc:'Red Wildcraft backpack found with HP laptop and notebooks inside.',location:'A-Block Ground Floor Corridor',date:'2026-03-12',time:'03:00 PM',contact:'9876500102',postedBy:'Security Office',status:'Claimed'},
    {id:'LF005',type:'lost',item:'Black Umbrella',desc:'Plain black umbrella with wooden handle. Left in class A-201.',location:'Classroom A-201',date:'2026-03-13',time:'02:00 PM',contact:'8220942075',postedBy:'Muthukannan S (727625BSC035)',status:'Open'},
  ],

  odRequests:[
    {id:'OD2026001',studentId:'727625BSC023',studentName:'Jaishanth R',type:'OD',reason:'Inter-college Technical Symposium - TCET Techfest 2026',dates:['2026-03-05'],mentorStatus:'Approved',coordinatorStatus:'Approved',coordinatorId:'STAFF001',submittedOn:'2026-03-03',approvedOn:'2026-03-04',subjects:['Data Structures','Calculus & Transforms']},
    {id:'OD2026002',studentId:'727625BSC037',studentName:'Naveen S',type:'OD',reason:'Paper Presentation - MCET TechnoFest 2026',dates:['2026-02-20'],mentorStatus:'Approved',coordinatorStatus:'Approved',coordinatorId:'STAFF001',submittedOn:'2026-02-18',approvedOn:'2026-02-19',subjects:['All']},
    {id:'LV2026003',studentId:'727625BSC034',studentName:'Muthuraja K',type:'Leave',reason:'Medical appointment - Fever',dates:['2026-03-08','2026-03-09'],mentorStatus:'Approved',coordinatorStatus:'Pending',coordinatorId:'STAFF001',submittedOn:'2026-03-07'},
    {id:'OD2026004',studentId:'727625BSC056',studentName:'Sripathi Selvan',type:'OD',reason:'Placement Training - TCS iON Assessment',dates:['2026-03-12'],mentorStatus:'Pending',coordinatorStatus:'Not Reviewed',coordinatorId:'STAFF001',submittedOn:'2026-03-11'},
  ],

  studentProfiles:{
    '727625BSC023':{skills:['Python','C Programming','Network Security','Linux','HTML/CSS'],certifications:[{title:'Python for Everybody',issuer:'Coursera (University of Michigan)',date:'Dec 2025',type:'Technical',verified:true},{title:'Network Security Fundamentals',issuer:'Cisco NetAcad',date:'Nov 2025',type:'Technical',verified:true},{title:'MCET Hackathon 2025 - Finalist',issuer:'MCET',date:'Sep 2025',type:'Achievement',verified:true}],projects:[{name:'Campus URL Shortener',tech:'Python Flask, MySQL',desc:'URL shortening service for college intranet with analytics dashboard.',year:'2025'},{name:'Attendance Tracker App',tech:'Android (Java), Firebase',desc:'Mobile app to track daily attendance with low attendance alerts.',year:'2025'}],achievements:[{award:'Best Project Award',event:'MCET Annual Project Expo 2025',date:'Mar 2025'},{award:'Hackathon Runner-Up',event:'TechFest 2025',date:'Sep 2025'}],extracurricular:['Cricket Team - Member','NSS Volunteer','Photography Club - Editor']},
    '727625BSC037':{skills:['Java','Python','C++','Algorithms','Competitive Programming','Networking'],certifications:[{title:'Java Programming Masterclass',issuer:'Udemy',date:'Jan 2026',type:'Technical',verified:true},{title:'University Rank Holder - Semester I',issuer:'Anna University',date:'Nov 2025',type:'Achievement',verified:true}],projects:[{name:'Graph Shortest Path Visualizer',tech:'Python, Tkinter',desc:'Interactive visualizer for Dijkstra and A* algorithms.',year:'2025'},{name:'Mini Compiler',tech:'C++, Flex, Bison',desc:'Simple expression compiler with lexer, parser, and code generator.',year:'2026'}],achievements:[{award:'University Rank Holder (Sem I)',event:'Anna University',date:'Nov 2025'},{award:'Best Student Award',event:'MCET Annual Day 2025',date:'Mar 2025'}],extracurricular:['ACM Student Chapter - Core Member','Chess Club - Captain']},
    default:{skills:[],certifications:[],projects:[],achievements:[],extracurricular:[]}
  },

  notifications:[
    {id:1,type:'exam',title:'CCET-1 Scheduled',message:'CCET-1 is scheduled from 23-27 March 2026. Prepare all subjects thoroughly.',time:'2 days ago',unread:true,icon:'🎓'},
    {id:2,type:'attendance',title:'Attendance Warning',message:'Your attendance in Digital System Design has dropped below 75%. Please attend all upcoming classes.',time:'3 days ago',unread:true,icon:'📊'},
    {id:3,type:'assignment',title:'New Assignment Posted',message:'Stack Implementation in C (ASGN005) by Dr. Johnson William. Due: 20 Mar 2026.',time:'1 day ago',unread:true,icon:'📝'},
    {id:4,type:'fee',title:'Fee Payment Reminder',message:'Exam Fee - Semester II (Rs.1,200) is due by 15 April 2026. Pay before due date to avoid fine.',time:'5 days ago',unread:false,icon:'💰'},
    {id:5,type:'placement',title:'Infosys Placement Drive',message:'Infosys will visit campus in April 2026. Eligibility: 65%+. Register with Placement Cell.',time:'1 week ago',unread:false,icon:'💼'},
    {id:6,type:'event',title:'MCET TechnoFest 2026',message:'Annual Technical Fest on Feb 20, 2026. Register for Coding Contest, Paper Presentation, Quiz.',time:'2 weeks ago',unread:false,icon:'🎉'},
  ],

  announcements:[
    {id:1,title:'CCET-1 Time Table Released',body:'Timetable for CCET-1 (23-27 March 2026) has been released. Check Examinations tab for schedule. All students must carry Hall Tickets.',date:'15 Mar 2026',priority:'high',by:'Examination Cell'},
    {id:2,title:'Placement Cell Registration Open',body:'Students can register for placement activities. Visit Placement Cell (Admin Block) with updated resume and certificates.',date:'12 Mar 2026',priority:'high',by:'Placement Cell'},
    {id:3,title:'Library New Arrivals - March 2026',body:'New books added: Introduction to Algorithms (4th Ed), Cryptography & Network Security (7th Ed), and 12 more titles.',date:'10 Mar 2026',priority:'medium',by:'Central Library'},
    {id:4,title:'HP Laptop Found in A-Block',body:'An HP laptop was found in A-Block Ground Floor. Owner can collect from Security Office with valid ID proof.',date:'12 Mar 2026',priority:'medium',by:'Security Office'},
    {id:5,title:'College Bus Schedule Update - April 2026',body:'Bus schedule revised for April. New timings effective 01 Apr 2026. Contact transport office for route details.',date:'08 Mar 2026',priority:'low',by:'Transport Office'},
  ],

  achievements:[
    {student:'Naveen S',award:'University Rank Holder',event:'Anna University - Sem 1',date:'Nov 2025'},
    {student:'Jaishanth R',award:'Best Project Award',event:'MCET Annual Project Expo 2025',date:'Mar 2025'},
    {student:'Naveen S',award:'Best Student Award',event:'MCET Annual Day 2025',date:'Mar 2025'},
    {student:'Jaishanth R',award:'Hackathon Runner-Up',event:'TechFest 2025',date:'Sep 2025'},
    {student:'Muthukannan S',award:'Cricket Team Captain',event:'MCET Sports Day 2025',date:'Jun 2025'},
    {student:'Sripathi Selvan',award:'Best Coordinator',event:'Placement Week 2025',date:'Dec 2025'},
    {student:'Aishwarya T',award:'Best Paper Presentation',event:'MCET TechnoFest 2026',date:'Feb 2026'},
  ],

  hostel:{
    '727625BSC023':{block:'B',room:'B-214',floor:2,roomType:'Triple Sharing',warden:'Mr. K. Selvam',wardenPhone:'9843200011',mess:'Veg',messTimings:{breakfast:'07:00-08:30',lunch:'12:00-13:30',dinner:'19:00-20:30'},facilities:['Wi-Fi','Study Room','TV Room','Gym','Laundry'],leaveRecords:[{date:'2026-02-20',type:'OD',status:'Approved'}]},
    '727625BSC037':{block:'B',room:'B-208',floor:2,roomType:'Double Sharing',warden:'Mr. K. Selvam',wardenPhone:'9843200011',mess:'Non-Veg (optional)',messTimings:{breakfast:'07:00-08:30',lunch:'12:00-13:30',dinner:'19:00-20:30'},facilities:['Wi-Fi','Study Room','TV Room','Gym','Laundry'],leaveRecords:[]},
  },

  certificates:{
    '727625BSC023':[{title:'Python for Everybody - Coursera',issuer:'University of Michigan',date:'Dec 2025',type:'Technical',verified:true},{title:'MCET Hackathon Runner-Up',issuer:'MCET Technofest 2025',date:'Sep 2025',type:'Achievement',verified:true},{title:'NSS Best Volunteer',issuer:'MCET NSS Unit',date:'Aug 2025',type:'Service',verified:true}],
    '727625BSC037':[{title:'Java Programming Masterclass',issuer:'Udemy',date:'Jan 2026',type:'Technical',verified:true},{title:'University Rank Holder - Sem I',issuer:'Anna University',date:'Nov 2025',type:'Achievement',verified:true}],
    default:[{title:'Python Basics',issuer:'Coursera',date:'Oct 2025',type:'Technical',verified:false}]
  },

  semesterResults:{
    '727625BSC023':[{sem:1,gpa:8.4,result:'Pass',rank:5}],
    '727625BSC037':[{sem:1,gpa:9.4,result:'Pass',rank:1}],
    '727625BSC034':[{sem:1,gpa:6.8,result:'Pass',rank:22}],
    '727625BSC035':[{sem:1,gpa:7.9,result:'Pass',rank:12}],
    '727625BSC056':[{sem:1,gpa:7.3,result:'Pass',rank:18}],
    '727625BSC012':[{sem:1,gpa:8.3,result:'Pass',rank:6}],
    default:[]
  },

  feedback:{
    '727625BSC023':[{sem:1,by:'Dr. J. Johnson William',subject:'Data Structures',date:'Nov 2025',academic:4,behavior:5,participation:4,punctuality:5,remarks:'Jaishanth is a motivated student with strong analytical skills. Shows great interest in DSA. Recommended to explore competitive programming.'}],
    default:[{sem:1,by:'Faculty',subject:'General',date:'Nov 2025',academic:3,behavior:4,participation:3,punctuality:4,remarks:'Student shows potential. Needs to improve consistency and class participation.'}]
  },

  clubs:{'727625BSC023':['NSS','Photography Club','Cricket Team'],'727625BSC037':['ACM Student Chapter','Chess Club'],default:[]},
  scholarships:{'727625BSC023':[{name:'Merit Scholarship - Sem I',amount:5000,status:'Disbursed',date:'Dec 2025'}],'727625BSC037':[{name:'University Rank Scholarship',amount:15000,status:'Disbursed',date:'Jan 2026'},{name:'Merit Scholarship - Sem I',amount:5000,status:'Disbursed',date:'Dec 2025'}],default:[]},
  complaints:{'727625BSC023':[{id:'CMP-2026-001',type:'Academics',priority:'Medium',title:'Projector not working in A-201',desc:'The projector in classroom A-201 has been broken for 2 weeks affecting all classes.',date:'05 Mar 2026',status:'In Progress',reply:'Under repair. Expected fixed by 20 Mar.'}],default:[]},
  walletTransactions:{'727625BSC023':[{date:'12 Mar',item:'Canteen - Lunch',amount:-85,balance:450},{date:'10 Mar',item:'Recharge',amount:500,balance:535},{date:'09 Mar',item:'Canteen - Breakfast',amount:-30,balance:35},{date:'08 Mar',item:'Photocopy',amount:-15,balance:65}],default:[]},

  materials:[
    {id:'M001',title:'Unit 1 Notes - Arrays & Linked Lists',subject:'Data Structures',code:'23ITT201',type:'PDF',size:'2.1 MB',uploadedBy:'Dr. J. Johnson William',date:'2026-02-01',downloads:145},
    {id:'M002',title:'Unit 2 Notes - Stacks & Queues',subject:'Data Structures',code:'23ITT201',type:'PDF',size:'1.8 MB',uploadedBy:'Dr. J. Johnson William',date:'2026-02-15',downloads:132},
    {id:'M003',title:'Boolean Algebra - Unit 1 Slides',subject:'Digital System Design',code:'23EEI201',type:'PPT',size:'5.2 MB',uploadedBy:'Ms. V. Shanmugaveni',date:'2026-02-03',downloads:98},
    {id:'M004',title:'Laplace Transform Practice Problems',subject:'Calculus & Transforms',code:'23MAI203',type:'PDF',size:'1.2 MB',uploadedBy:'Dr. R. Ramesh',date:'2026-02-20',downloads:187},
    {id:'M005',title:'Data Structures - Previous Year Questions',subject:'Data Structures',code:'23ITT201',type:'PDF',size:'3.4 MB',uploadedBy:'Dr. J. Johnson William',date:'2026-03-01',downloads:210},
    {id:'M006',title:'Communication Skills Reference Guide',subject:'Communication Skills',code:'23ENI201',type:'PDF',size:'0.9 MB',uploadedBy:'Mr. A. Karthick',date:'2026-02-10',downloads:76},
  ],

  events:[
    {id:1,title:'CCET-1 Examinations',date:'2026-03-23',endDate:'2026-03-27',desc:'Continuous Comprehensive Evaluation Test 1.',category:'Exam',color:'#8b5cf6'},
    {id:2,title:'MCET Placement Week',date:'2026-04-05',endDate:'2026-04-09',desc:'Campus placement drives by TCS, Infosys, Wipro and 5+ companies.',category:'Placement',color:'#22c55e'},
    {id:3,title:'IA-2 Examinations',date:'2026-04-20',endDate:'2026-04-26',desc:'Internal Assessment 2 across all subjects.',category:'Exam',color:'#ef4444'},
    {id:4,title:'CCET-2 & Last Working Day',date:'2026-05-25',endDate:'2026-05-30',desc:'Second CCET and last day of Even Semester.',category:'Exam',color:'#8b5cf6'},
    {id:5,title:'ESE Theory Examinations',date:'2026-06-15',endDate:'2026-06-23',desc:'End Semester Theory Examinations.',category:'Exam',color:'#ef4444'},
    {id:6,title:'Accenture Campus Drive',date:'2026-05-10',desc:'Accenture Associate Software Engineer recruitment.',category:'Placement',color:'#22c55e'},
    {id:7,title:'Semester III Reopening',date:'2026-07-15',desc:'Odd Semester 2026-27 commences.',category:'Academic',color:'#3b82f6'},
  ],

  chatbot:{
    greetings:["Hello! I'm your MCET Campus Assistant. How can I help you today? 😊","Hi there! Ask me anything about the portal. 🎓","Welcome to MCET Hub! What can I help you with?"],
    topics:[
      {trigger:['attendance','present','absent','%','low'],response:'Your **Attendance Analytics** shows subject-wise breakdown. You need 75% to be eligible for exams. Use the What-If Calculator to check your eligibility status! 📊'},
      {trigger:['marks','grade','ia','internal','score','cgpa','sgpa'],response:'Check **Marks & Grades** for your IA1, IA2, Model Exam scores with grade calculations. SGPA/CGPA are shown with comparison analytics! 📋'},
      {trigger:['fee','fees','payment','pending','due','pay'],response:'**Fees & Finance** shows your paid history, pending dues with fine calculator, fee structure breakdown, and UPI payment option! 💰'},
      {trigger:['assignment','submit','homework','due'],response:'Assignments are in **LMS** (subject-wise). Each subject has its own assignment section. Upload before due date! 📝'},
      {trigger:['quiz','test','mcq','online'],response:'Active quizzes are under **LMS → subject → Quizzes**. Timed quizzes auto-submit when time runs out! ⏱️'},
      {trigger:['library','book','borrow','pdf','ebook','notes','journal'],response:'**Digital Library** has digital resources (PDFs, notes, PYQ) and physical book tracking with shelf numbers and availability! 📚'},
      {trigger:['timetable','schedule','class','period','timing'],response:'Your weekly schedule is in **Timetable** with room numbers and staff names. Today\'s classes show on your Dashboard! 📅'},
      {trigger:['lms','learning','subject','material','study'],response:'The **LMS** is subject-wise! Each subject has Study Materials, Assignments, Quizzes, Coding Practice, and Progress Tracking! 🖥️'},
      {trigger:['placement','job','company','interview','package','recruit'],response:'**Placement Cell** has company details, interview patterns, FAQ, statistics, and upcoming drive announcements! 💼'},
      {trigger:['lost','found','missing','item'],response:'Use **Lost & Found** under Campus Life to post about lost/found items. It broadcasts to all users instantly! 🔍'},
      {trigger:['od','leave','absent','permission','application'],response:'Apply for OD/Leave in **OD & Leave Portal**. Mentor reviews first, then Class Coordinator approves. Attendance auto-updates on approval! 📋'},
      {trigger:['resume','cv','career','pdf'],response:'**Resume Builder** in your Profile creates a professional resume with MCET letterhead & logo, exportable as printable PDF! 📄'},
      {trigger:['hostel','room','warden','mess'],response:'**Hostel** section shows room details, warden contact, mess timings (Breakfast 7-8:30, Lunch 12-1:30, Dinner 7-8:30 PM) and leave records! 🏠'},
      {trigger:['calendar','event','exam date','holiday','schedule'],response:'The **Academic Calendar** on your Dashboard shows semester schedule: CCET-1 (23-27 Mar), CCET-2 (25-30 May), ESE Theory (15-23 Jun 2026)! 📅'},
    ],
    fallback:["I'm not sure about that. Try asking about: attendance, marks, fees, LMS, library, placement, or leave portal. 🤔","Could you rephrase? Or browse the sidebar menu for all features!"],
    suggestions:['Check my attendance','My marks & grades','Fee payment status','LMS & assignments','Digital Library','Placement companies','OD/Leave application','Academic Calendar'],
  },
};
