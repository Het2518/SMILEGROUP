import { useState, useEffect, useRef } from "react";

/* ─── Global Styles ─────────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #EBFFFA;
    --surface:   #f0fffd;
    --card:      #ffffff;
    --card-h:    #f5fffd;
    --border:    #b2f0e4;
    --border-a:  #6EF3D6;
    --accent:    #0DCEDA;
    --accent-l:  #6EF3D6;
    --accent-d:  rgba(13,206,218,.10);
    --mid:       #6EF3D6;
    --light:     #C6FCE5;
    --text:      #082a30;
    --muted:     #3d7a80;
    --dim:       #7ab5bc;
    --r:         14px;
    --r-sm:      8px;
    --r-lg:      22px;
  }

  html { scroll-behavior: smooth; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Figtree', sans-serif;
    line-height: 1.65;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  h1,h2,h3,h4 { font-family: 'Syne', sans-serif; line-height: 1.1; }
  a { color: inherit; text-decoration: none; }
  button { cursor: pointer; font-family: 'Figtree', sans-serif; }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border-a); border-radius: 10px; }

  .grid-bg {
    background-image:
      linear-gradient(rgba(13,206,218,0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(13,206,218,0.07) 1px, transparent 1px);
    background-size: 44px 44px;
  }

  @keyframes fadeUp  { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:translateY(0) } }
  @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
  @keyframes shimmer { 0% { background-position:-200% center } 100% { background-position:200% center } }
  @keyframes pulse   { 0%,100% { opacity:.45 } 50% { opacity:1 } }
  @keyframes slidein { from { opacity:0; transform:translateX(-20px) } to { opacity:1; transform:translateX(0) } }
  @keyframes ecgDraw { from { stroke-dashoffset:1800 } to { stroke-dashoffset:0 } }
  @keyframes float   { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-8px) } }

  .a0 { animation: fadeUp .6s .00s ease both }
  .a1 { animation: fadeUp .6s .12s ease both }
  .a2 { animation: fadeUp .6s .24s ease both }
  .a3 { animation: fadeUp .6s .36s ease both }
  .a4 { animation: fadeUp .6s .48s ease both }
  .a5 { animation: fadeUp .6s .60s ease both }

  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--r);
    transition: border-color .25s, transform .25s, box-shadow .25s;
    box-shadow: 0 2px 14px rgba(13,206,218,.05);
  }
  .card:hover {
    border-color: var(--accent-l);
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(13,206,218,.13);
  }

  .gt {
    background: linear-gradient(135deg, #0a9bab 0%, #0DCEDA 40%, #6EF3D6 70%, #0DCEDA 100%);
    background-size: 220% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 5s linear infinite;
  }

  .tag { display:inline-flex; align-items:center; padding:3px 11px; border-radius:100px; font-size:11px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; }
  .tg  { background:rgba(13,206,218,.12);  color:#0a8fa0; border:1px solid rgba(13,206,218,.35); }
  .tb  { background:rgba(110,243,214,.18); color:#0d7a6a; border:1px solid rgba(110,243,214,.5); }
  .tn  { background:rgba(198,252,229,.6);  color:#096644; border:1px solid rgba(110,243,214,.6); }
  .tr  { background:rgba(239,68,68,.08);   color:#b91c1c; border:1px solid rgba(239,68,68,.2); }
  .tm  { background:rgba(13,206,218,.05);  color:var(--muted); border:1px solid var(--border); }

  .btn { display:inline-flex; align-items:center; gap:8px; padding:11px 24px; border-radius:var(--r-sm); font-weight:600; font-size:14px; border:none; transition:all .22s; letter-spacing:.01em; font-family:'Figtree',sans-serif; }
  .btn-p { background:var(--accent); color:#fff; }
  .btn-p:hover { background:#0bbdcc; transform:translateY(-2px); box-shadow:0 8px 28px rgba(13,206,218,.32); }
  .btn-s { background:transparent; color:var(--text); border:1.5px solid var(--border-a); }
  .btn-s:hover { border-color:var(--accent); color:var(--accent); background:var(--accent-d); }
  .btn-ghost { background:transparent; border:none; color:var(--muted); padding:8px 14px; font-size:13px; transition:color .2s; font-family:'Figtree',sans-serif; }
  .btn-ghost:hover { color:var(--accent); }

/* Section goes full width */
/* Section — full width background/border stretches edge to edge */
.sec { width: 100%; max-width: 100%; padding: 96px 0; }

/* Inner content — centered, readable, with fluid side padding */
.sec-inner { max-width: 1160px; margin: 0 auto; padding: 0 clamp(24px, 5vw, 60px); }
  .sec-label { font-size:10px; font-weight:600; letter-spacing:.22em; text-transform:uppercase; color:var(--accent); margin-bottom:10px; display:flex; align-items:center; gap:10px; font-family:'JetBrains Mono',monospace; }
  .sec-label::before { content:''; width:22px; height:2px; background:var(--accent); border-radius:1px; }
  .sec-title { font-size:44px; font-weight:800; margin-bottom:12px; color:var(--text); letter-spacing:-.02em; }
  .sec-desc { color:var(--muted); font-size:16px; line-height:1.8; max-width:540px; margin-bottom:52px; }

  .nav { position:fixed; top:0; left:0; right:0; z-index:200; height:64px; display:flex; align-items:center; justify-content:space-between; padding:0 36px; transition:all .3s; }
  .nav.scrolled { background:rgba(235,255,250,.93); backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px); border-bottom:1px solid var(--border); box-shadow:0 4px 24px rgba(13,206,218,.08); }
  .nav-logo { font-family:'Syne',sans-serif; font-size:18px; font-weight:800; display:flex; align-items:center; gap:10px; cursor:pointer; color:var(--text); letter-spacing:-.02em; }
  .nav-logo-mark { width:32px; height:32px; border-radius:8px; background:var(--accent); display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:900; color:#fff; font-family:'Syne',sans-serif; flex-shrink:0; }
  .nav-links { display:flex; align-items:center; gap:2px; list-style:none; }
  .nl { padding:6px 13px; border-radius:6px; font-size:13px; font-weight:500; color:var(--muted); cursor:pointer; transition:all .2s; position:relative; border:none; background:transparent; font-family:'Figtree',sans-serif; }
  .nl:hover { color:var(--text); background:var(--accent-d); }
  .nl.act { color:var(--accent); }
  .nl.act::after { content:''; position:absolute; bottom:-2px; left:13px; right:13px; height:2px; background:var(--accent); border-radius:1px; }

  .hamburger { display:none; background:transparent; border:none; color:var(--text); padding:8px; }
  .mobile-nav { display:none; position:fixed; top:64px; left:0; right:0; background:rgba(235,255,250,.97); backdrop-filter:blur(24px); border-bottom:1px solid var(--border); z-index:199; padding:16px; flex-direction:column; gap:4px; animation:fadeIn .2s ease; }
  .mobile-nav.open { display:flex; }
  .mnl { padding:12px 16px; border-radius:8px; font-size:15px; color:var(--muted); cursor:pointer; transition:all .2s; border:none; background:transparent; text-align:left; font-family:'Figtree',sans-serif; }
  .mnl:hover { color:var(--text); background:var(--accent-d); }
  .mnl.act { color:var(--accent); background:rgba(13,206,218,.08); }

  .hero { min-height:100vh; display:flex; align-items:center; position:relative; overflow:hidden; }

  .avatar { border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'Syne',sans-serif; font-weight:700; flex-shrink:0; border:2px solid rgba(13,206,218,.25); }

  .pub-card { background:var(--card); border:1px solid var(--border); border-left:3px solid var(--accent); border-radius:var(--r); padding:22px 26px; transition:all .25s; box-shadow:0 2px 10px rgba(13,206,218,.04); }
  .pub-card:hover { border-left-color:var(--mid); transform:translateX(5px); box-shadow:0 12px 32px rgba(13,206,218,.1); }

  .tab { padding:8px 20px; border-radius:100px; font-size:13px; font-weight:600; cursor:pointer; transition:all .2s; border:1px solid transparent; background:transparent; color:var(--muted); font-family:'Figtree',sans-serif; }
  .tab:hover { color:var(--text); }
  .tab.act { background:var(--accent-d); border-color:rgba(13,206,218,.3); color:var(--accent); }

  .tl-dot { width:12px; height:12px; border-radius:50%; background:var(--accent); flex-shrink:0; margin-top:5px; box-shadow:0 0 0 4px rgba(13,206,218,.15); }

  .finput { background:var(--card); border:1.5px solid var(--border); color:var(--text); border-radius:var(--r-sm); padding:12px 16px; font-family:'Figtree',sans-serif; font-size:14px; width:100%; outline:none; transition:border-color .2s, box-shadow .2s; }
  .finput:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(13,206,218,.1); }
  .finput::placeholder { color:var(--dim); }
  textarea.finput { resize:vertical; min-height:120px; }

  .news-dot { width:8px; height:8px; border-radius:50%; background:var(--accent); flex-shrink:0; animation:pulse 2s ease infinite; box-shadow:0 0 8px rgba(13,206,218,.6); }

  .footer { background:var(--text); color:rgba(235,255,250,.8); }

  .ecg-svg-line {
    stroke-dasharray: 1800;
    stroke-dashoffset: 1800;
    animation: ecgDraw 4s ease-in-out .5s forwards;
  }

  @media(max-width:900px) {
    .sec-title { font-size:34px; }
    .nav-links { display:none; }
    .hamburger { display:block; }
    .sec { padding:72px 20px; }
  }
  @media(max-width:580px) {
    .sec-title { font-size:28px; }
    .nav { padding:0 18px; }
  }
`;

/* ─── Data ─────────────────────────────────────────────────── */
const NAV = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' },
  { id: 'news', label: 'News' }, { id: 'people', label: 'Team' },
  { id: 'projects', label: 'Projects' }, { id: 'publications', label: 'Publications' },
  { id: 'events', label: 'Events' }, { id: 'openings', label: 'Openings' },
  { id: 'contact', label: 'Contact' },
];

const STATS = [
  { v: '57+', l: 'Publications' }, { v: '765+', l: 'Citations' },
  { v: '10+', l: 'Years Exp.' }, { v: '2', l: "Int'l Fellowships" },
];

const RESEARCH_AREAS = [
  { icon: '🫀', t: 'Biomedical Signal Processing', d: 'Advanced sEMG, EEG, and ECG analysis for healthcare diagnostics, activity recognition, and real-time clinical monitoring.' },
  { icon: '🤖', t: 'Human-Robot Interaction', d: 'Intelligent robotic rehabilitation systems for patients with incomplete spinal cord injuries and neuromotor disorders.' },
  { icon: '🦿', t: 'Gait Analysis & Biomechanics', d: 'Graph-based and deep ML approaches for precise human lower limb activity recognition and biomechanical modelling.' },
  { icon: '🧠', t: 'Neural Rehabilitation', d: 'NeuroInsight MSCA project — data-driven practices for robotic-assisted sensorimotor recovery after spinal cord injury.' },
  { icon: '⌚', t: 'Wearable Sensing Systems', d: 'Embedded wearable devices for continuous real-time health monitoring, biosignal acquisition, and assistive care.' },
  { icon: '🏥', t: 'Explainable AI for Healthcare', d: 'XAI and deep learning frameworks for interpretable clinical decision support — CKD risk, MSK disorders, COVID-19.' },
];

const NEWS = [
  { date: 'Oct 2025', text: 'L-SHADE Optimized sEMG Hand Gesture Recognition framework published in Scientific Reports (Nature Publishing Group).', type: 'Paper' },
  { date: '2024', text: 'Dr. Vijayvargiya joins Dhirubhai Ambani University as Assistant Professor — establishing SMILEGROUP at DAU Gandhinagar.', type: 'Team' },
  { date: '2023', text: 'Awarded NeuroInsight Marie Skłodowska-Curie Actions (MSCA) Postdoctoral Fellowship at Dublin City University, Ireland.', type: 'Award' },
  { date: '2023', text: 'Visiting Researcher at Khalifa University, UAE — advancing collaborative biomedical robotics and signal analysis research.', type: 'Research' },
  { date: '2022', text: 'Secured research grants from the Department of Science and Technology (DST), Ministry of MSME, and Institution of Engineers (India).', type: 'Grant' },
];

const PEOPLE = {
  pi: {
    name: 'Dr. Ankit Vijayvargiya',
    role: 'Assistant Professor & Principal Investigator',
    aff: 'Dhirubhai Ambani University, Gandhinagar',
    init: 'AV',
    bio: 'PhD in AI-enabled Healthcare from MNIT Jaipur. NeuroInsight MSCA Postdoctoral Fellow at Dublin City University, Ireland. Visiting Researcher at Khalifa University, UAE. Senior Member of IEEE. 57+ publications, 765+ citations — spanning biomedical signal processing, gait analysis, neural rehabilitation, and wearable AI systems.',
    link: 'https://www.linkedin.com/in/ankit-vijayvargiya/',
    scholar: 'https://scholar.google.com/citations?user=vd5bQocAAAAJ',
  },
  current: [
    { name: 'Het Monpara', role: 'Research Student', aff: 'DAU, Gandhinagar', init: 'HM', link: '' },
    { name: 'Jay Senjaliya', role: 'Research Student', aff: 'DAU, Gandhinagar', init: 'JS', link: '' },
    { name: 'Kathan Shah', role: 'Research Student', aff: 'DAU, Gandhinagar', init: 'KS', link: '' },
    { name: 'Hirak Shah', role: 'Research Student', aff: 'DAU, Gandhinagar', init: 'HS', link: '' },
    { name: 'Shivam Sonawane', role: 'PhD Scholar', aff: 'DAU Gandhinagar', init: 'SS', link: 'https://www.linkedin.com/in/shivam-sonawane-02124b230/' },
    { name: 'Vedant Dave', role: 'Research Asst. · PG Student', aff: 'DAU Gandhinagar', init: 'VD', link: 'https://www.linkedin.com/in/vedant-dave743/' },
    { name: 'Shail Patel', role: 'Research Asst. · UG Student', aff: 'DAU Gandhinagar', init: 'SP', link: 'https://www.linkedin.com/in/shail-patel-058200284/' },
  ],
  collabs: [
    { name: 'Prof. Rajesh Kumar', role: 'Professor', aff: 'University of Johannesburg, SA', init: 'RK', link: '' },
    { name: 'Prof. João M.R.S. Tavares', role: 'Professor', aff: 'University of Porto, Portugal', init: 'JT', link: '' },
    { name: 'Prof. Ghulam Muhammad', role: 'Professor', aff: 'King Saud University, KSA', init: 'GM', link: '' },
    { name: 'Prof. Naveen Gehlot', role: 'Professor', aff: 'SKIT Jaipur', init: 'NG', link: '' },
    { name: 'Prof. Priyanka Harjule', role: 'Professor', aff: 'MNIT Jaipur', init: 'PH', link: '' },
  ],
};

const PUBS = [
  { t: 'L-SHADE Optimized Learning Framework for sEMG Hand Gesture Recognition', v: 'Scientific Reports (Nature)', r: 'Journal', y: 2025, link: 'https://www.nature.com/articles/s41598-025-20076-9' },
  { t: 'A LIME-Based Explainable Machine Learning Technique for the Risk Prediction of Chronic Kidney Disease', v: 'IEEE IC2E3 2023', r: 'A', y: 2023, link: '' },
  { t: 'sEMG Sensor-Based Human Lower Limb Activity Recognition Using Machine Learning Algorithms', v: 'IEEE ICDSIS 2022', r: 'A', y: 2022, link: '' },
  { t: 'Human Knee Abnormality Detection from Imbalanced sEMG Data', v: 'Biomedical Signal Processing and Control', r: 'Journal', y: 2021, link: '' },
  { t: 'Deep Learning Frameworks for COVID-19 Detection', v: 'ICIRCA 2021, Chennai', r: 'B', y: 2021, link: '' },
  { t: 'Machine Learning based Risk Classification of Musculoskeletal Disorder among Garment Industry Operators', v: 'ICIRCA 2021, Chennai', r: 'B', y: 2021, link: '' },
  { t: 'A Graph-based Machine Learning Approach for Identification of Human Lower Limb Activities', v: 'Indian Patent', r: 'Patent', y: 2020, link: '' },
];

const PROJECTS = {
  ongoing: [
    { t: 'NeuroInsight — Robotic Rehabilitation for SCI', d: 'MSCA-funded project applying data-driven practices to robotic rehabilitation for patients with incomplete spinal cord injuries. Conducted at Dublin City University, Ireland.', tags: ['Neural Rehab', 'HRI', 'MSCA'] },
    { t: 'sEMG Hand Gesture & Limb Activity Recognition', d: 'Developing optimized ML frameworks using L-SHADE and graph neural networks for real-time recognition of hand gestures and lower limb activities from surface EMG signals.', tags: ['sEMG', 'Graph ML', 'Signal Processing'] },
    { t: 'Explainable AI for Clinical Decision Support', d: 'Applying LIME and XAI techniques to produce interpretable predictions for clinicians — currently targeting chronic kidney disease risk and musculoskeletal disorder classification.', tags: ['XAI', 'Healthcare AI', 'Diagnostics'] },
  ],
  past: [
    { t: 'COVID-19 Detection via Deep Learning', d: 'Benchmarked deep learning architectures for automated COVID-19 detection from medical imaging and physiological data. Presented at ICIRCA 2021, Chennai.', tags: ['Deep Learning', 'COVID-19', 'Medical Imaging'] },
    { t: 'Knee Abnormality Detection from sEMG', d: 'Addressed class imbalance in clinical sEMG datasets using wavelet denoising, time-domain feature extraction, and oversampling to classify knee pathologies.', tags: ['sEMG', 'Imbalanced Data', 'Clinical AI'] },
  ],
};

const EVENTS = [
  { date: '2025', t: 'SMILEGROUP Biosignal & AI Workshop', d: 'Annual internal workshop on biomedical signal processing and ML techniques for healthcare, hosted at DAU Gandhinagar for students and collaborators.', type: 'Workshop', upcoming: true },
  { date: '2025', t: 'Expert Lecture — Wearable Biosignal Systems', d: 'Invited expert lecture on wearable EMG sensing systems and their clinical rehabilitation applications at a premier engineering institution.', type: 'Talk', upcoming: true },
  { date: 'Oct 2025', t: 'Scientific Reports Paper Published', d: 'L-SHADE Optimized Learning Framework for sEMG Hand Gesture Recognition accepted and published in Nature Scientific Reports.', type: 'Conference', upcoming: false },
  { date: '2023', t: 'NeuroInsight MSCA Postdoctoral Fellowship', d: 'Initiated Marie Skłodowska-Curie Actions fellowship at Dublin City University, Ireland — robotic rehabilitation for spinal cord injury patients.', type: 'Conference', upcoming: false },
  { date: '2023', t: 'Visiting Researcher — Khalifa University, UAE', d: 'International research collaboration at Khalifa University, UAE, advancing biomedical robotics and biosignal processing.', type: 'Conference', upcoming: false },
];

const OPENINGS = [
  { t: 'PhD Scholar — Biomedical Signal Processing & AI', type: 'PhD', deadline: 'Rolling', d: 'Seeking motivated PhD candidates with a strong background in signals and ML to work on sEMG analysis, neural rehabilitation robotics, and AI-enabled healthcare diagnostics at DAU Gandhinagar.', req: ['Strong background in signal processing or ML/DL', 'Proficiency in Python, MATLAB, or C++', 'Interest in biomedical engineering or healthcare AI', 'Strong analytical and communication skills'] },
  { t: 'Research Assistant — UG / PG Student', type: 'RA', deadline: 'Rolling', d: 'DAU undergraduate and postgraduate students can join SMILEGROUP as Research Assistants on active biosignal, gait analysis, wearable systems, or AI healthcare projects.', req: ['Currently enrolled at DAU Gandhinagar', 'Interest in biomedical AI or signal processing', 'Minimum 10 hrs/week commitment', 'Willingness to study and implement research papers'] },
  { t: 'Industry / Clinical Collaboration', type: 'Collab', deadline: 'Open', d: 'We welcome collaborations with clinicians, hospitals, device manufacturers, and researchers aligned with biomedical AI, wearable systems, and rehabilitation robotics.', req: ['Active practitioner or researcher in relevant field', 'Clear collaboration scope and proposal', 'Clinical or institutional affiliation preferred'] },
];

/* ─── Icons ─────────────────────────────────────────────────── */
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const ArrowIcon = () => <Icon d="M7 17L17 7M17 7H7M17 7v10" size={13} />;
const ExtIcon = () => <Icon d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" size={12} />;
const MenuIcon = () => <Icon d="M3 12h18M3 6h18M3 18h18" size={22} />;
const XIcon = () => <Icon d="M18 6L6 18M6 6l12 12" size={22} />;
const MailIcon = () => <Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" size={16} />;
const MapIcon = () => <Icon d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" size={16} />;
const PhoneIcon = () => <Icon d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" size={16} />;
const ScholarIcon = () => <Icon d="M22 10v6M2 10l10-5 10 5-10 5z" size={14} />;
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ─── Helpers ───────────────────────────────────────────────── */
const rankClass = r => r === 'Journal' ? 'tn' : r === 'A*' ? 'tg' : r === 'A' ? 'tb' : r === 'Patent' ? 'tg' : 'tm';
const typeColor = t => t === 'Workshop' ? 'tg' : t === 'Talk' ? 'tb' : t === 'Conference' ? 'tn' : t === 'Award' ? 'tg' : 'tb';
const oColor = t => t === 'PhD' ? 'tg' : t === 'RA' ? 'tb' : 'tn';

const Avatar = ({ init, size = 60, bg = 'linear-gradient(135deg,#0DCEDA,#0a7a8a)' }) => (
  <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.32, background: bg, color: '#fff', fontFamily: 'Syne,sans-serif', fontWeight: 700 }}>
    {init}
  </div>
);

const avatarBg = i => [
  'linear-gradient(135deg,#0DCEDA,#0a7a8a)',
  'linear-gradient(135deg,#6EF3D6,#0d9c8a)',
  'linear-gradient(135deg,#38bdf8,#0369a1)',
  'linear-gradient(135deg,#4ade80,#16a34a)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
  'linear-gradient(135deg,#fb923c,#c2410c)',
  'linear-gradient(135deg,#f472b6,#be185d)',
][i % 7];

/* ─── ECG SVG ────────────────────────────────────────────────── */
function EcgWave() {
  return (
    <svg viewBox="0 0 900 100" preserveAspectRatio="none"
      style={{ position: 'absolute', bottom: 0, left: 0, right: 0, width: '100%', height: 90, opacity: .25, pointerEvents: 'none' }}>
      <polyline
        className="ecg-svg-line"
        points="0,60 60,60 70,54 80,60 110,60 118,20 122,88 128,35 135,60 190,60 202,48 215,60 260,60 268,54 278,60 308,60 316,20 320,88 326,35 332,60 395,60 408,48 420,60 460,60 468,54 478,60 508,60 516,20 520,88 526,35 532,60 595,60 608,48 620,60 660,60 668,54 678,60 708,60 716,20 720,88 726,35 732,60 800,60 812,48 824,60 900,60"
        fill="none"
        stroke="#0DCEDA"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: 1800, strokeDashoffset: 1800, animation: 'ecgDraw 4s ease-in-out .4s forwards' }}
      />
    </svg>
  );
}

/* ─── Section Components ─────────────────────────────────────── */

function HeroSection({ nav }) {
  return (
    <section id="home" className="hero grid-bg" style={{ paddingTop: 64 }}>
      {/* Ambient glows */}
      <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,206,218,.08) 0%, transparent 65%)', top: '-10%', right: '-5%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(110,243,214,.07) 0%, transparent 65%)', bottom: '5%', left: '5%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 28px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 800 }}>
          {/* Badge */}
          <div className="a0" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(13,206,218,.3)', background: 'rgba(13,206,218,.08)', fontSize: 11, fontWeight: 600, letterSpacing: '.06em', color: 'var(--accent)', marginBottom: 32, textTransform: 'uppercase', fontFamily: 'JetBrains Mono,monospace' }}>
            <span className="news-dot" style={{ marginTop: 0 }} />
            DAU, Gandhinagar · Biomedical AI Research
          </div>

          <h1 className="a1 gt" style={{ fontSize: 'clamp(40px,5.8vw,72px)', fontWeight: 800, lineHeight: 1.06, marginBottom: 26, letterSpacing: '-.03em' }}>
            Signal. Machine.<br />
            Intelligence. <span className="gt">Life.</span>
          </h1>

          <p className="a2" style={{ fontSize: 17, color: 'var(--muted)', lineHeight: 1.85, maxWidth: 580, marginBottom: 16 }}>
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>SMILEGROUP</strong> at Dhirubhai Ambani University advances biomedical signal processing, neural rehabilitation, gait analysis, and AI-enabled healthcare — bridging engineering precision with clinical impact.
          </p>

          <p className="a2" style={{ fontSize: 14, color: 'var(--dim)', lineHeight: 1.7, maxWidth: 500, marginBottom: 44, fontFamily: 'JetBrains Mono,monospace' }}>
            Led by Dr. Ankit Vijayvargiya — MSCA Fellow · Senior IEEE Member · MNIT PhD
          </p>

          <div className="a3" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 64 }}>
            <button className="btn btn-p" onClick={() => nav('publications')}>
              View Publications <ArrowIcon />
            </button>
            <button className="btn btn-s" onClick={() => nav('people')}>
              Meet the Team
            </button>
          </div>

          {/* Stats */}
          <div className="a4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, maxWidth: 540 }}>
            {STATS.map(s => (
              <div key={s.l} style={{ textAlign: 'center', padding: '18px 12px', background: 'rgba(255,255,255,.7)', backdropFilter: 'blur(10px)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', boxShadow: '0 2px 12px rgba(13,206,218,.06)' }}>
                <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--accent)', letterSpacing: '-.02em' }}>{s.v}</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3, letterSpacing: '.05em', textTransform: 'uppercase', fontWeight: 600, fontFamily: 'JetBrains Mono,monospace' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ECG decoration */}
      <EcgWave />

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: 110, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: .35 }}>
        <div style={{ fontSize: 10, letterSpacing: '.14em', color: 'var(--muted)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono,monospace' }}>Scroll</div>
        <div style={{ width: 1, height: 36, background: 'linear-gradient(var(--accent),transparent)' }} />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="sec">
        <div className="a0">
          <div className="sec-label">About the Lab</div>
          <h2 className="sec-title">Research Focus</h2>
          <p className="sec-desc">
            SMILEGROUP blends rigorous signal engineering with machine intelligence to solve real healthcare challenges — from wearable rehabilitation devices to clinical AI diagnostics.
          </p>
        </div>

        {/* Quote */}
        <div style={{ background: 'linear-gradient(135deg, rgba(13,206,218,.07), rgba(110,243,214,.04))', border: '1px solid rgba(13,206,218,.2)', borderRadius: 'var(--r)', padding: '28px 32px', marginBottom: 52, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -8, left: 20, fontSize: 80, color: 'var(--accent)', opacity: .12, fontFamily: 'Georgia,serif', lineHeight: 1 }}>"</div>
          <p style={{ fontSize: 16.5, lineHeight: 1.85, color: 'var(--text)', paddingLeft: 8, position: 'relative', zIndex: 1 }}>
            The lab broadly works on biomedical signal processing, machine learning-driven healthcare, and neural rehabilitation robotics. We believe in applying engineering rigour to clinical reality — making AI not just accurate, but interpretable and actionable for care providers.
          </p>
          <p style={{ fontSize: 13, color: 'var(--accent)', marginTop: 14, fontWeight: 600, fontFamily: 'JetBrains Mono,monospace' }}>— Dr. Ankit Vijayvargiya, SMILEGROUP Director</p>
        </div>

        {/* Research areas grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20 }}>
          {RESEARCH_AREAS.map((r, i) => (
            <div key={i} className="card" style={{ padding: '26px 28px' }}>
              <div style={{ fontSize: 30, marginBottom: 14 }}>{r.icon}</div>
              <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, marginBottom: 10, fontWeight: 700, letterSpacing: '-.01em' }}>{r.t}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75 }}>{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section id="news">
      <div className="sec">
        <div className="sec-label">Latest Updates</div>
        <h2 className="sec-title">News &amp; Announcements</h2>
        <p className="sec-desc">Stay up to date with recent publications, awards, team additions, and lab milestones.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {NEWS.map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 20, padding: '22px 0', borderBottom: i < NEWS.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, paddingTop: 5 }}>
                <div className="news-dot" />
                {i < NEWS.length - 1 && <div style={{ width: 1, height: 36, background: 'linear-gradient(var(--border-a),transparent)' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: 'var(--accent)', fontWeight: 500 }}>{n.date}</span>
                  <span className={`tag ${n.type === 'Paper' ? 'tg' : n.type === 'Award' ? 'tn' : n.type === 'Grant' ? 'tb' : 'tm'}`}>{n.type}</span>
                </div>
                <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.65 }}>{n.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PeopleSection() {
  const [tab, setTab] = useState('current');

  return (
    <section id="people" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">The Team</div>
        <h2 className="sec-title">Our People</h2>
        <p className="sec-desc">A group of driven researchers, scholars, and students working at the intersection of biosignals, machine learning, and clinical healthcare.</p>

        {/* PI Card */}
        <div style={{ background: 'linear-gradient(135deg,rgba(13,206,218,.08),rgba(110,243,214,.04))', border: '1px solid rgba(13,206,218,.28)', borderRadius: 'var(--r-lg)', padding: 32, marginBottom: 48, display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Avatar init="AV" size={90} bg="linear-gradient(135deg,#0DCEDA,#0a7a8a)" />
          <div style={{ flex: 1, minWidth: 200 }}>
            <div className="tag tg" style={{ marginBottom: 12 }}>Principal Investigator</div>
            <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 26, fontWeight: 800, marginBottom: 6, letterSpacing: '-.02em' }}>{PEOPLE.pi.name}</h3>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>{PEOPLE.pi.role}</p>
            <p style={{ fontSize: 13, color: 'var(--accent)', marginBottom: 18, fontWeight: 600, fontFamily: 'JetBrains Mono,monospace' }}>{PEOPLE.pi.aff}</p>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, maxWidth: 560, marginBottom: 20 }}>{PEOPLE.pi.bio}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
              {['Senior IEEE Member', 'MSCA Fellow', 'PhD — MNIT Jaipur', 'Khalifa University Visiting Researcher'].map(b => (
                <span key={b} className="tag tb" style={{ fontSize: 10 }}>{b}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <a href={PEOPLE.pi.scholar} target="_blank" rel="noreferrer">
                <button className="btn btn-p" style={{ padding: '8px 18px', fontSize: 13 }}>
                  <ScholarIcon /> Google Scholar
                </button>
              </a>
              <a href={PEOPLE.pi.link} target="_blank" rel="noreferrer">
                <button className="btn btn-s" style={{ padding: '8px 18px', fontSize: 13 }}>
                  <LinkedInIcon /> LinkedIn
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
          {[['current', 'Current Members'], ['collabs', 'Collaborators']].map(([k, l]) => (
            <button key={k} className={`tab ${tab === k ? 'act' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 18 }}>
          {PEOPLE[tab].map((p, i) => (
            <div key={i} className="card" style={{ padding: 24, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                <Avatar init={p.init} size={64} bg={avatarBg(i)} />
              </div>
              <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 6, lineHeight: 1.3, letterSpacing: '-.01em' }}>{p.name}</h4>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4, lineHeight: 1.5 }}>{p.role}</p>
              <p style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, marginBottom: 14, fontFamily: 'JetBrains Mono,monospace' }}>{p.aff}</p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer">
                  <button className="btn-ghost" style={{ fontSize: 12, padding: '5px 10px', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <LinkedInIcon /> Profile
                  </button>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [tab, setTab] = useState('ongoing');

  return (
    <section id="projects">
      <div className="sec">
        <div className="sec-label">Research Projects</div>
        <h2 className="sec-title">Our Projects</h2>
        <p className="sec-desc">Active and completed research spanning neural rehabilitation, sEMG signal analysis, clinical AI, and wearable sensing systems.</p>

        <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
          {[['ongoing', '🔬 Ongoing'], ['past', '✓ Completed']].map(([k, l]) => (
            <button key={k} className={`tab ${tab === k ? 'act' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 20 }}>
          {PROJECTS[tab].map((p, i) => (
            <div key={i} className="card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--accent-d)', border: '1px solid rgba(13,206,218,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  {tab === 'ongoing' ? '🔬' : '✓'}
                </div>
                <span className={`tag ${tab === 'ongoing' ? 'tg' : 'tn'}`}>{tab === 'ongoing' ? 'Active' : 'Completed'}</span>
              </div>
              <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 12, lineHeight: 1.3, letterSpacing: '-.01em' }}>{p.t}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, marginBottom: 18 }}>{p.d}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {p.tags.map(tg => <span key={tg} className="tag tm" style={{ fontSize: 10 }}>{tg}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PublicationsSection() {
  const [filter, setFilter] = useState('all');
  const years = ['all', ...Array.from(new Set(PUBS.map(p => p.y))).sort((a, b) => b - a)];
  const filtered = filter === 'all' ? PUBS : PUBS.filter(p => p.y === +filter);

  return (
    <section id="publications" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">Research Output</div>
        <h2 className="sec-title">Publications</h2>
        <p className="sec-desc">Selected peer-reviewed publications in biomedical engineering, AI/ML, and healthcare technology. 57+ total publications, 765+ citations.</p>

        {/* Year filter */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
          {years.map(y => (
            <button key={y} className={`tab ${filter === String(y) ? 'act' : ''}`} onClick={() => setFilter(String(y))}>
              {y === 'all' ? 'All Years' : y}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map((p, i) => (
            <div key={i} className="pub-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 10 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className={`tag ${rankClass(p.r)}`}>{p.r === 'Journal' ? 'Journal' : p.r === 'Patent' ? 'Patent' : `Rank ${p.r}`}</span>
                  <span className="tag tm">{p.v}</span>
                </div>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: 'var(--muted)', flexShrink: 0 }}>{p.y}</span>
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.65, color: 'var(--text)', marginBottom: p.link ? 14 : 0, fontFamily: 'Figtree,sans-serif' }}>{p.t}</h4>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--accent)', fontWeight: 600, transition: 'opacity .2s' }}
                  onMouseOver={e => e.currentTarget.style.opacity = '.7'} onMouseOut={e => e.currentTarget.style.opacity = '1'}>
                  <ExtIcon /> Read Paper
                </a>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, padding: '14px 20px', background: 'var(--accent-d)', border: '1px solid rgba(13,206,218,.22)', borderRadius: 'var(--r-sm)', display: 'inline-flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
            Showing {filtered.length} of 57+ publications {filter !== 'all' ? `from ${filter}` : '— see Google Scholar for full list'}
          </span>
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  const [tab, setTab] = useState('upcoming');
  const shown = EVENTS.filter(e => tab === 'upcoming' ? e.upcoming : !e.upcoming);

  return (
    <section id="events">
      <div className="sec">
        <div className="sec-label">Events &amp; Activities</div>
        <h2 className="sec-title">Events</h2>
        <p className="sec-desc">Conferences, workshops, talks, fellowships, and research milestones from SMILEGROUP.</p>

        <div style={{ display: 'flex', gap: 8, marginBottom: 40 }}>
          {[['upcoming', 'Upcoming'], ['past', 'Past']].map(([k, l]) => (
            <button key={k} className={`tab ${tab === k ? 'act' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 5, top: 12, bottom: 12, width: 2, background: 'linear-gradient(var(--accent-l),var(--border))', borderRadius: 1 }} />

          {shown.map((e, i) => (
            <div key={i} style={{ display: 'flex', gap: 24, paddingBottom: 36, alignItems: 'flex-start' }}>
              <div style={{ flexShrink: 0, zIndex: 1 }}>
                <div className="tl-dot" />
              </div>
              <div className="card" style={{ flex: 1, padding: '22px 24px' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
                  <span className={`tag ${typeColor(e.type)}`}>{e.type}</span>
                  <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: 'var(--accent)' }}>{e.date}</span>
                  {e.upcoming && <span className="tag tn" style={{ fontSize: 10 }}>Upcoming</span>}
                </div>
                <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 8, letterSpacing: '-.01em' }}>{e.t}</h4>
                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{e.d}</p>
              </div>
            </div>
          ))}

          {shown.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--muted)', fontSize: 15 }}>
              No {tab} events at the moment.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function OpeningsSection() {
  const [open, setOpen] = useState(null);

  return (
    <section id="openings" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">Join the Lab</div>
        <h2 className="sec-title">Open Positions</h2>
        <p className="sec-desc">We're always looking for curious, driven researchers. Whether you're a PhD aspirant, a DAU student, or an industry collaborator — reach out.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {OPENINGS.map((o, i) => (
            <div key={i} className="card" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: 20 }}
                onClick={() => setOpen(open === i ? null : i)}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                      <span className={`tag ${oColor(o.type)}`}>{o.type}</span>
                      <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: 'var(--muted)' }}>Deadline: {o.deadline}</span>
                    </div>
                    <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 18, fontWeight: 700, letterSpacing: '-.01em' }}>{o.t}</h3>
                  </div>
                </div>
                <div style={{ color: 'var(--accent)', transform: open === i ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform .25s', flexShrink: 0 }}>
                  <Icon d="M9 18l6-6-6-6" size={18} />
                </div>
              </div>

              {open === i && (
                <div style={{ padding: '0 28px 28px', animation: 'slidein .2s ease', borderTop: '1px solid var(--border)' }}>
                  <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.8, marginTop: 20, marginBottom: 20 }}>{o.d}</p>
                  <h5 style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 12, fontFamily: 'JetBrains Mono,monospace' }}>Requirements</h5>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {o.req.map((r, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: 'var(--muted)' }}>
                        <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2, fontSize: 12 }}>◆</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <button className="btn btn-p" style={{ marginTop: 24 }}>
                      Apply / Enquire <ArrowIcon />
                    </button>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', msg: '' });
  const [sent, setSent] = useState(false);

  const handle = () => {
    if (!form.name || !form.email || !form.msg) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '', msg: '' });
  };

  return (
    <section id="contact">
      <div className="sec">
        <div className="sec-label">Get in Touch</div>
        <h2 className="sec-title">Contact Us</h2>
        <p className="sec-desc">Interested in collaborating, joining the lab, or learning about our research? We'd love to hear from you.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' }}>
          {/* Info column */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
              {[
                { icon: <MailIcon />, l: 'Email', v: 'ankit_vijayvargiya@dau.ac.in', href: 'mailto:ankit_vijayvargiya@dau.ac.in' },
                { icon: <PhoneIcon />, l: 'Phone', v: '+91-79-68261628', href: 'tel:+917968261628' },
                { icon: <MapIcon />, l: 'Office', v: '#4205, FB-4, DAU, Gandhinagar, Gujarat, India — 382007', href: null },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-d)', border: '1px solid rgba(13,206,218,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700, fontFamily: 'JetBrains Mono,monospace' }}>{c.l}</div>
                    {c.href
                      ? <a href={c.href} style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500, transition: 'color .2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text)'}>{c.v}</a>
                      : <span style={{ fontSize: 14, color: 'var(--text)' }}>{c.v}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: 'linear-gradient(135deg,rgba(13,206,218,.09),rgba(110,243,214,.05))', border: '1px solid rgba(13,206,218,.22)', borderRadius: 'var(--r)', padding: '22px 24px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.1em', fontFamily: 'JetBrains Mono,monospace' }}>Lab Focus</div>
              <p style={{ fontSize: 14, color: 'var(--text)', fontStyle: 'italic', lineHeight: 1.8 }}>
                "Bridging engineering precision with clinical impact — from signal to solution."
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                {['sEMG', 'Gait Analysis', 'Neural Rehab', 'Wearables', 'XAI', 'Human-Robot Interaction'].map(t => (
                  <span key={t} className="tag tm" style={{ fontSize: 10 }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Form column */}
          <div>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '48px 24px', background: 'rgba(13,206,218,.07)', border: '1px solid rgba(13,206,218,.25)', borderRadius: 'var(--r)' }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>✅</div>
                <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Message Sent!</h4>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>We'll get back to you soon.</p>
                <button className="btn btn-s" style={{ marginTop: 20 }} onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: 'JetBrains Mono,monospace' }}>Name *</label>
                    <input className="finput" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: 'JetBrains Mono,monospace' }}>Email *</label>
                    <input className="finput" placeholder="your@email.com" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: 'JetBrains Mono,monospace' }}>Subject</label>
                  <input className="finput" placeholder="Research inquiry, collaboration, admission…" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: 'JetBrains Mono,monospace' }}>Message *</label>
                  <textarea className="finput" placeholder="Tell us about yourself and what you're working on…" value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} style={{ minHeight: 130 }} />
                </div>
                <button className="btn btn-p" onClick={handle} style={{ alignSelf: 'flex-start' }}>
                  Send Message <ArrowIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ nav }) {
  return (
    <footer className="footer">
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 28px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 20, fontWeight: 800, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10, letterSpacing: '-.02em', color: 'rgba(235,255,250,.95)' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: '#fff', fontFamily: 'Syne,sans-serif' }}>S</div>
              SMILEGROUP
            </div>
            <p style={{ fontSize: 14, color: 'rgba(235,255,250,.5)', lineHeight: 1.8, maxWidth: 300, marginBottom: 20 }}>
              Signal, Machine Intelligence &amp; Learning Group — Dhirubhai Ambani University, Gandhinagar. Advancing biomedical AI through rigorous engineering and clinical impact.
            </p>
            <div style={{ fontSize: 12, color: 'rgba(235,255,250,.3)', fontFamily: 'JetBrains Mono,monospace' }}>© {new Date().getFullYear()} SMILEGROUP, DAU. All rights reserved.</div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.12em', color: 'rgba(235,255,250,.4)', marginBottom: 18, fontFamily: 'JetBrains Mono,monospace' }}>Navigate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {NAV.map(n => (
                <button key={n.id} onClick={() => nav(n.id)}
                  style={{ background: 'none', border: 'none', textAlign: 'left', fontSize: 14, color: 'rgba(235,255,250,.5)', cursor: 'pointer', padding: 0, transition: 'color .2s', fontFamily: 'Figtree,sans-serif' }}
                  onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseOut={e => e.currentTarget.style.color = 'rgba(235,255,250,.5)'}>
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.12em', color: 'rgba(235,255,250,.4)', marginBottom: 18, fontFamily: 'JetBrains Mono,monospace' }}>Research Areas</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['sEMG Signal Processing', 'Gait Analysis', 'Neural Rehabilitation', 'Wearable Systems', 'XAI for Healthcare', 'Human-Robot Interaction'].map(t => (
                <span key={t} style={{ fontSize: 13, color: 'rgba(235,255,250,.35)', fontFamily: 'Figtree,sans-serif' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(13,206,218,.12)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: 12, color: 'rgba(235,255,250,.3)', fontFamily: 'JetBrains Mono,monospace' }}>DAU, Gandhinagar, Gujarat, India — 382007</span>
          <a href="https://www.daiict.ac.in/faculty/ankit-vijayvargiya" target="_blank" rel="noreferrer"
            style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
            Faculty Profile <ExtIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ─── Root App ───────────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 30);
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const navTo = id => {
    setActive(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.25 });
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{STYLES}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => navTo('home')}>
          <div className="nav-logo-mark">S</div>
          <span>SMILEGROUP</span>
        </div>
        <ul className="nav-links">
          {NAV.map(n => (
            <li key={n.id}>
              <button className={`nl ${active === n.id ? 'act' : ''}`} onClick={() => navTo(n.id)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMobileOpen(p => !p)}>
          {mobileOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* MOBILE NAV */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {NAV.map(n => (
          <button key={n.id} className={`mnl ${active === n.id ? 'act' : ''}`} onClick={() => navTo(n.id)}>
            {n.label}
          </button>
        ))}
      </div>

      {/* MAIN */}
      <div ref={mainRef} style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
        <HeroSection nav={navTo} />
        <AboutSection />
        <NewsSection />
        <PeopleSection />
        <ProjectsSection />
        <PublicationsSection />
        <EventsSection />
        <OpeningsSection />
        <ContactSection />
        <Footer nav={navTo} />
      </div>
    </>
  );
}