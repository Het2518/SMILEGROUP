import { useState, useEffect, useRef } from "react";

/* ─── Global Styles ─────────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #07080d;
    --surface:  #0b0d16;
    --card:     #0f1120;
    --card-h:   #131628;
    --border:   #181b2e;
    --border-a: #222640;
    --gold:     #c8a84b;
    --gold-l:   #e2c46a;
    --gold-d:   rgba(200,168,75,0.12);
    --blue:     #5b9cf6;
    --blue-d:   rgba(91,156,246,0.12);
    --green:    #4ade80;
    --green-d:  rgba(74,222,128,0.1);
    --red:      #f87171;
    --red-d:    rgba(248,113,113,0.1);
    --text:     #e0ddd4;
    --muted:    #5e6380;
    --dim:      #3a3f58;
    --r:        14px;
    --r-sm:     8px;
    --r-lg:     20px;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; line-height: 1.65; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  h1,h2,h3,h4 { font-family: 'Playfair Display', serif; line-height: 1.15; }
  a { color: inherit; text-decoration: none; }
  button { cursor: pointer; font-family: 'DM Sans', sans-serif; }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border-a); border-radius: 10px; }

  /* ── Grid bg ── */
  .grid-bg {
    background-image:
      linear-gradient(rgba(24,27,46,0.55) 1px, transparent 1px),
      linear-gradient(90deg, rgba(24,27,46,0.55) 1px, transparent 1px);
    background-size: 52px 52px;
  }

  /* ── Animations ── */
  @keyframes fadeUp   { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
  @keyframes fadeIn   { from { opacity:0 } to { opacity:1 } }
  @keyframes shimmer  { 0% { background-position:-200% center } 100% { background-position:200% center } }
  @keyframes glow     { 0%,100% { opacity:.6 } 50% { opacity:1 } }
  @keyframes spin     { from { transform:rotate(0deg) } to { transform:rotate(360deg) } }
  @keyframes slidein  { from { opacity:0; transform:translateX(-20px) } to { opacity:1; transform:translateX(0) } }

  .a0 { animation: fadeUp .65s .00s ease both }
  .a1 { animation: fadeUp .65s .10s ease both }
  .a2 { animation: fadeUp .65s .20s ease both }
  .a3 { animation: fadeUp .65s .32s ease both }
  .a4 { animation: fadeUp .65s .44s ease both }
  .a5 { animation: fadeUp .65s .56s ease both }

  /* ── Card ── */
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--r);
    transition: border-color .25s, transform .25s, box-shadow .25s, background .25s;
  }
  .card:hover {
    border-color: rgba(200,168,75,.35);
    transform: translateY(-4px);
    box-shadow: 0 20px 50px rgba(0,0,0,.45);
    background: var(--card-h);
  }

  /* ── Gradient text ── */
  .gt {
    background: linear-gradient(135deg, #c8a84b 0%, #e8d485 45%, #c8a84b 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 5s linear infinite;
  }

  /* ── Tags ── */
  .tag { display:inline-flex; align-items:center; padding:3px 11px; border-radius:100px; font-size:11px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; }
  .tg { background:var(--gold-d); color:var(--gold); border:1px solid rgba(200,168,75,.22); }
  .tb { background:var(--blue-d); color:var(--blue); border:1px solid rgba(91,156,246,.22); }
  .tn { background:var(--green-d); color:var(--green); border:1px solid rgba(74,222,128,.22); }
  .tr { background:var(--red-d); color:var(--red); border:1px solid rgba(248,113,113,.22); }
  .tm { background:rgba(255,255,255,.04); color:var(--muted); border:1px solid rgba(255,255,255,.07); }

  /* ── Buttons ── */
  .btn { display:inline-flex; align-items:center; gap:8px; padding:11px 26px; border-radius:var(--r-sm); font-weight:600; font-size:14px; border:none; transition:all .2s; letter-spacing:.01em; }
  .btn-p { background:var(--gold); color:#07080d; }
  .btn-p:hover { background:var(--gold-l); transform:translateY(-2px); box-shadow:0 10px 24px rgba(200,168,75,.22); }
  .btn-s { background:transparent; color:var(--text); border:1px solid var(--border-a); }
  .btn-s:hover { border-color:var(--gold); color:var(--gold); background:var(--gold-d); }
  .btn-ghost { background:transparent; border:none; color:var(--muted); padding:8px 14px; font-size:13px; transition:color .2s; }
  .btn-ghost:hover { color:var(--gold); }

  /* ── Section wrapper ── */
  .sec { max-width:1180px; margin:0 auto; padding:96px 28px; }
  .sec-label { font-size:10px; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--gold); margin-bottom:10px; display:flex; align-items:center; gap:10px; }
  .sec-label::before { content:''; width:22px; height:2px; background:var(--gold); border-radius:1px; }
  .sec-title { font-size:46px; font-weight:700; margin-bottom:10px; }
  .sec-desc { color:var(--muted); font-size:16px; line-height:1.75; max-width:540px; margin-bottom:52px; }

  /* ── Nav ── */
  .nav { position:fixed; top:0; left:0; right:0; z-index:200; height:66px; display:flex; align-items:center; justify-content:space-between; padding:0 36px; transition:background .3s, border-bottom .3s, backdrop-filter .3s; }
  .nav.scrolled { background:rgba(7,8,13,.88); backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px); border-bottom:1px solid var(--border); }
  .nav-logo { font-family:'Playfair Display',serif; font-size:21px; font-weight:700; display:flex; align-items:center; gap:10px; cursor:pointer; }
  .nav-logo-mark { width:34px; height:34px; border-radius:8px; background:var(--gold); display:flex; align-items:center; justify-content:center; font-size:15px; font-weight:900; color:#07080d; font-family:'Playfair Display',serif; flex-shrink:0; }
  .nav-links { display:flex; align-items:center; gap:6px; list-style:none; }
  .nl { padding:6px 14px; border-radius:6px; font-size:13.5px; font-weight:500; color:var(--muted); cursor:pointer; transition:all .2s; position:relative; border:none; background:transparent; }
  .nl:hover { color:var(--text); background:rgba(255,255,255,.04); }
  .nl.act { color:var(--gold); }
  .nl.act::after { content:''; position:absolute; bottom:-2px; left:14px; right:14px; height:2px; background:var(--gold); border-radius:1px; }

  /* mobile nav */
  .hamburger { display:none; background:transparent; border:none; color:var(--text); padding:8px; }
  .mobile-nav { display:none; position:fixed; top:66px; left:0; right:0; background:rgba(7,8,13,.97); backdrop-filter:blur(24px); border-bottom:1px solid var(--border); z-index:199; padding:16px; flex-direction:column; gap:4px; animation:fadeIn .2s ease; }
  .mobile-nav.open { display:flex; }
  .mnl { padding:12px 16px; border-radius:8px; font-size:15px; color:var(--muted); cursor:pointer; transition:all .2s; border:none; background:transparent; text-align:left; }
  .mnl:hover { color:var(--text); background:rgba(255,255,255,.04); }
  .mnl.act { color:var(--gold); background:var(--gold-d); }

  /* ── Hero ── */
  .hero { min-height: 100vh; display:flex; align-items:center; position:relative; overflow:hidden; }
  .hero-glow { position:absolute; border-radius:50%; pointer-events:none; }

  /* ── Person avatar ── */
  .avatar { border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'Playfair Display',serif; font-weight:700; flex-shrink:0; border:2px solid rgba(200,168,75,.25); }

  /* ── Pub card ── */
  .pub-card { background:var(--card); border:1px solid var(--border); border-left:3px solid var(--gold); border-radius:var(--r); padding:22px 26px; transition:all .25s; }
  .pub-card:hover { background:var(--card-h); border-left-color:var(--gold-l); transform:translateX(5px); box-shadow:0 12px 36px rgba(0,0,0,.35); }

  /* ── Tab ── */
  .tab { padding:8px 20px; border-radius:100px; font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; border:1px solid transparent; background:transparent; color:var(--muted); }
  .tab:hover { color:var(--text); }
  .tab.act { background:var(--gold-d); border-color:rgba(200,168,75,.28); color:var(--gold); }

  /* ── Timeline ── */
  .tl-dot { width:12px; height:12px; border-radius:50%; background:var(--gold); flex-shrink:0; margin-top:5px; box-shadow:0 0 0 4px rgba(200,168,75,.12); }
  .tl-line { width:2px; background:var(--border); flex:1; border-radius:1px; }

  /* ── Form ── */
  .finput { background:var(--card); border:1px solid var(--border-a); color:var(--text); border-radius:var(--r-sm); padding:12px 16px; font-family:'DM Sans',sans-serif; font-size:14px; width:100%; outline:none; transition:border-color .2s, box-shadow .2s; }
  .finput:focus { border-color:var(--gold); box-shadow:0 0 0 3px rgba(200,168,75,.08); }
  .finput::placeholder { color:var(--dim); }
  textarea.finput { resize:vertical; min-height:120px; }

  /* ── Divider ── */
  .divline { width:100%; height:1px; background:linear-gradient(90deg, transparent, var(--border-a), transparent); margin:16px 0; }

  /* ── Stat card ── */
  .stat-card { background:var(--card); border:1px solid var(--border); border-radius:var(--r); padding:24px 28px; text-align:center; }

  /* ── Noise overlay ── */
  .noise { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); pointer-events:none; }

  /* ── News badge ── */
  .news-dot { width:8px; height:8px; border-radius:50%; background:var(--green); flex-shrink:0; animation:glow 2s ease infinite; box-shadow:0 0 8px var(--green); }

  /* ── Responsive ── */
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

/* ─── Data ───────────────────────────────────────────────────── */
const NAV = [
  { id:'home',label:'Home' }, { id:'about',label:'About' },
  { id:'news',label:'News' }, { id:'people',label:'People' },
  { id:'projects',label:'Projects' }, { id:'publications',label:'Publications' },
  { id:'events',label:'Events' }, { id:'openings',label:'Openings' },
  { id:'contact',label:'Contact' },
];

const STATS = [
  { v:'10+', l:'Publications' }, { v:'7+', l:'Team Members' },
  { v:'5', l:'Collaborators' }, { v:'2015', l:'Founded' },
];

const RESEARCH_AREAS = [
  { icon:'🧠', t:'Natural Language Understanding', d:'Deep investigation of how machines comprehend, reason, and infer meaning from natural language text.' },
  { icon:'🔬', t:'LLM Evaluation', d:'Designing rigorous benchmarks for assessing reasoning and personalization capabilities in large language models.' },
  { icon:'🔗', t:'Neuro-Symbolic Models', d:'Bridging neural networks with symbolic AI for interpretable, robust, and compositional NLU.' },
  { icon:'📝', t:'Personalized Summarization', d:'Novel metrics like EGISES and PerSEval for evaluating user-centric personalized text summarization.' },
  { icon:'📚', t:'Knowledge Graphs', d:'Constructing and querying scholarly knowledge graphs for intelligent recommendation and discovery.' },
  { icon:'🔍', t:'Citation Analysis', d:'Inline citation classification using contextual transformers and time-evolving data augmentation.' },
];

const NEWS = [
  { date:'Mar 2025', text:'Paper accepted at AAAI 2025 (Core Rank A*) — Reviewer Matchmaking benchmarking study.', type:'Paper' },
  { date:'Nov 2024', text:'Two papers accepted at EMNLP 2024 (Core Rank A*) — iCOPERNICUS framework published.', type:'Paper' },
  { date:'Oct 2024', text:'PerSEval paper published in Transactions on Machine Learning Research (TMLR).', type:'Paper' },
  { date:'Aug 2024', text:'Vedant Dave and Shail Patel join KDM Lab as Research Assistants.', type:'Team' },
  { date:'Sep 2023', text:'Two papers accepted at EMNLP 2023 and IEEE RE 2023.', type:'Paper' },
];

const PEOPLE = {
  pi: { name:'Prof. Sourish Dasgupta', role:'Principal Investigator & Asst. Professor', aff:'DA-IICT, Gandhinagar', init:'SD', bio:'Started KDM Lab in 2015. Research in NLU, LLM evaluation, reasoning, personalization, and neuro-symbolic AI. Connects dots across linguistics, economics, and social sciences.', link:'https://www.linkedin.com/in/sourish-at-daiict/', scholar:'https://scholar.google.com/citations?user=gbP78RcAAAAJ' },
  current: [
    { name:'Ankush Chander', role:'Asst. Professor (Teaching)', aff:'DAU, Gandhinagar', init:'AC', link:'https://www.linkedin.com/in/ankush-chander' },
    { name:'Shivam Sonawane', role:'PhD Scholar', aff:'DAU Gandhinagar', init:'SS', link:'https://www.linkedin.com/in/shivam-sonawane-02124b230/' },
    { name:'Parthiv Chatterjee', role:'PhD Scholar', aff:'DAU Gandhinagar', init:'PC', link:'https://www.linkedin.com/in/parthiv-chatterjee-ba4231232' },
    { name:'Vedant Dave', role:'Research Asst. · PG Student', aff:'DAU Gandhinagar', init:'VD', link:'https://www.linkedin.com/in/vedant-dave743/' },
    { name:'Shail Patel', role:'Research Asst. · UG Student', aff:'DAU Gandhinagar', init:'SP', link:'https://www.linkedin.com/in/shail-patel-058200284/' },
    { name:'Divyakumar Tandel', role:'Research Asst. · UG Student', aff:'DAU Gandhinagar', init:'DT', link:'https://www.linkedin.com/in/divyakumar-tandel/' },
    { name:'Asish Joel', role:'Research Asst. · UG Student', aff:'DAU Gandhinagar', init:'AJ', link:'https://www.linkedin.com/in/asishjoel/' },
  ],
  collabs: [
    { name:'Prof. Tanmoy Chakraborty', role:'Professor', aff:'IIT Delhi', init:'TC', link:'https://www.tanmoychak.com' },
    { name:'Prof. Rachit Chhaya', role:'Professor', aff:'DAU Gandhinagar', init:'RC', link:'' },
    { name:'Prof. Chirag Agarwal', role:'Asst. Professor', aff:'University of Virginia', init:'CA', link:'' },
    { name:'Prof. Saurabh Tiwari', role:'Professor', aff:'DAU Gandhinagar', init:'ST', link:'' },
    { name:'Prof. Tirthankar Ghosal', role:'Staff Scientist', aff:'ORNL, DOE', init:'TG', link:'' },
  ],
};

const PUBS = [
  { t:'Are Key Phrases All that Reviewers Care About? A Comprehensive Benchmarking of Reviewer Matchmaking Systems!', v:'AAAI 2025', r:'A*', y:2025, link:'' },
  { t:'PerSEval: Assessing Personalization in Text Summarizers', v:'TMLR 2024', r:'Journal', y:2024, link:'https://arxiv.org/pdf/2407.00453' },
  { t:'Are Large Language Models In-Context Personalized Summarizers? Get an iCOPERNICUS Test Done!', v:'EMNLP 2024', r:'A*', y:2024, link:'https://arxiv.org/pdf/2410.00149' },
  { t:'Accuracy is not enough: Evaluating Personalization in Summarizers', v:'EMNLP 2023', r:'A*', y:2023, link:'https://aclanthology.org/2023.findings-emnlp.169.pdf' },
  { t:'AutoReco: A Tool for Recommending Requirements for their Non-Conformance with Requirement Templates', v:'IEEE RE 2023', r:'A', y:2023, link:'https://doi.org/10.1109/re57278.2023.00054' },
  { t:'Inline Citation Classification Using Peripheral Context and Time-Evolving Augmentation', v:'PAKDD 2023', r:'B', y:2023, link:'https://doi.org/10.1007/978-3-031-33383-5_1' },
  { t:'Improving Access to Science for Social Good', v:'ECML-PKDD 2019', r:'A', y:2019, link:'https://doi.org/10.1007/978-3-030-43823-4_52' },
];

const PROJECTS = {
  ongoing: [
    { t:'LLM Personalization Evaluation', d:'Developing novel frameworks (iCOPERNICUS, PerSEval) to rigorously evaluate how well LLMs personalize text summarization based on user profiles and reading histories.', tags:['LLM','Personalization','Evaluation'] },
    { t:'Reviewer Matchmaking Systems', d:'Comprehensive benchmarking of key-phrase extraction vs. document-representation models for automated academic reviewer assignment, with novel correlation-based evaluation.', tags:['IR','Academic AI','Benchmarking'] },
    { t:'Neuro-Symbolic NLU', d:'Exploring hybrid neuro-symbolic approaches for interpretable natural language understanding, combining neural power with structured reasoning capabilities.', tags:['Neuro-Symbolic','Reasoning','NLU'] },
  ],
  past: [
    { t:'Inline Citation Classification', d:'Built the 3Cext dataset and PeriCite transformer model for inline citation classification using peripheral context, domain knowledge, and time-evolving augmentation.', tags:['Citation','NLP','Deep Learning'] },
    { t:'Social Good Science Discovery', d:'Knowledge graph embedding-based recommendation system connecting scientific research results with students and organizations working on social good initiatives.', tags:['Knowledge Graph','KGE','Recommendation'] },
  ],
};

const EVENTS = [
  { date:'Jun 2025', t:'KDM Lab Summer Research Workshop', d:'Hosting a summer workshop on NLP research methodologies for undergraduate students at DA-IICT.', type:'Workshop', upcoming:true },
  { date:'Apr 2025', t:'Guest Lecture: LLM Evaluation', d:'Prof. Dasgupta delivering a guest lecture on evaluating reasoning in LLMs at IIT Delhi.', type:'Talk', upcoming:true },
  { date:'Mar 2025', t:'AAAI 2025 Presentation', d:'Presenting "Reviewer Matchmaking Systems" benchmarking paper at AAAI 2025, Philadelphia, USA.', type:'Conference', upcoming:false },
  { date:'Nov 2024', t:'EMNLP 2024', d:'iCOPERNICUS paper presented at Empirical Methods in NLP (EMNLP 2024), Miami, USA.', type:'Conference', upcoming:false },
  { date:'Jul 2023', t:'PAKDD 2023 Presentation', d:'PeriCite paper on inline citation classification presented at PAKDD 2023.', type:'Conference', upcoming:false },
];

const OPENINGS = [
  { t:'PhD Scholar — NLU & LLM Evaluation', type:'PhD', deadline:'Rolling', d:'Seeking motivated PhD students with strong ML/NLP foundations to work on LLM evaluation, personalization, and neuro-symbolic AI.', req:['Strong ML/DL fundamentals','Proficiency in Python & PyTorch','Prior NLP or NLU coursework/projects','Strong communication & writing skills'] },
  { t:'Research Assistant — UG / PG Student', type:'RA', deadline:'Rolling', d:'DA-IICT undergrad and postgrad students can join as Research Assistants on any of our active NLP/LLM projects. Great for learning research skills.', req:['Currently enrolled at DA-IICT','Interest in AI/NLP','Minimum 10 hrs/week commitment','Willingness to read research papers'] },
  { t:'Visiting Researcher / Collaborator', type:'Collab', deadline:'Open', d:'We welcome collaborations with faculty and researchers from other institutions on topics aligned with our NLU, LLM evaluation, or neuro-symbolic AI work.', req:['Active researcher in NLP/AI/ML','Clear and scoped collaboration proposal','Institutional affiliation preferred'] },
];

/* ─── Helper components ──────────────────────────────────────── */
const Icon = ({ d, size=16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d}/>
  </svg>
);

const ArrowIcon = () => <Icon d="M7 17L17 7M17 7H7M17 7v10" size={13}/>;
const ExtIcon = () => <Icon d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" size={12}/>;
const MenuIcon = () => <Icon d="M3 12h18M3 6h18M3 18h18" size={22}/>;
const XIcon = () => <Icon d="M18 6L6 18M6 6l12 12" size={22}/>;
const MailIcon = () => <Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" size={16}/>;
const MapIcon = () => <Icon d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" size={16}/>;
const ScholarIcon = () => <Icon d="M22 10v6M2 10l10-5 10 5-10 5z" size={14}/>;
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const rankClass = r => r==='A*'?'tg': r==='A'?'tb': r==='Journal'?'tn': 'tm';
const typeColor  = t => t==='Workshop'?'tg': t==='Talk'?'tb': t==='Conference'?'tn': 'tm';
const oColor     = t => t==='PhD'?'tg': t==='RA'?'tb': 'tn';

const Avatar = ({ init, size=60, bg='linear-gradient(135deg,#c8a84b,#7a5e1a)' }) => (
  <div className="avatar" style={{ width:size, height:size, fontSize:size*0.33, background:bg, color:'#07080d' }}>
    {init}
  </div>
);

const avatarBg = i => [
  'linear-gradient(135deg,#c8a84b,#7a5e1a)',
  'linear-gradient(135deg,#5b9cf6,#2563eb)',
  'linear-gradient(135deg,#4ade80,#16a34a)',
  'linear-gradient(135deg,#f472b6,#be185d)',
  'linear-gradient(135deg,#fb923c,#c2410c)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
  'linear-gradient(135deg,#38bdf8,#0369a1)',
][i % 7];

/* ─── Section Components ─────────────────────────────────────── */

function HeroSection({ nav }) {
  return (
    <section id="home" className="hero grid-bg" style={{ paddingTop:66 }}>
      {/* Ambient glows */}
      <div style={{ position:'absolute', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(200,168,75,.06) 0%, transparent 70%)', top:'10%', left:'10%', pointerEvents:'none' }}/>
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(91,156,246,.05) 0%, transparent 70%)', bottom:'10%', right:'10%', pointerEvents:'none' }}/>

      <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 28px', width:'100%' }}>
        <div style={{ maxWidth:780 }}>
          {/* Badge */}
          <div className="a0" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 14px', borderRadius:100, border:'1px solid rgba(200,168,75,.22)', background:'rgba(200,168,75,.06)', fontSize:12, fontWeight:600, letterSpacing:'.04em', color:'var(--gold)', marginBottom:32, textTransform:'uppercase' }}>
            <span className="news-dot" style={{ marginTop:0 }}/>
            DA-IICT, Gandhinagar · Est. 2015
          </div>

          <h1 className="a1" style={{ fontSize:'clamp(38px,5.5vw,70px)', fontWeight:900, lineHeight:1.08, marginBottom:24 }}>
            Knowledge<br/>
            Discovery &amp; <span className="gt">Management</span><br/>
            Lab
          </h1>

          <p className="a2" style={{ fontSize:17, color:'var(--muted)', lineHeight:1.8, maxWidth:560, marginBottom:40 }}>
            Advancing natural language understanding through rigorous LLM evaluation, neuro-symbolic models, and personalized AI. We connect the dots across linguistics, economics, and social science.
          </p>

          <div className="a3" style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:64 }}>
            <button className="btn btn-p" onClick={() => nav('publications')}>
              View Publications <ArrowIcon/>
            </button>
            <button className="btn btn-s" onClick={() => nav('people')}>
              Meet the Team
            </button>
          </div>

          {/* Stats */}
          <div className="a4" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, maxWidth:520 }}>
            {STATS.map(s => (
              <div key={s.l} style={{ textAlign:'center', padding:'16px 12px', background:'rgba(255,255,255,.025)', borderRadius:'var(--r-sm)', border:'1px solid var(--border)' }}>
                <div style={{ fontFamily:'Playfair Display,serif', fontSize:28, fontWeight:700, color:'var(--gold)' }}>{s.v}</div>
                <div style={{ fontSize:11, color:'var(--muted)', marginTop:2, letterSpacing:'.04em', textTransform:'uppercase', fontWeight:500 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, opacity:.4 }}>
        <div style={{ fontSize:11, letterSpacing:'.1em', color:'var(--muted)', textTransform:'uppercase' }}>Scroll</div>
        <div style={{ width:1, height:40, background:'linear-gradient(var(--gold),transparent)' }}/>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
      <div className="sec">
        <div className="a0">
          <div className="sec-label">About the Lab</div>
          <h2 className="sec-title">Research Focus</h2>
          <p className="sec-desc">
            KDM Lab emphasizes lateral thinking and problem-solving that connects dots across disciplines. Our motto: <em style={{ color:'var(--gold)', fontStyle:'italic' }}>"Don't bring the baggage and boredom of specific schools of thought!"</em>
          </p>
        </div>

        {/* Quote */}
        <div style={{ background:'linear-gradient(135deg, rgba(200,168,75,.07), rgba(200,168,75,.02))', border:'1px solid rgba(200,168,75,.18)', borderRadius:'var(--r)', padding:'28px 32px', marginBottom:52, position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:-10, left:20, fontSize:80, color:'var(--gold)', opacity:.15, fontFamily:'Georgia,serif', lineHeight:1 }}>"</div>
          <p style={{ fontSize:17, lineHeight:1.8, color:'var(--text)', paddingLeft:8, position:'relative', zIndex:1 }}>
            The lab broadly works on natural language understanding (NLU) and the evaluation of state-of-the-art large language models (LLMs) w.r.t. their reasoning and personalization capabilities. We love designing theoretical frameworks and experimental setups for LLM evaluation.
          </p>
          <p style={{ fontSize:13, color:'var(--gold)', marginTop:12, fontWeight:600 }}>— Prof. Sourish Dasgupta, Lab Director</p>
        </div>

        {/* Research areas grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:20 }}>
          {RESEARCH_AREAS.map((r, i) => (
            <div key={i} className="card" style={{ padding:'24px 26px' }}>
              <div style={{ fontSize:32, marginBottom:14 }}>{r.icon}</div>
              <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:18, marginBottom:10, fontWeight:600 }}>{r.t}</h3>
              <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7 }}>{r.d}</p>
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
        <p className="sec-desc">Stay up to date with recent publications, team additions, and lab milestones.</p>

        <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
          {NEWS.map((n, i) => (
            <div key={i} style={{ display:'flex', gap:20, padding:'22px 0', borderBottom: i<NEWS.length-1 ? '1px solid var(--border)' : 'none', alignItems:'flex-start' }}>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, paddingTop:4 }}>
                <div className="news-dot" style={{ marginTop:0 }}/>
                {i < NEWS.length-1 && <div style={{ width:1, height:40, background:'var(--border)' }}/>}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:8, flexWrap:'wrap' }}>
                  <span style={{ fontFamily:'DM Mono,monospace', fontSize:12, color:'var(--gold)', fontWeight:500 }}>{n.date}</span>
                  <span className={`tag ${n.type==='Paper'?'tg':'tb'}`}>{n.type}</span>
                </div>
                <p style={{ fontSize:15, color:'var(--text)', lineHeight:1.65 }}>{n.text}</p>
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
    <section id="people" style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">The Team</div>
        <h2 className="sec-title">Our People</h2>
        <p className="sec-desc">A diverse group of researchers, scholars, and students working at the frontier of natural language AI.</p>

        {/* PI Card */}
        <div style={{ background:'linear-gradient(135deg,rgba(200,168,75,.08),rgba(200,168,75,.02))', border:'1px solid rgba(200,168,75,.25)', borderRadius:'var(--r-lg)', padding:32, marginBottom:48, display:'flex', gap:28, flexWrap:'wrap', alignItems:'flex-start' }}>
          <Avatar init="SD" size={88} bg="linear-gradient(135deg,#c8a84b,#7a5e1a)"/>
          <div style={{ flex:1, minWidth:200 }}>
            <div className="tag tg" style={{ marginBottom:12 }}>Principal Investigator</div>
            <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:26, fontWeight:700, marginBottom:6 }}>{PEOPLE.pi.name}</h3>
            <p style={{ fontSize:13, color:'var(--muted)', marginBottom:6 }}>{PEOPLE.pi.role}</p>
            <p style={{ fontSize:13, color:'var(--gold)', marginBottom:16, fontWeight:500 }}>{PEOPLE.pi.aff}</p>
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, maxWidth:540, marginBottom:20 }}>{PEOPLE.pi.bio}</p>
            <div style={{ display:'flex', gap:10 }}>
              <a href={PEOPLE.pi.scholar} target="_blank" rel="noreferrer">
                <button className="btn btn-p" style={{ padding:'8px 18px', fontSize:13 }}>
                  <ScholarIcon/> Google Scholar
                </button>
              </a>
              <a href={PEOPLE.pi.link} target="_blank" rel="noreferrer">
                <button className="btn btn-s" style={{ padding:'8px 18px', fontSize:13 }}>
                  <LinkedInIcon/> LinkedIn
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', gap:8, marginBottom:32 }}>
          {[['current','Current Members'],['collabs','Collaborators']].map(([k,l]) => (
            <button key={k} className={`tab ${tab===k?'act':''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))', gap:18 }}>
          {PEOPLE[tab].map((p, i) => (
            <div key={i} className="card" style={{ padding:24, textAlign:'center' }}>
              <Avatar init={p.init} size={64} bg={avatarBg(i)} style={{ margin:'0 auto 16px' }}/>
              <div style={{ marginBottom:10 }}/>
              <h4 style={{ fontFamily:'Playfair Display,serif', fontSize:15, fontWeight:600, marginBottom:6, lineHeight:1.3 }}>{p.name}</h4>
              <p style={{ fontSize:12, color:'var(--muted)', marginBottom:4, lineHeight:1.5 }}>{p.role}</p>
              <p style={{ fontSize:12, color:'var(--gold)', fontWeight:500, marginBottom:14 }}>{p.aff}</p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer">
                  <button className="btn-ghost" style={{ fontSize:12, padding:'5px 10px', display:'inline-flex', alignItems:'center', gap:5 }}>
                    <LinkedInIcon/> Profile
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
        <p className="sec-desc">Active and completed research projects spanning LLM evaluation, citation analysis, and knowledge discovery.</p>

        <div style={{ display:'flex', gap:8, marginBottom:36 }}>
          {[['ongoing','🔬 Ongoing'],['past','✓ Completed']].map(([k,l]) => (
            <button key={k} className={`tab ${tab===k?'act':''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:20 }}>
          {PROJECTS[tab].map((p, i) => (
            <div key={i} className="card" style={{ padding:28 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16 }}>
                <div style={{ width:40, height:40, borderRadius:10, background:'var(--gold-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>
                  {tab==='ongoing'?'🔬':'✓'}
                </div>
                <span className={`tag ${tab==='ongoing'?'tn':'tm'}`}>{tab==='ongoing'?'Active':'Completed'}</span>
              </div>
              <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:18, fontWeight:600, marginBottom:12, lineHeight:1.3 }}>{p.t}</h3>
              <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.7, marginBottom:18 }}>{p.d}</p>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {p.tags.map(tg => <span key={tg} className="tag tm" style={{ fontSize:10 }}>{tg}</span>)}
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
  const years = ['all', ...Array.from(new Set(PUBS.map(p=>p.y))).sort((a,b)=>b-a)];
  const filtered = filter==='all' ? PUBS : PUBS.filter(p=>p.y===+filter);

  return (
    <section id="publications" style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">Research Output</div>
        <h2 className="sec-title">Publications</h2>
        <p className="sec-desc">Peer-reviewed publications at top-tier venues in NLP, ML, and AI. Core ICORE rankings shown.</p>

        {/* Year filter */}
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:36 }}>
          {years.map(y => (
            <button key={y} className={`tab ${filter===String(y)?'act':''}`} onClick={() => setFilter(String(y))}>
              {y==='all'?'All Years':y}
            </button>
          ))}
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {filtered.map((p, i) => (
            <div key={i} className="pub-card">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:16, flexWrap:'wrap', marginBottom:10 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
                  <span className={`tag ${rankClass(p.r)}`}>
                    {p.r==='Journal'?'Journal':`Core ${p.r}`}
                  </span>
                  <span className="tag tm">{p.v}</span>
                </div>
                <span style={{ fontFamily:'DM Mono,monospace', fontSize:11, color:'var(--muted)', flexShrink:0 }}>{p.y}</span>
              </div>
              <h4 style={{ fontFamily:'DM Sans,sans-serif', fontSize:15, fontWeight:500, lineHeight:1.6, color:'var(--text)', marginBottom: p.link?14:0 }}>{p.t}</h4>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:12, color:'var(--gold)', fontWeight:600, transition:'opacity .2s' }}
                   onMouseOver={e=>e.currentTarget.style.opacity='.7'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
                  <ExtIcon/> Read Paper
                </a>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop:24, padding:'16px 20px', background:'var(--gold-d)', border:'1px solid rgba(200,168,75,.18)', borderRadius:'var(--r-sm)', display:'inline-flex', gap:10, alignItems:'center' }}>
          <span style={{ fontSize:13, color:'var(--gold)', fontWeight:500 }}>
            Showing {filtered.length} publication{filtered.length!==1?'s':''} {filter!=='all'?`from ${filter}`:'across all years'}
          </span>
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  const [tab, setTab] = useState('upcoming');
  const shown = EVENTS.filter(e => tab==='upcoming' ? e.upcoming : !e.upcoming);

  return (
    <section id="events">
      <div className="sec">
        <div className="sec-label">Events &amp; Activities</div>
        <h2 className="sec-title">Events</h2>
        <p className="sec-desc">Conferences, workshops, talks, and seminars from KDM Lab members.</p>

        <div style={{ display:'flex', gap:8, marginBottom:40 }}>
          {[['upcoming','Upcoming'],['past','Past']].map(([k,l]) => (
            <button key={k} className={`tab ${tab===k?'act':''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:0, position:'relative' }}>
          {/* vertical line */}
          <div style={{ position:'absolute', left:5, top:12, bottom:12, width:2, background:'var(--border)', borderRadius:1 }}/>

          {shown.map((e, i) => (
            <div key={i} style={{ display:'flex', gap:24, paddingBottom:36, paddingLeft:0, alignItems:'flex-start' }}>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:0, flexShrink:0, zIndex:1 }}>
                <div className="tl-dot"/>
              </div>
              <div className="card" style={{ flex:1, padding:'22px 24px' }}>
                <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap', marginBottom:10 }}>
                  <span className={`tag ${typeColor(e.type)}`}>{e.type}</span>
                  <span style={{ fontFamily:'DM Mono,monospace', fontSize:11, color:'var(--gold)' }}>{e.date}</span>
                  {e.upcoming && <span className="tag tn" style={{ fontSize:10 }}>Upcoming</span>}
                </div>
                <h4 style={{ fontFamily:'Playfair Display,serif', fontSize:17, fontWeight:600, marginBottom:8 }}>{e.t}</h4>
                <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.65 }}>{e.d}</p>
              </div>
            </div>
          ))}

          {shown.length === 0 && (
            <div style={{ textAlign:'center', padding:'48px 0', color:'var(--muted)', fontSize:15 }}>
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
    <section id="openings" style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
      <div className="sec">
        <div className="sec-label">Join the Lab</div>
        <h2 className="sec-title">Open Positions</h2>
        <p className="sec-desc">We're always looking for curious, motivated researchers. Whether you're a PhD aspirant, student, or established researcher — reach out.</p>

        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {OPENINGS.map((o, i) => (
            <div key={i} className="card" style={{ overflow:'hidden' }}>
              <div style={{ padding:'24px 28px', display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer', gap:20 }}
                   onClick={() => setOpen(open===i?null:i)}>
                <div style={{ display:'flex', gap:16, alignItems:'center', flexWrap:'wrap' }}>
                  <div>
                    <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:8, flexWrap:'wrap' }}>
                      <span className={`tag ${oColor(o.type)}`}>{o.type}</span>
                      <span style={{ fontFamily:'DM Mono,monospace', fontSize:11, color:'var(--muted)' }}>Deadline: {o.deadline}</span>
                    </div>
                    <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:18, fontWeight:600 }}>{o.t}</h3>
                  </div>
                </div>
                <div style={{ color:'var(--gold)', transform: open===i?'rotate(90deg)':'rotate(0deg)', transition:'transform .25s', flexShrink:0 }}>
                  <Icon d="M9 18l6-6-6-6" size={18}/>
                </div>
              </div>

              {open===i && (
                <div style={{ padding:'0 28px 28px', animation:'slideIn .2s ease', borderTop:'1px solid var(--border)' }}>
                  <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.75, marginTop:20, marginBottom:20 }}>{o.d}</p>
                  <h5 style={{ fontSize:12, fontWeight:600, color:'var(--text)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:12 }}>Requirements</h5>
                  <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8 }}>
                    {o.req.map((r,j) => (
                      <li key={j} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:14, color:'var(--muted)' }}>
                        <span style={{ color:'var(--gold)', flexShrink:0, marginTop:2 }}>◆</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <button className="btn btn-p" style={{ marginTop:24 }}>
                      Apply / Enquire <ArrowIcon/>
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
  const [form, setForm] = useState({ name:'', email:'', subject:'', msg:'' });
  const [sent, setSent] = useState(false);

  const handle = () => {
    if (!form.name || !form.email || !form.msg) return;
    setSent(true);
    setForm({ name:'', email:'', subject:'', msg:'' });
  };

  return (
    <section id="contact">
      <div className="sec">
        <div className="sec-label">Get in Touch</div>
        <h2 className="sec-title">Contact Us</h2>
        <p className="sec-desc">Interested in collaborating, joining the lab, or learning more about our research? We'd love to hear from you.</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'start' }}>
          {/* Info column */}
          <div>
            <div style={{ display:'flex', flexDirection:'column', gap:20, marginBottom:40 }}>
              {[
                { icon:<MailIcon/>, l:'Email', v:'sourish_dasgupta@daiict.ac.in', href:'mailto:sourish_dasgupta@daiict.ac.in' },
                { icon:<MapIcon/>, l:'Address', v:'DA-IICT, Gandhinagar, Gujarat, India — 382007', href:null },
              ].map((c,i) => (
                <div key={i} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:'var(--gold-d)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gold)', flexShrink:0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize:12, color:'var(--muted)', marginBottom:3, textTransform:'uppercase', letterSpacing:'.06em', fontWeight:600 }}>{c.l}</div>
                    {c.href
                      ? <a href={c.href} style={{ fontSize:14, color:'var(--text)', fontWeight:500 }}>{c.v}</a>
                      : <span style={{ fontSize:14, color:'var(--text)' }}>{c.v}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background:'var(--gold-d)', border:'1px solid rgba(200,168,75,.2)', borderRadius:'var(--r)', padding:'22px 24px' }}>
              <div style={{ fontSize:13, fontWeight:700, color:'var(--gold)', marginBottom:10, textTransform:'uppercase', letterSpacing:'.06em' }}>Our Motto</div>
              <p style={{ fontSize:15, color:'var(--text)', fontStyle:'italic', lineHeight:1.7 }}>
                "Don't bring the baggage and boredom of specific schools of thought!"
              </p>
            </div>
          </div>

          {/* Form column */}
          <div>
            {sent ? (
              <div style={{ textAlign:'center', padding:'48px 24px', background:'var(--green-d)', border:'1px solid rgba(74,222,128,.2)', borderRadius:'var(--r)' }}>
                <div style={{ fontSize:36, marginBottom:16 }}>✅</div>
                <h4 style={{ fontFamily:'Playfair Display,serif', fontSize:20, marginBottom:8 }}>Message Sent!</h4>
                <p style={{ color:'var(--muted)', fontSize:14 }}>We'll get back to you soon.</p>
                <button className="btn btn-s" style={{ marginTop:20 }} onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div>
                    <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:6, fontWeight:600, textTransform:'uppercase', letterSpacing:'.06em' }}>Name *</label>
                    <input className="finput" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name:e.target.value})}/>
                  </div>
                  <div>
                    <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:6, fontWeight:600, textTransform:'uppercase', letterSpacing:'.06em' }}>Email *</label>
                    <input className="finput" placeholder="your@email.com" type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:6, fontWeight:600, textTransform:'uppercase', letterSpacing:'.06em' }}>Subject</label>
                  <input className="finput" placeholder="Research inquiry, collaboration…" value={form.subject} onChange={e => setForm({...form, subject:e.target.value})}/>
                </div>
                <div>
                  <label style={{ fontSize:12, color:'var(--muted)', display:'block', marginBottom:6, fontWeight:600, textTransform:'uppercase', letterSpacing:'.06em' }}>Message *</label>
                  <textarea className="finput" placeholder="Tell us about yourself and what you're interested in…" value={form.msg} onChange={e => setForm({...form, msg:e.target.value})} style={{ minHeight:130 }}/>
                </div>
                <button className="btn btn-p" onClick={handle} style={{ alignSelf:'flex-start' }}>
                  Send Message <ArrowIcon/>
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
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'48px 28px 32px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:48, marginBottom:48 }}>
          <div>
            <div style={{ fontFamily:'Playfair Display,serif', fontSize:20, fontWeight:700, marginBottom:12, display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:30, height:30, borderRadius:7, background:'var(--gold)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:900, color:'#07080d', fontFamily:'Playfair Display,serif' }}>K</div>
              KDM Lab
            </div>
            <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.75, maxWidth:300, marginBottom:20 }}>
              Knowledge Discovery &amp; Management Lab at DA-IICT, Gandhinagar. Advancing NLU through rigorous AI research since 2015.
            </p>
            <div style={{ fontSize:12, color:'var(--dim)' }}>© {new Date().getFullYear()} KDM Lab, DA-IICT. All rights reserved.</div>
          </div>

          <div>
            <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:18 }}>Navigate</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {NAV.map(n => (
                <button key={n.id} onClick={() => nav(n.id)}
                  style={{ background:'none', border:'none', textAlign:'left', fontSize:14, color:'var(--muted)', cursor:'pointer', padding:0, transition:'color .2s' }}
                  onMouseOver={e=>e.currentTarget.style.color='var(--gold)'}
                  onMouseOut={e=>e.currentTarget.style.color='var(--muted)'}>
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:18 }}>Research</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {['NLU','LLM Evaluation','Neuro-Symbolic AI','Personalized Summarization','Knowledge Graphs','Citation Analysis'].map(t => (
                <span key={t} style={{ fontSize:13, color:'var(--dim)' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop:'1px solid var(--border)', paddingTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
          <span style={{ fontSize:12, color:'var(--dim)' }}>DA-IICT, Gandhinagar, Gujarat, India — 382007</span>
          <a href="https://www.daiict.ac.in" target="_blank" rel="noreferrer" style={{ fontSize:12, color:'var(--gold)', fontWeight:600, display:'flex', alignItems:'center', gap:5 }}>
            DA-IICT Website <ExtIcon/>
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
    if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  };

  // Intersection observer for active section
  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.3 });
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{STYLES}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled?'scrolled':''}`}>
        <div className="nav-logo" onClick={() => navTo('home')}>
          <div className="nav-logo-mark">K</div>
          <span>KDM Lab</span>
        </div>
        <ul className="nav-links">
          {NAV.map(n => (
            <li key={n.id}>
              <button className={`nl ${active===n.id?'act':''}`} onClick={() => navTo(n.id)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMobileOpen(p=>!p)}>
          {mobileOpen ? <XIcon/> : <MenuIcon/>}
        </button>
      </nav>

      {/* MOBILE NAV */}
      <div className={`mobile-nav ${mobileOpen?'open':''}`}>
        {NAV.map(n => (
          <button key={n.id} className={`mnl ${active===n.id?'act':''}`} onClick={() => navTo(n.id)}>
            {n.label}
          </button>
        ))}
      </div>

      {/* MAIN SCROLL CONTAINER */}
      <div ref={mainRef} style={{ height:'100vh', overflowY:'auto', overflowX:'hidden' }}>
        <HeroSection nav={navTo}/>
        <AboutSection/>
        <NewsSection/>
        <PeopleSection/>
        <ProjectsSection/>
        <PublicationsSection/>
        <EventsSection/>
        <OpeningsSection/>
        <ContactSection/>
        <Footer nav={navTo}/>
      </div>
    </>
  );
}
