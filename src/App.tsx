import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronRight,
  Code2,
  Download,
  FileText,
  Globe2,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPinned,
  Menu,
  Pause,
  Phone,
  Play,
  RotateCcw,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';

type Pointer = { x: number; y: number };
type Tilt = { x: number; y: number };
type Project = {
  number: string;
  type: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  className: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  workflow: string[];
  innovation: string;
  results: { value: string; label: string }[];
  resultNote?: string;
  future: string;
};

const projects: Project[] = [
  {
    number: '01',
    type: 'AI / NUTRITION INTELLIGENCE',
    title: 'NutriVision',
    subtitle: 'AI-Powered Smart Nutrition and Diet Management Platform',
    description: 'A thoughtful nutrition companion that turns a meal photo, a kitchen shelf, or a health goal into a clearer path forward.',
    tags: ['HTML5', 'Tailwind CSS', 'Vision API', 'Firestore', 'LLMs'],
    className: 'project-cream',
    overview: 'NutriVision simplifies diet tracking through computer vision, personalized recommendations, and small moments of motivation that make healthy habits easier to keep.',
    problem: 'Nutrition tracking often asks people to do too much manual work before they can understand what is on their plate.',
    solution: 'Food recognition, manual logging, meal planning, kitchen-aware recipes, and an AI health chatbot meet in one approachable platform.',
    features: ['AI food recognition from uploaded images', 'Calorie and macronutrient targets based on user goals', 'Smart Kitchen recipes from available ingredients', 'Weekly meal planning and AI health assistance', 'Challenges, streaks, and hybrid food logging'],
    workflow: ['Capture a meal', 'Recognize ingredients', 'Understand nutrition', 'Plan the next choice'],
    innovation: 'The platform connects automated food recognition with manual control, then adds planning and gamification so insight can become a daily habit.',
    results: [],
    future: 'Expand nutrition context, make recommendations more personal, and deepen the conversation between the user and the health assistant.',
  },
  {
    number: '02',
    type: 'CLIMATE / GEOSPATIAL INTELLIGENCE',
    title: 'TideTrace AI',
    subtitle: 'Source-to-Sea Marine Litter Detection, Drift Tracing and Cleanup Decision Support for the Indian Coast',
    description: 'An environmental monitoring system that connects detection, source tracing, drift forecasting, and cleanup decisions along the Indian coastline.',
    tags: ['Python', 'YOLO11n', 'MariNeXt', 'FastAPI', 'React', 'GIS'],
    className: 'project-silver',
    overview: 'TideTrace AI helps coastal teams move from “where is the litter?” to “where did it come from, where could it go, and what should we do next?”',
    problem: 'Marine litter response is difficult when detection, ocean movement, ecological risk, and cleanup planning live in separate views.',
    solution: 'Computer vision, Sentinel-2 imagery, drift simulation, geospatial risk assessment, interactive maps, and reports work together as a decision-support workflow.',
    features: ['YOLO11n coastal and underwater litter detection', 'Sentinel-2 and MariNeXt satellite monitoring', '48-hour backward source tracing with 100 particles', '72-hour forward landing forecast', 'GIS risk assessment for turtles, mangroves, protected areas, and river mouths', 'Cleanup recommendations, maps, reports, and alerts'],
    workflow: ['Detect debris', 'Trace possible source', 'Forecast movement', 'Prioritize cleanup'],
    innovation: 'It brings source-to-sea reasoning into one operational loop, connecting a detected object to its possible origin, risk zones, and a practical response.',
    results: [{ value: '0.931', label: 'coastal detector mAP@0.5' }, { value: '0.866', label: 'underwater detector F1' }, { value: '85', label: 'debris candidates / 15 scenes' }, { value: '84/100', label: 'Miramar cleanup priority' }],
    resultNote: 'Satellite detections are candidates requiring verification. Drift forecasts have not yet been validated using GPS drifters.',
    future: 'Validate forecasts with GPS drifters, improve satellite candidate verification, and extend the decision layer for more coastal regions.',
  },
];

const skills = ['Python', 'Machine Learning', 'Computer Vision', 'FastAPI', 'Power BI', 'Tableau', 'VS Code', 'Google Colab', 'Jupiter', 'Microsoft (Excel, Word, PPT)'];

const sectionNavigation = [
  { id: 'top', label: 'Start' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;
type SectionId = (typeof sectionNavigation)[number]['id'];

const certifications = [
  { number: '01', title: 'Introduction to Programming with Python', issuer: 'CS50’s / Harvard University', detail: 'A foundations-first course in programming, problem solving, and Python.' },
  { number: '02', title: 'Aikyam 2026', issuer: 'RV Institute of Technology and Management, Bengaluru', detail: 'National Level IPR Conclave focused on ideas, innovation, and ownership.' },
  { number: '03', title: 'MST Blockchain × Newrro 24-Hour Buildathon', issuer: 'BMS College of Engineering, Bengaluru', detail: 'A rapid buildathon experience focused on blockchain ideas, teamwork, and practical creation.' },
  { number: '04', title: 'Introduction to Big Data', issuer: 'Simplilearn SkillUp', detail: 'An online introduction to the systems and thinking behind big data.' },
  { number: '05', title: 'Introduction to Micro:bit', issuer: 'P. A. College of Engineering, Mangaluru', detail: 'A practical introduction to creative computing and connected hardware.' },
  { number: '06', title: 'Python 3.4.3 Training', issuer: 'Spoken Tutorial Project, IIT Bombay', detail: 'Online Python training through the Spoken Tutorial learning programme.' },
];

type NutritionItem = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

const nutritionItems: NutritionItem[] = [
  { id: 'bowl', name: 'Chicken rice bowl', calories: 620, protein: 32, carbs: 72, fat: 18 },
  { id: 'salad', name: 'Green protein salad', calories: 410, protein: 27, carbs: 34, fat: 17 },
  { id: 'toast', name: 'Avocado egg toast', calories: 360, protein: 16, carbs: 31, fat: 20 },
];

const driftPath = [
  { x: 16, y: 75 },
  { x: 31, y: 64 },
  { x: 47, y: 54 },
  { x: 64, y: 42 },
  { x: 82, y: 24 },
];

function NutriVisionDemo() {
  const [selectedFoodId, setSelectedFoodId] = useState('bowl');
  const [servings, setServings] = useState(1);
  const selectedFood = nutritionItems.find((item) => item.id === selectedFoodId) ?? nutritionItems[0];
  const multiplier = servings;

  return (
    <div className="demo-shell nutri-demo-shell">
      <div className="demo-header"><span><Utensils size={14} /> Interactive nutrition scan</span><small>Illustrative demo values</small></div>
      <div className="nutri-demo-layout">
        <div className="nutri-scan-panel">
          <div className="scan-window"><span className="scan-label">VISION API / FOOD FOUND</span><div className="scan-corners" /><div className="demo-bowl"><i /><i /><i /></div><span className="scan-result">{selectedFood.name}</span></div>
          <div className="scan-status"><span className="status-dot" /> Image analysed in concept flow <Activity size={14} /></div>
        </div>
        <div className="nutri-calculator">
          <div className="demo-control-row"><span>Choose a meal</span><span>{servings} {servings === 1 ? 'serving' : 'servings'}</span></div>
          <div className="food-choice-list">{nutritionItems.map((item) => <button type="button" className={item.id === selectedFood.id ? 'is-selected' : ''} key={item.id} onClick={() => setSelectedFoodId(item.id)}>{item.name}<span>{item.calories} kcal</span></button>)}</div>
          <div className="serving-control"><span>Adjust serving size</span><div><button type="button" onClick={() => setServings((value) => Math.max(1, value - 1))} aria-label="Decrease servings">−</button><strong>{servings}</strong><button type="button" onClick={() => setServings((value) => Math.min(5, value + 1))} aria-label="Increase servings">+</button></div></div>
          <div className="nutrition-total"><span>Calculated nutrition</span><strong>{selectedFood.calories * multiplier} <small>kcal</small></strong><div className="macro-row"><span><i className="macro-protein" /> Protein <b>{selectedFood.protein * multiplier}g</b></span><span><i className="macro-carbs" /> Carbs <b>{selectedFood.carbs * multiplier}g</b></span><span><i className="macro-fat" /> Fat <b>{selectedFood.fat * multiplier}g</b></span></div></div>
        </div>
      </div>
    </div>
  );
}

function TideTraceDemo() {
  const [driftHour, setDriftHour] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const progress = driftHour / 72;
  const rawSegment = progress * (driftPath.length - 1);
  const segmentIndex = Math.min(Math.floor(rawSegment), driftPath.length - 2);
  const segmentProgress = rawSegment - segmentIndex;
  const from = driftPath[segmentIndex];
  const to = driftPath[segmentIndex + 1];
  const currentPoint = { x: from.x + (to.x - from.x) * segmentProgress, y: from.y + (to.y - from.y) * segmentProgress };

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = window.setInterval(() => {
      setDriftHour((hour) => {
        if (hour >= 72) {
          setIsPlaying(false);
          return 72;
        }
        return hour + 1;
      });
    }, 120);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="demo-shell tide-demo-shell">
      <div className="demo-header"><span><MapPinned size={14} /> Drift forecast simulator</span><small>Demonstration route / not live data</small></div>
      <div className="tide-demo-layout">
        <div className="tide-map-panel"><div className="tide-map-heading"><span>Miramar coastal zone</span><strong>Source → landing</strong></div><div className="tide-map"><div className="coastline coastline-one" /><div className="coastline coastline-two" /><svg viewBox="0 0 600 300" aria-hidden="true"><path d="M 75 238 C 155 190, 210 204, 292 157 S 427 110, 520 52" /><path className="secondary-route" d="M 160 275 C 225 226, 326 233, 404 173" /></svg><div className="risk-zone zone-one" /><div className="risk-zone zone-two" /><div className="drift-marker" style={{ left: `${currentPoint.x}%`, top: `${currentPoint.y}%` }}><span /></div><span className="map-place place-source">source</span><span className="map-place place-landing">landing zone</span><div className="tide-map-scale"><span>0h</span><span>48h</span><span>72h</span></div></div><div className="tide-map-legend"><span><i className="legend-debris" /> Debris candidate</span><span><i className="legend-risk" /> Risk zone</span><span><i className="legend-route" /> Drift path</span></div></div>
        <div className="tide-controls"><div className="control-stat"><span><Activity size={14} /> Forecast window</span><strong>T+{driftHour}h</strong><small>{driftHour < 48 ? 'Backward source tracing' : 'Forward landing forecast'}</small></div><label htmlFor="drift-hour">Move through simulation <output>{driftHour}h / 72h</output></label><input id="drift-hour" type="range" min="0" max="72" value={driftHour} onChange={(event) => { setDriftHour(Number(event.target.value)); setIsPlaying(false); }} /><div className="tide-control-buttons"><button type="button" onClick={() => setIsPlaying((playing) => !playing)}>{isPlaying ? <Pause size={15} /> : <Play size={15} />}{isPlaying ? 'Pause route' : 'Play route'}</button><button type="button" onClick={() => { setDriftHour(0); setIsPlaying(false); }} aria-label="Reset drift simulation"><RotateCcw size={15} /> Reset</button></div><div className="tide-alert"><span>Cleanup priority</span><strong>84 / 100</strong><small>Miramar example score</small></div></div>
      </div>
      <div className="tidetrace-evidence"><div className="evidence-copy"><span className="detail-label">Field interface / Miramar</span><h4>See the model<br /><em>in context.</em></h4><p>The supplied project view pairs coastal detection with risk, cleanup priority, and forecast information. The animated guide shows how a debris candidate can move from source tracing toward a predicted landing zone.</p><span className="evidence-note"><i /> Animated concept overlay / T+{driftHour}h</span></div><div className="evidence-image"><img src="/Screenshot_2026-12-02_115246.png" alt="TideTrace AI environmental conditions map showing Miramar coastal litter analysis" /><svg className="evidence-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 12 77 C 24 66, 33 65, 43 56 S 58 47, 68 35" /></svg><div className="evidence-marker" style={{ left: `${10 + currentPoint.x * 0.7}%`, top: `${25 + currentPoint.y * 0.62}%` }}><span /></div><div className="evidence-badge"><span>WASTE MOVEMENT</span><strong>T+{driftHour}H</strong></div></div></div>
    </div>
  );
}

function ProjectDemo({ project }: { project: Project }) {
  return project.number === '01' ? <NutriVisionDemo /> : <TideTraceDemo />;
}

function ResumeShowcase() {
  const [tilt, setTilt] = useState<Tilt>({ x: 0, y: 0 });

  const handleResumeMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -7, y: x * 9 });
  };

  return (
    <div className="resume-showcase">
      <div className="resume-intro">
        <span className="detail-label">The complete picture</span>
        <h3>One page.<br /><em>Many directions.</em></h3>
        <p>Explore the full story behind the work: education, projects, skills, languages, and the details that do not fit inside a single project card.</p>
        <div className="resume-actions">
          <a className="resume-download" href="/Rusfid_resume%20copy.jpeg" download><Download size={15} /> Download resume</a>
          <a className="resume-view" href="/Rusfid_resume%20copy.jpeg" target="_blank" rel="noreferrer"><FileText size={15} /> Open full page</a>
        </div>
        <div className="resume-note"><span className="status-dot" /> Updated / 2026 portfolio edition</div>
      </div>
      <div className="resume-stage" onMouseMove={handleResumeMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
        <div className="resume-orbit resume-orbit-one" />
        <div className="resume-orbit resume-orbit-two" />
        <span className="resume-stage-label resume-stage-label-top">PROFILE / 01</span>
        <span className="resume-stage-label resume-stage-label-side">SCROLL, READ, CONNECT</span>
        <div className="resume-document" style={{ transform: `perspective(1300px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="resume-document-top"><span>RUSFID K</span><span>AI / ML ENGINEER</span><span>2026</span></div>
          <div className="resume-image-wrap"><img src="/Rusfid_resume%20copy.jpeg" alt="Rusfid K resume showing education, projects, skills, languages, and certificates" /></div>
          <div className="resume-document-foot"><span><BadgeCheck size={12} /> VERIFIED PROFILE</span><span>KEEP EXPLORING ↗</span></div>
        </div>
        <div className="resume-stamp">RK<br /><small>PROFILE</small></div>
      </div>
    </div>
  );
}

function App() {
  const [pointer, setPointer] = useState<Pointer>({ x: 50, y: 40 });
  const [tilt, setTilt] = useState<Tilt>({ x: 0, y: 0 });
  const [projectTilt, setProjectTilt] = useState<Tilt>({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => setPointer({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const updatePagePosition = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollableHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100)) : 0;
      const currentSection = [...sectionNavigation].reverse().find(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.38;
      });

      setScrollProgress(nextProgress);
      if (currentSection) setActiveSection(currentSection.id);
    };

    updatePagePosition();
    window.addEventListener('scroll', updatePagePosition, { passive: true });
    window.addEventListener('resize', updatePagePosition);
    return () => {
      window.removeEventListener('scroll', updatePagePosition);
      window.removeEventListener('resize', updatePagePosition);
    };
  }, []);

  const handleBoardMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -5, y: x * 7 });
  };

  const handleProjectMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setProjectTilt({ x: y * -4, y: x * 5 });
  };

  const pointerStyle: CSSProperties = { left: pointer.x, top: pointer.y };
  const boardStyle: CSSProperties = { transform: `perspective(1600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` };
  const activeSectionIndex = sectionNavigation.findIndex(({ id }) => id === activeSection);
  const activeSectionLabel = sectionNavigation[activeSectionIndex]?.label ?? sectionNavigation[0].label;
  const projectTiltStyle: CSSProperties = { transform: `perspective(1400px) rotateX(${projectTilt.x}deg) rotateY(${projectTilt.y}deg)` };

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <div className="cursor-orb" style={pointerStyle} aria-hidden="true"><span /></div>
      <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
      <aside className="section-rail" aria-label="Page sections">
        <span className="section-rail-count">{String(activeSectionIndex + 1).padStart(2, '0')} / {String(sectionNavigation.length).padStart(2, '0')}</span>
        <nav>{sectionNavigation.map(({ id, label }) => <a className={`section-rail-link ${activeSection === id ? 'is-active' : ''}`} href={`#${id}`} key={id} aria-label={`Go to ${label}`} title={label}><span /></a>)}</nav>
        <span className="section-rail-label">{activeSectionLabel}</span>
      </aside>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Rusfid K home"><span className="brand-mark">RK</span><span>Rusfid K</span></a>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certificates</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:rusfidrusfee@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-intro reveal-up">
            <span className="hero-index">01 — 04</span>
            <span className="hero-kicker"><span className="status-dot" /> AI / ML ENGINEER</span>
            <h1>I make data<br /><em>feel human.</em></h1>
            <p>Rusfid K is a Computer Science Engineering student building intelligent, useful things with code, curiosity, and a little bit of wonder.</p>
            <a className="hero-scroll" href="#about"><span>Scroll to explore</span><ArrowDown size={16} /></a>
          </div>

          <div className="hero-scene reveal-in delay-1">
            <div className="scene-orbit orbit-large" />
            <div className="scene-orbit orbit-small" />
            <span className="scene-note note-top">PORTFOLIO / 2026</span>
            <span className="scene-note note-side">MADE WITH INTENT</span>
            <div className="portfolio-board" onMouseMove={handleBoardMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })} style={boardStyle}>
              <div className="board-topbar"><span>rusfidk.in</span><div><span>ABOUT</span><span>WORK</span><span>CONTACT</span></div><span>↗</span></div>
              <div className="board-content">
                <div className="board-copy">
                  <span className="board-overline">Independent creator</span>
                  <h2>Hi, I&apos;m<br /><strong>Rusfid.</strong></h2>
                  <p className="board-role">I am an</p>
                  <div className="role-card"><span>AI/ML Engineer</span><small>01 / 04</small><i className="role-screw screw-one" /><i className="role-screw screw-two" /><i className="role-screw screw-three" /><i className="role-screw screw-four" /></div>
                  <div className="board-actions"><a href="#work" className="board-button">See my work <ArrowUpRight size={14} /></a><a href="mailto:rusfidrusfee@gmail.com">Start a project</a></div>
                </div>
                <div className="portrait-stage" aria-label="Abstract portrait illustration of Rusfid">
                  <div className="portrait-glow" /><div className="portrait-head"><div className="hair" /><div className="face-shade" /></div><div className="portrait-neck" /><div className="portrait-suit"><div className="shirt" /><div className="tie" /><div className="lapel lapel-left" /><div className="lapel lapel-right" /></div><div className="portrait-caption">AI / ML<br />CSE 2027</div>
                </div>
              </div>
              <div className="board-foot"><span>AVAILABLE FOR WORK</span><span>REMOTE-FIRST / WORLDWIDE</span><span>SCROLL ↓</span></div>
            </div>
            <div className="scene-sticker sticker-one"><Sparkles size={15} /> curious by nature</div>
            <div className="scene-sticker sticker-two"><Code2 size={15} /> clear code, kind tech</div>
          </div>
        </section>

        <div className="marquee-band"><div className="marquee-track"><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>HUMAN-CENTERED TECH</span><i>✳</i><span>DATA STORIES</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>HUMAN-CENTERED TECH</span><i>✳</i></div></div>

        <section className="paper-section about-paper section-wrap" id="about">
          <div className="paper-index">02 — 04<br /><span>PROFILE</span></div>
          <div className="paper-content"><div className="paper-heading"><span>01 /</span><h2>A little<br /><em>about me.</em></h2></div><div className="about-grid"><div><p className="lead-copy">The best technology feels less like a machine and more like a helpful conversation.</p><span className="hand-note">that&apos;s the goal <ArrowUpRight size={16} /></span></div><div className="body-copy"><p>I&apos;m a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at P A College of Engineering.</p><p>My work lives where code meets curiosity — from spotting food on a plate to forecasting the movement of ocean waste. I&apos;m drawn to projects that make data easier to understand and the world a little more thoughtful.</p><div className="mini-stats"><div><strong>03+</strong><span>years exploring<br />AI &amp; ML</span></div><div><strong>02</strong><span>impact-focused<br />projects</span></div><div><strong>∞</strong><span>questions worth<br />asking</span></div></div></div></div></div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="dark-heading"><div className="paper-index">03 — 04<br /><span>SELECTED WORK</span></div><div><span className="section-label">02 /</span><h2>Ideas that<br /><em>do something.</em></h2></div><p>Two systems, two worlds.<br />Built to make a difference.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card ${project.className}`} key={project.number} onMouseMove={handleProjectMove} onMouseLeave={() => setProjectTilt({ x: 0, y: 0 })} style={projectTiltStyle}>
                <div className="project-index">{project.number}</div>
                <div className="project-main"><span className="project-type">{project.type}</span><h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="project-explore" onClick={() => setActiveProject(project)}>Explore Project <ArrowUpRight size={16} /></button></div>
                <div className="project-art" aria-hidden="true">
                  {project.number === '01' ? <div className="nutrition-preview"><div className="preview-topline"><span>DAILY SNAPSHOT</span><strong>78%</strong></div><div className="nutrition-plate"><div className="plate-ring" /><div className="plate-food food-one" /><div className="plate-food food-two" /><div className="plate-food food-three" /></div><div className="nutrition-bars"><span /><span /><span /></div><div className="food-token token-one">+ protein</div><div className="food-token token-two">meal plan</div></div> : <div className="tidetrace-preview"><img src="/Screenshot_2026-12-02_115246.png" alt="TideTrace AI Miramar environmental monitoring map" /><svg className="tidetrace-card-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 16 78 C 29 67, 39 64, 48 55 S 62 47, 72 34" /></svg><div className="tidetrace-card-marker"><span /></div><div className="map-panel"><span>DRIFT MODEL</span><strong>72H</strong><small>concept forecast</small></div><div className="map-legend"><i /> waste movement <i /> risk zone</div></div>}
                </div>
                <button className="project-arrow" onClick={() => setActiveProject(project)} aria-label={`Explore ${project.title}`}><ArrowUpRight size={20} /></button>
              </article>
            ))}
          </div>
        </section>

        {activeProject && <div className="project-modal-backdrop" onClick={() => setActiveProject(null)}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={21} /></button><div className="modal-heading"><span className="project-type">{activeProject.number} / {activeProject.type}</span><h2 id="project-modal-title">{activeProject.title}</h2><p>{activeProject.subtitle}</p></div><div className="detail-hero"><div className={`detail-visual ${activeProject.number === '01' ? 'detail-nutrition' : 'detail-tide'}`}><span>{activeProject.number === '01' ? 'NUTRITION INTELLIGENCE' : 'SOURCE TO SEA MONITORING'}</span><strong>{activeProject.number === '01' ? <>See food<br />clearly.</> : <>Track the<br />whole story.</>}</strong><div className="detail-visual-orbit" /></div><div className="detail-overview"><span className="detail-label">Project overview</span><p>{activeProject.overview}</p><div className="detail-columns"><div><span className="detail-label">The problem</span><p>{activeProject.problem}</p></div><div><span className="detail-label">The solution</span><p>{activeProject.solution}</p></div></div></div></div><ProjectDemo project={activeProject} /><div className="detail-body"><div><span className="detail-label">System workflow</span><div className="workflow">{activeProject.workflow.map((step, index) => <div className="workflow-step" key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < activeProject.workflow.length - 1 && <ChevronRight size={15} />}</div>)}</div></div><div className="detail-features"><span className="detail-label">Main features</span><ul>{activeProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div></div>{activeProject.results.length > 0 && <div className="result-block"><div><span className="detail-label">Results &amp; performance</span><p>{activeProject.resultNote}</p></div><div className="result-grid">{activeProject.results.map((result) => <div key={result.label}><strong>{result.value}</strong><span>{result.label}</span></div>)}</div></div>}<div className="detail-bottom"><div><span className="detail-label">Innovation &amp; contribution</span><p>{activeProject.innovation}</p></div><div><span className="detail-label">Future improvements</span><p>{activeProject.future}</p></div></div><div className="detail-stack"><span className="detail-label">Technology stack</span><div className="tag-list">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></section></div>}

        <section className="paper-section journey-paper section-wrap" id="journey">
          <div className="paper-index">04 — 04<br /><span>THE JOURNEY</span></div>
          <div className="paper-content"><div className="paper-heading"><span>03 /</span><h2>The road<br /><em>so far.</em></h2></div><div className="journey-grid"><div className="timeline"><div className="timeline-item current"><span className="timeline-year">2023 — 2027</span><div><h3>Bachelor of Engineering</h3><p>Artificial Intelligence &amp; Machine Learning</p><span>P A College of Engineering</span></div></div><div className="timeline-item"><span className="timeline-year">2020 — 2022</span><div><h3>Higher Secondary Education</h3><p>Science &amp; Mathematics</p><span>Wadihuda Higher Secondary School</span></div></div></div><div className="journey-side"><div className="side-block"><span className="block-label"><Layers3 size={15} /> Toolkit</span><div className="skill-cloud">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="side-block language-block"><span className="block-label"><Globe2 size={15} /> Languages</span><p>English <i>·</i> Malayalam <i>·</i> Tamil <i>·</i> Hindi</p></div></div></div></div>
        </section>

        <section className="credentials-section section-wrap" id="certifications">
          <div className="credentials-heading"><div className="paper-index">05 — 06<br /><span>CREDENTIALS</span></div><div><span className="section-label">04 /</span><h2>Proof of<br /><em>curiosity.</em></h2></div><p>Small badges, long<br />hours, real intent.</p></div>
          <div className="certification-layout">
            <div className="certification-list">{certifications.map((certificate) => <article className="certificate-card" key={certificate.number}><span className="certificate-number">{certificate.number}</span><div className="certificate-icon"><BadgeCheck size={19} /></div><div><span className="certificate-issuer">{certificate.issuer}</span><h3>{certificate.title}</h3><p>{certificate.detail}</p></div><ArrowUpRight className="certificate-arrow" size={17} /></article>)}</div>
            <div className="certification-aside"><span className="aside-mark">∞</span><p>Learning is not a line on a timeline. It is a collection of doors — each certificate is one more way in.</p><span className="aside-caption">CONTINUOUSLY LEARNING / ALWAYS BUILDING</span></div>
          </div>
          <ResumeShowcase />
        </section>

        <section className="contact-section section-wrap" id="contact"><div className="contact-line"><span>05 / CONTACT</span><span>HAVE A PROBLEM WORTH SOLVING?</span></div><div className="contact-content"><div className="contact-mark"><Award size={24} /><span>Always adding<br />another tool<br />to the belt.</span></div><div><h2>Let&apos;s make<br /><em>something useful.</em></h2><a className="contact-email" href="mailto:rusfidrusfee@gmail.com">rusfidrusfee@gmail.com <ArrowUpRight size={25} /></a></div></div><div className="contact-footer"><span>Rusfid K / AI &amp; ML Engineer</span><div><a href="tel:+919400926885"><Phone size={14} /> +91 9400926885</a><a href="mailto:rusfidrusfee@gmail.com"><Mail size={14} /> Email me</a><a href="https://www.linkedin.com/in/rusfid-k-a017b0291" target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a><a href="https://github.com/Rusfid" target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a></div><span>© 2026</span></div></section>
      </main>
    </div>
  );
}

export default App;
