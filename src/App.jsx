import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Building2, Check,
  ChevronLeft, ChevronRight, CircleHelp, Compass, Factory, Gauge, Globe2,
  Layers, MapPin, Menu, Pause, Play, RotateCcw, Search, ShieldAlert,
  Sparkles, Users, Wallet, X, ZoomIn, ZoomOut,
} from 'lucide-react';
import { citizens, foodShockCitizenSnapshots, occupationVulnerability, playbackStages, scenarios, spendingBalance } from './demo.js';

const money = (value) => `৳${Number(value).toLocaleString('en-US')}`;
const navItems = ['Overview', 'Simulation', 'Analytics', 'Compare', 'Citizens'];

function Logo({ small = false }) {
  return <div className={`brand ${small ? 'brand-small' : ''}`}><span className="brand-mark">n</span><span>NAGAR</span></div>;
}

function App() {
  const [page, setPage] = useState('Overview');
  const [scenarioId, setScenarioId] = useState('normal');
  const [severity, setSeverity] = useState('Moderate');
  const [applied, setApplied] = useState({ scenarioId: 'normal', severity: 'Moderate' });
  const [citizen, setCitizen] = useState(null);
  const [tourStep, setTourStep] = useState(-1);
  const [mobileMenu, setMobileMenu] = useState(false);

  const scenario = scenarios.find((item) => item.id === applied.scenarioId) || scenarios[0];
  const snapshot = scenario.snapshots[applied.severity] || scenario.snapshots.Moderate;

  const go = (destination) => {
    setPage(destination);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const applyScenario = useCallback(() => {
    setApplied({ scenarioId, severity });
    setPage('Simulation');
  }, [scenarioId, severity]);

  return (
    <div className="app-shell">
      {page === 'Overview' ? (
        <Landing go={go} startTour={() => { setPage('Simulation'); setTourStep(0); }} />
      ) : (
        <Dashboard
          page={page} setPage={setPage} go={go} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}
          scenario={scenario} snapshot={snapshot} applied={applied} setApplied={setApplied}
          scenarioId={scenarioId} setScenarioId={setScenarioId}
          severity={severity} setSeverity={setSeverity} applyScenario={applyScenario}
          citizen={citizen} setCitizen={setCitizen}
          tourStep={tourStep} setTourStep={setTourStep}
        />
      )}
    </div>
  );
}

function Landing({ go, startTour }) {
  return (
    <div className="landing">
      <header className="landing-nav">
        <button className="logo-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Nagar home"><Logo /></button>
        <nav className="landing-links" aria-label="Main navigation">
          <a href="#overview">Overview</a><a href="#how">How it works</a><a href="#use-cases">Use cases</a>
        </nav>
        <button className="button button-primary nav-launch" onClick={() => go('Simulation')}>Launch demo <ArrowRight size={15} /></button>
      </header>
      <main>
        <section className="hero-section" id="overview">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> ECONOMIC INTELLIGENCE, REIMAGINED</div>
            <h1>Understand the economy,<br /><span>one citizen at a time.</span></h1>
            <p className="hero-subtitle">Explore a virtual society, introduce economic changes, and see how different communities could respond to financial challenges.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={() => go('Simulation')}>Launch interactive demo <ArrowRight size={17} /></button>
              <a className="button button-quiet button-large" href="#how">Explore how it works <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-proof"><span><span className="proof-dot" /> 500 fictional citizens</span><i /> <span>Scripted demo experience</span></div>
          </div>
          <CityIllustration large />
          <div className="hero-footnote"><span>FIG. 01</span> A miniature society, viewed through an economic lens.</div>
        </section>

        <section className="story-section story-problem">
          <div className="section-index">01 / THE CHALLENGE</div>
          <div className="story-grid">
            <h2>Statistics describe<br />the system. <em>People live it.</em></h2>
            <div><p className="story-lead">Averages are useful—but they can hide the uneven, human impact of economic change.</p><p>Behind every percentage point is a household balancing rent, food, transport, education, and the hope of saving a little more.</p></div>
          </div>
          <div className="problem-strip">
            <div><span className="strip-number">01</span><strong>One headline</strong><small>Prices rise across the board.</small></div>
            <ArrowRight />
            <div><span className="strip-number">02</span><strong>Different realities</strong><small>Budgets start from different places.</small></div>
            <ArrowRight />
            <div><span className="strip-number">03</span><strong>Human outcomes</strong><small>Room to adapt is not equal.</small></div>
          </div>
        </section>

        <section className="story-section how-section" id="how">
          <div className="section-index">02 / A PROPOSED APPROACH</div>
          <div className="story-grid">
            <h2>From economic event<br />to <em>human insight.</em></h2>
            <p className="story-lead">Nagar presents a proposed way to explore economic change through a virtual society—one clear, understandable step at a time.</p>
          </div>
          <div className="flow-row">
            {[['01', 'Economic event', 'A change to explore'], ['02', 'Virtual society', 'A cross-section of citizens'], ['03', 'Citizen response', 'Fictional household examples'], ['04', 'Economic insights', 'Illustrative comparisons']].map(([n, title, text], index) => (
              <div className="flow-item" key={n}><span className="flow-number">{n}</span><div className="flow-icon">{[<BarChart3 />, <Building2 />, <Users />, <Sparkles />][index]}</div><strong>{title}</strong><small>{text}</small>{index < 3 && <ArrowRight className="flow-arrow" size={18} />}</div>
            ))}
          </div>
        </section>

        <section className="story-section use-section" id="use-cases">
          <div className="section-index">03 / WHO IT’S FOR</div>
          <div className="story-grid"><h2>Make complex change<br /><em>easier to see.</em></h2><p className="story-lead">A visual exploration space for people who need to understand the human side of economic questions.</p></div>
          <div className="use-grid">{[
            ['01', 'Policy exploration', 'Explore how a proposed change could affect different household profiles.'],
            ['02', 'Financial vulnerability', 'Make financial pressure and resilience easier to discuss.'],
            ['03', 'Inflation impact', 'Bring essential costs and household budgets into the same view.'],
            ['04', 'Employment scenarios', 'Explore how work and income stability intersect.'],
            ['05', 'Economic education', 'Make economic concepts tangible for learners and communities.'],
          ].map(([n, title, body], index) => <button className="use-card" key={title} onClick={() => go(index === 0 ? 'Compare' : index === 1 ? 'Citizens' : 'Simulation')}><span>{n}</span><h3>{title}</h3><p>{body}</p><ArrowUpRight size={16} /><small className="use-card-cta">Explore example</small></button>)}</div>
        </section>

        <section className="planned-section">
          <div><div className="section-index">04 / WHAT’S NEXT</div><h2>Designed for a more<br />intelligent future.</h2><p>These are proposed capabilities for a future implementation phase—not features running in this prototype.</p><span className="planned-badge"><span /> PLANNED FOR HACKATHON IMPLEMENTATION</span></div>
          <div className="planned-list">{[['A* Search', 'Future citizen route planning'], ['Constraint Satisfaction', 'Future skills-to-opportunity matching'], ['Logistic Regression', 'Future financial risk classification'], ['Agent-Based Simulation', 'Future collective response modelling']].map(([name, body], i) => <button key={name} onClick={() => go('Analytics')}><span>0{i + 1}</span><div><strong>{name}</strong><small>{body}</small></div><span className="planned-tag">PLANNED</span><ArrowUpRight size={14} /></button>)}</div>
        </section>

        <section className="closing-cta">
          <div className="cta-orbit"><Globe2 size={26} /></div><div><span className="section-index">STEP INSIDE THE DEMO</span><h2>Meet the city behind the numbers.</h2><p>Explore fictional citizens, authored scenarios, and the stories connecting them.</p></div>
          <div className="cta-buttons"><button className="button button-primary button-large" onClick={() => go('Simulation')}>Launch interactive demo <ArrowRight size={16} /></button><button className="button button-outline" onClick={startTour}><Compass size={15} /> Take the guided tour</button></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function CityIllustration({ large = false, scenarioId = 'normal', onBuilding, onCitizen, activeLayer = 'Financial stability', motion = true }) {
  return (
    <div className={`city-illustration ${large ? 'city-hero' : ''} scenario-${scenarioId} layer-${activeLayer.toLowerCase().replaceAll(' ', '-')} ${motion ? '' : 'motion-paused'}`} aria-label="Illustrated virtual city">
      <div className="city-sky"><span className="sky-label">NAGAR / DHAKA DISTRICT 04</span><span className="sky-weather"><span className="live-dot" /> DEMO ENVIRONMENT</span></div>
      <svg viewBox="0 0 760 430" role="img" aria-label="Illustration of a miniature city district">
        <defs>
          <linearGradient id="ground" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#275a50" /><stop offset=".48" stopColor="#1f454b" /><stop offset="1" stopColor="#19343e" /></linearGradient>
          <linearGradient id="road" x1="0" x2="1"><stop stopColor="#46615e" /><stop offset="1" stopColor="#344f57" /></linearGradient>
          <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#79918a" strokeOpacity=".09" /></pattern>
        </defs>
        <rect width="760" height="430" fill="url(#ground)" />
        <rect width="760" height="430" fill="url(#grid)" />
        <path d="M-20 324L303 151l503 266-336 180z" fill="#19383a" stroke="#5b8880" strokeWidth="2" />
        <path d="M-8 314L305 148l30 17L22 333zM359 346l362-194 30 18-360 198zM286 415l-30-17 332-184 30 17z" fill="url(#road)" />
        <path d="M-4 324L303 162M368 354l347-188M270 407l326-180" stroke="#f1ca70" strokeOpacity=".7" strokeWidth="2" strokeDasharray="12 12" />
        <g className="city-greenery">
          {[[74,261],[125,228],[188,194],[418,250],[491,290],[670,182],[609,221],[177,362],[520,365],[695,330],[45,362]].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cy="8" rx="14" ry="5" fill="#102523" opacity=".7"/><circle cy="-4" r="10" fill={i%2?'#47a379':'#50aa7f'}/><circle cx="-5" cy="-7" r="5" fill="#85d493"/></g>)}
        </g>
        <Building x={73} y={91} width={110} height={104} color="#dfa76c" label="RESIDENCES" onClick={onBuilding} />
        <Building x={229} y={60} width={104} height={112} color="#55a2a3" label="OFFICES" warning={scenarioId === 'jobs'} onClick={onBuilding} />
        <Building x={438} y={96} width={108} height={100} color="#e78b70" label="SCHOOL" onClick={onBuilding} />
        <Building x={598} y={73} width={100} height={100} color="#91ab60" label="GROCERY" warning={scenarioId === 'food' || scenarioId === 'inflation'} onClick={onBuilding} />
        <Building x={92} y={302} width={84} height={70} color="#a8b85d" label="MARKET" warning={scenarioId === 'food' || scenarioId === 'inflation'} onClick={onBuilding} compact />
        <Building x={555} y={277} width={92} height={78} color="#9985c1" label="BANK" onClick={onBuilding} compact />
        <g className="city-citizens">
          {[[226,261],[318,302],[401,214],[510,240],[306,381],[465,374],[207,335],[643,234],[368,273],[552,211],[157,266],[697,276]].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`} className={`walker walker-${i%4}`} onClick={() => onCitizen?.(citizens[i % citizens.length])} onKeyDown={(event) => event.key === 'Enter' && onCitizen?.(citizens[i % citizens.length])} role={onCitizen ? 'button' : undefined} tabIndex={onCitizen ? 0 : undefined} aria-label={onCitizen ? `Select fictional citizen ${citizens[i % citizens.length].name}` : undefined}><circle cy="-5" r="3.3" fill={scenarioId === 'food' && i%3===0 ? '#e5ad5c' : scenarioId === 'jobs' && i%3===0 ? '#df8377' : scenarioId === 'recovery' ? '#80c3a7' : i%4===0 ? '#db8172' : '#80c3a7'} /><path d="M0-1v6m0-4-3 3m3-3 3 3m-3 1-2 4m2-4 2 4" stroke="#d8dfce" strokeWidth="1.5" strokeLinecap="round"/></g>)}
        </g>
        <g className="city-car"><rect x="352" y="338" width="20" height="9" rx="3" fill="#d78b6e"/><circle cx="357" cy="348" r="2" fill="#101817"/><circle cx="368" cy="348" r="2" fill="#101817"/></g>
        <g className="city-car city-car-two"><rect x="250" y="226" width="20" height="9" rx="3" fill="#7faac0"/><circle cx="255" cy="236" r="2" fill="#101817"/><circle cx="266" cy="236" r="2" fill="#101817"/></g>
        <path d="M25 374h64M668 378h55" stroke="#99b8a2" strokeWidth="2" strokeDasharray="2 7" opacity=".6" />
      </svg>
      <div className="city-legend"><span><i className="legend-green" /> Stable</span><span><i className="legend-amber" /> Pressure</span><span><i className="legend-red" /> Vulnerable</span></div>
    </div>
  );
}

function Building({ x, y, width, height, color, label, warning, onClick, compact }) {
  const windows = Array.from({ length: compact ? 3 : 6 }, (_, index) => index);
  return (
    <g className={`building ${onClick ? 'building-clickable' : ''}`} onClick={() => onClick?.(label)} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onKeyDown={(event) => event.key === 'Enter' && onClick?.(label)}>
      <path d={`M${x} ${y + height}l19-11v-84l-19 10z`} fill={color} opacity=".7" />
      <rect x={x} y={y} width={width} height={height} rx="3" fill={color} />
      <path d={`M${x} ${y}l18-11h${width-1}l-17 11z`} fill="#e1c49b" opacity=".65" />
      <path d={`M${x + 8} ${y + 10}h${width - 16}v${height - 20}h-${width - 16}z`} fill="#172321" opacity=".25" />
      {windows.map((w) => <rect key={w} x={x + 12 + (w % 3) * ((width - 30) / 3)} y={y + 18 + Math.floor(w / 3) * 24} width="8" height="9" rx="1" fill="#f3d9a1" opacity=".84" />)}
      <text x={x + 5} y={y + height + 15} className="building-label">{label}</text>
      {warning && <g className="warning-marker"><circle cx={x + width - 5} cy={y + 6} r="9" fill="#e3a34d" /><text x={x + width - 5} y={y + 10} textAnchor="middle" fill="#17201d" fontSize="11" fontWeight="800">!</text></g>}
    </g>
  );
}

function Dashboard(props) {
  const { page, setPage, go, mobileMenu, setMobileMenu, scenario, snapshot, applied, scenarioId, setScenarioId, severity, setSeverity, applyScenario, setApplied, citizen, setCitizen, tourStep, setTourStep } = props;
  const [search, setSearch] = useState('');
  const [showLayers, setShowLayers] = useState(false);
  const [layer, setLayer] = useState('Financial stability');
  const [zoom, setZoom] = useState(1);
  const [cityMotion, setCityMotion] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [playbackStarted, setPlaybackStarted] = useState(false);
  const [stage, setStage] = useState(0);
  const [speed, setSpeed] = useState('1×');
  const [building, setBuilding] = useState('');
  const [scenarioB, setScenarioB] = useState('food');
  const [scenarioA, setScenarioA] = useState('normal');
  const [autoTour, setAutoTour] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(() => {
      if (stage >= playbackStages.length - 1) { setPlaying(false); return; }
      if (stage === 3) applyScenario();
      setStage(stage + 1);
    }, speed === '2×' ? 1400 : speed === '0.5×' ? 4200 : 2800);
    return () => window.clearTimeout(timer);
  }, [playing, speed, stage, applyScenario]);

  const filteredCitizens = useMemo(() => citizens.filter((person) => `${person.name} ${person.role} ${person.group}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const tour = [
    { title: 'Welcome to Nagar', body: 'A frontend-only interactive concept for exploring the human side of economic change.', target: 'welcome' },
    { title: 'Explore a virtual city', body: 'Select a building, change the view, or explore the preset visual layers.', target: 'city' },
    { title: 'Introduce a food price shock', body: 'Choose a predefined scenario and severity, then apply its authored snapshot.', target: 'scenario' },
    { title: 'Observe predefined city changes', body: 'Visual markers and fictional indicators change to a fixed demo state.', target: 'city' },
    { title: 'Inspect an affected citizen', body: 'Open a fictional citizen profile to compare example household conditions.', target: 'citizens' },
    { title: 'Compare income groups', body: 'See how a single illustrative event can look different across groups.', target: 'analytics' },
    { title: 'View illustrative insights', body: 'Read authored explanations, clearly labeled as examples—not predictions.', target: 'insights' },
    { title: 'Explore planned capabilities', body: 'Future methods are proposed here, not implemented in the prototype.', target: 'planned' },
  ];

  const changeTourStep = useCallback((nextStep) => {
    setTourStep(nextStep);
    if (nextStep < 0) {
      setAutoTour(false);
      setCitizen(null);
      return;
    }
    if (nextStep < 5) setPage('Simulation');
    if (nextStep === 2 || nextStep === 3) {
      setScenarioId('food');
      setSeverity('Moderate');
      setApplied({ scenarioId: 'food', severity: 'Moderate' });
    }
    if (nextStep === 4) setCitizen(citizens[0]);
    else setCitizen(null);
    if (nextStep === 5) setPage('Compare');
    if (nextStep >= 6) setPage('Analytics');
  }, [setApplied, setCitizen, setPage, setScenarioId, setSeverity, setTourStep]);

  useEffect(() => {
    if (!autoTour || tourStep < 0) return undefined;
    const timer = window.setTimeout(() => {
      changeTourStep(tourStep >= 7 ? -1 : tourStep + 1);
    }, 8500);
    return () => window.clearTimeout(timer);
  }, [autoTour, tourStep, changeTourStep]);

  const openCitizen = (person) => setCitizen(person);
  const runDemoScenario = () => { setStage(0); setPlaybackStarted(true); setPlaying(true); };
  const selectPlaybackStage = (index) => {
    setStage(index);
    setPlaybackStarted(true);
    setPlaying(false);
    if (index >= 4) applyScenario();
  };
  const cityScenarioId = playbackStarted && stage < 4 ? scenarioId : scenario.id;
  const resetDemo = () => {
    setScenarioId('normal');
    setSeverity('Moderate');
    setApplied({ scenarioId: 'normal', severity: 'Moderate' });
    setStage(0);
    setPlaying(false);
    setPlaybackStarted(false);
    setCitizen(null);
    setZoom(1);
    setLayer('Financial stability');
    setCityMotion(true);
    setBuilding('');
    setShowLayers(false);
    setSearch('');
    setScenarioA('normal');
    setScenarioB('food');
    setAutoTour(false);
    setTourStep(-1);
    go('Simulation');
  };

  return (
    <div className="workspace" data-tour-active={tourStep >= 0 ? tour[tourStep]?.target : undefined}>
      <header className="topbar">
        <button className="logo-button" onClick={() => go('Overview')} aria-label="Back to overview"><Logo small /></button>
        <div className="workspace-divider" />
        <div className="crumb-title"><span>ECONOMIC INTELLIGENCE</span><strong>{page === 'Simulation' ? 'City simulation' : page === 'Compare' ? 'Scenario comparison' : page === 'Citizens' ? 'Citizen explorer' : 'Analytics overview'}</strong></div>
        <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><Menu size={18} /></button>
        <nav className={`workspace-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Workspace navigation">{navItems.slice(1).map((item) => <button key={item} className={page === item ? 'active' : ''} onClick={() => go(item)}>{item}</button>)}</nav>
        <div className="topbar-right"><span className="prototype-pill"><span /> PROTOTYPE MODE</span><button className="icon-button reset-button" title="Reset demo" onClick={resetDemo}><RotateCcw size={14} /><span>Reset</span></button><button className="overview-link" onClick={() => go('Overview')}>Overview <ArrowUpRight size={13} /></button></div>
      </header>

      <div className="workspace-subbar"><div><span className="live-dot" /> DEMO ENVIRONMENT <span className="subbar-separator">/</span> <strong>{scenario.name}</strong></div><div><span>DEMO MONTH</span> <b>JUNE 2026</b><i /> <span>POPULATION</span> <b>500</b></div></div>

      {page === 'Simulation' &&       <main className="dashboard-layout" data-tour="welcome">
        <aside className="scenario-sidebar" data-tour="scenario">
          <div className="sidebar-heading"><div><span className="section-kicker">CONTROL ROOM</span><h2>Scenario controls</h2></div><span title="Scenario controls select predefined static demonstration fixtures." aria-label="Scenario controls help"><CircleHelp size={15} /></span></div>
          <p className="sidebar-intro">Choose a preset event to explore its scripted demo state.</p>
          <div className="scenario-list">{scenarios.map((item) => <button className={`scenario-option ${scenarioId === item.id ? 'selected' : ''}`} key={item.id} onClick={() => setScenarioId(item.id)}>
            <span className={`scenario-icon ${item.tone}`}>{item.icon}</span><span className="scenario-text"><strong>{item.name}</strong><small>{item.description}</small></span>{scenarioId === item.id && <Check size={14} className="selected-check" />}
          </button>)}</div>
          <div className="scenario-details"><div className="detail-label">PRESET EVENT <span>DEMO FIXTURE</span></div><div className="event-value">{(scenarios.find((item) => item.id === scenarioId) || scenarios[0]).event}</div><div className="detail-label duration-label">DURATION <span>{(scenarios.find((item) => item.id === scenarioId) || scenarios[0]).duration}</span></div>
            <div className="detail-label severity-label">DEMO SEVERITY</div><div className="segmented-control">{['Mild', 'Moderate', 'Severe'].map((option) => <button className={severity === option ? 'chosen' : ''} key={option} onClick={() => setSeverity(option)}>{option}</button>)}</div>
            <button className="button button-primary apply-button" onClick={runDemoScenario}>Run demo scenario <ArrowRight size={15} /></button>
          </div>
          <div className="sidebar-bottom-note"><ShieldAlert size={14} /><span>Preset-only interaction.<br /><b>No live predictions.</b></span></div>
        </aside>

        <section className="center-column">
          <div className="panel city-panel" data-tour="city">
            <div className="panel-heading city-heading"><div><span className="section-kicker">VIRTUAL SOCIETY <span className="live-dot" /></span><h2>Dhaka District 04 <span className="district-tag">ILLUSTRATIVE</span></h2></div><div className="city-tools"><button className="tool-button" title={cityMotion ? 'Pause city animations' : 'Play city animations'} onClick={() => setCityMotion(!cityMotion)}>{cityMotion ? <Pause size={13} /> : <Play size={13} />}</button><div className="layer-wrap"><button className={`tool-button ${showLayers ? 'tool-active' : ''}`} onClick={() => setShowLayers(!showLayers)}><Layers size={15} /> Layers</button>{showLayers && <div className="layer-menu">{['Financial stability', 'Employment', 'Household vulnerability', 'Economic activity'].map((option) => <button key={option} onClick={() => { setLayer(option); setShowLayers(false); }}><span className={layer === option ? 'layer-selected' : ''} />{option}</button>)}</div>}</div><button className="tool-button" title="Zoom out" onClick={() => setZoom(Math.max(.8, +(zoom - .1).toFixed(1)))}><ZoomOut size={15} /></button><span className="zoom-label">{Math.round(zoom * 100)}%</span><button className="tool-button" title="Zoom in" onClick={() => setZoom(Math.min(1.2, +(zoom + .1).toFixed(1)))}><ZoomIn size={15} /></button></div></div>
            <div className={`layer-banner layer-${layer.toLowerCase().replaceAll(' ', '-')}`}><span><i /> {layer.toUpperCase()} LAYER</span><small>PREDEFINED VISUAL STATE</small></div>
            <div className="city-canvas-wrap" style={{ '--city-zoom': zoom }}><CityIllustration scenarioId={cityScenarioId} activeLayer={layer} motion={cityMotion} onBuilding={setBuilding} onCitizen={openCitizen} /></div>
            <div className="city-panel-footer"><span><MapPin size={13} /> 06 DISTRICTS <i /> 500 CITIZENS</span><button className="city-reset" onClick={() => { setZoom(1); setBuilding(''); }}>Reset city view <RotateCcw size={12} /></button></div>
            {building && <div className="building-popover"><button onClick={() => setBuilding('')} aria-label="Close building information"><X size={13} /></button><span className="section-kicker">SELECTED LOCATION</span><strong>{building}</strong><small>Interactive city marker · {scenario.name} demo</small></div>}
          </div>

          <div className="panel playback-panel">
            <div className="playback-title"><div><span className="section-kicker">SCRIPTED DEMONSTRATION PLAYBACK</span><h3>Economic event timeline</h3></div><span className="scripted-chip"><span /> SCRIPTED</span></div>
            <div className="playback-stage"><span className="stage-count">STAGE {String(stage + 1).padStart(2, '0')} / 06</span><div><strong>{playbackStages[stage].title}</strong><p>{playbackStages[stage].note}</p></div></div>
            <div className="timeline-track" aria-label="Demo timeline">{playbackStages.map((item, index) => <button key={item.title} title={item.title} className={`timeline-dot ${index === stage ? 'current' : ''} ${index < stage ? 'complete' : ''}`} onClick={() => selectPlaybackStage(index)}><span>{String(index + 1).padStart(2, '0')}</span></button>)}</div>
            <div className="playback-controls"><div className="play-controls"><button className="play-button" onClick={() => { if (stage === playbackStages.length - 1) setStage(0); setPlaybackStarted(true); setPlaying(!playing); }} aria-label={playing ? 'Pause demo' : 'Play demo'}>{playing ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}</button><button className="text-control" onClick={() => { setStage(0); setPlaybackStarted(true); setPlaying(false); }}><RotateCcw size={13} /> Restart</button><button className="text-control" onClick={() => selectPlaybackStage(Math.max(0, stage - 1))}><ChevronLeft size={14} /> Prev</button><button className="text-control" onClick={() => selectPlaybackStage(Math.min(playbackStages.length - 1, stage + 1))}>Next <ChevronRight size={14} /></button></div><label className="speed-control">SPEED <select value={speed} onChange={(event) => setSpeed(event.target.value)}><option>0.5×</option><option>1×</option><option>2×</option></select></label></div>
          </div>
        </section>

        <aside className="right-column">
          <div className="panel indicators-panel"><div className="panel-heading"><div><span className="section-kicker">CITY SNAPSHOT</span><h2>Demo indicators</h2></div><span className="snapshot-date">06 / 26</span></div><p className="data-disclaimer"><span className="disclaimer-mark">i</span> Illustrative demo data — not live predictions</p>
            <div className="indicator-grid"><Metric label="Virtual population" value="500" unit="citizens" icon={<Users />} trend="fictional cohort" /><Metric label="Avg. monthly income" value={money(snapshot.income)} icon={<Wallet />} trend="per household" /><Metric label="Avg. monthly expenses" value={money(snapshot.expenses)} icon={<BarChart3 />} trend={`${scenario.id === 'normal' ? 'baseline' : 'preset snapshot'}`} /><Metric label="Accumulated savings" value={money(snapshot.savings)} icon={<Wallet />} trend="6-month example" /><Metric label="Unemployment" value={`${snapshot.unemployment}%`} icon={<Factory />} trend="illustrative" /><Metric label="Financial risk" value={`${snapshot.risk}%`} icon={<ShieldAlert />} trend="cohort example" critical={snapshot.risk > 30} /><Metric label="Inflation indicator" value={`${snapshot.inflation}%`} icon={<ArrowUpRight />} trend="scenario fixture" /><Metric label="Economic stability" value={`${snapshot.stability}%`} icon={<Gauge />} trend="visual indicator" positive={snapshot.stability > 75} /></div>
            <div className="insight-card" data-tour="insights"><div className="insight-title"><Sparkles size={14} /> ILLUSTRATIVE INSIGHT</div><p>{scenario.insight}</p><span>AUTHORED DEMO EXAMPLE</span></div>
          </div>
          <div className="panel citizens-panel" data-tour="citizens"><div className="panel-heading"><div><span className="section-kicker">CITIZEN EXPLORER</span><h2>Household examples</h2></div><button className="text-arrow" onClick={() => go('Citizens')}>View all <ArrowRight size={13} /></button></div><div className="mini-citizens">{citizens.slice(0, 3).map((person) => <button key={person.id} className="mini-citizen" onClick={() => openCitizen(person)}><Avatar person={person} /><span><strong>{person.name}</strong><small>{person.role} <i /> {person.group}</small></span><ArrowUpRight size={13} /></button>)}</div><button className="browse-citizens" onClick={() => go('Citizens')}>Explore 6 fictional citizen profiles <ArrowRight size={13} /></button></div>
          <div className="planned-mini" data-tour="planned"><div className="planned-mini-icon"><Sparkles size={15} /></div><div><strong>Proposed intelligence</strong><span>4 future capabilities · Planned, not implemented</span></div><button onClick={() => go('Analytics')} aria-label="Explore proposed intelligence"><ArrowRight size={14} /></button></div>
        </aside>
      </main>}

      {page === 'Analytics' && <AnalyticsPage scenario={scenario} snapshot={snapshot} severity={applied.severity} applied={applied} setApplied={setApplied} setScenarioId={setScenarioId} setSeverity={setSeverity} go={go} />}
      {page === 'Compare' && <ComparisonPage scenarioA={scenarioA} setScenarioA={setScenarioA} scenarioB={scenarioB} setScenarioB={setScenarioB} />}
      {page === 'Citizens' && <CitizensPage search={search} setSearch={setSearch} filteredCitizens={filteredCitizens} onSelect={openCitizen} />}

      <footer className="workspace-footer"><span><Logo small /> <i /> Frontend-only concept prototype</span><span>All content is fictional, predefined demonstration material. No predictions are generated.</span><button onClick={() => changeTourStep(0)}><Compass size={13} /> Guided demo</button></footer>
      {citizen && <CitizenDrawer person={citizen} onClose={() => setCitizen(null)} scenario={scenario} severity={applied.severity} />}
      {tourStep >= 0 && <TourModal step={tourStep} tour={tour} onChange={changeTourStep} autoTour={autoTour} onToggleAuto={() => setAutoTour(!autoTour)} />}
    </div>
  );
}

function Metric({ label, value, unit, icon, trend, critical, positive }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-icon">{icon}</span></div><div className={`metric-value ${critical ? 'metric-critical' : positive ? 'metric-positive' : ''}`}>{value}<small>{unit}</small></div><div className="metric-foot"><span className={critical ? 'trend-negative' : positive ? 'trend-positive' : ''}>{critical ? <ArrowUpRight size={11} /> : positive ? <ArrowDownRight size={11} /> : <i />}{trend}</span></div></div>;
}

function Avatar({ person, large = false }) {
  return <span className={`avatar ${large ? 'avatar-large' : ''}`} style={{ '--avatar-color': person.color }}>{person.initials}</span>;
}

function AnalyticsPage({ scenario, snapshot, severity, applied, setApplied, setScenarioId, setSeverity, go }) {
  const groups = [
    ['Low income', snapshot.groupSavings[0], '#e1a15b'],
    ['Middle income', snapshot.groupSavings[1], '#68bca1'],
    ['Higher income', snapshot.groupSavings[2], '#71a5d6'],
  ];
  const savingsTrend = scenario.snapshots[severity].savingsTrend;
  const vulnerableOccupations = occupationVulnerability[scenario.id];
  const spending = spendingBalance[scenario.id];
  return <main className="content-page analytics-page"><div className="page-title-row"><div><span className="section-kicker">ECONOMIC INTELLIGENCE / OVERVIEW</span><h1>Analytics & insights</h1><p>Static charts and authored examples for <b>{scenario.name}</b>. Explore the supporting story behind this snapshot.</p></div><div className="analytics-actions"><label><span>SCENARIO</span><select value={applied.scenarioId} onChange={(event) => { setScenarioId(event.target.value); setApplied((current) => ({ ...current, scenarioId: event.target.value })); }}>{scenarios.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label><span>SEVERITY</span><select value={severity} onChange={(event) => { setSeverity(event.target.value); setApplied((current) => ({ ...current, severity: event.target.value })); }}>{['Mild', 'Moderate', 'Severe'].map((item) => <option key={item}>{item}</option>)}</select></label><button className="button button-primary" onClick={() => go('Simulation')}>Open city simulation <ArrowRight size={15} /></button></div></div>
    <div className="analytics-notice"><ShieldAlert size={16} /><span><strong>Illustrative demo data — not live predictions.</strong> Charts use fixed fictional values and do not compute forecasts.</span><span>FIXTURE / 06</span></div>
    <div className="analytics-grid">
      <section className="panel chart-panel chart-wide"><ChartHeading title="Household savings by income group" label="6-MONTH EXAMPLE" /><div className="group-bars">{groups.map(([name, value, color]) => <div className="group-bar-row" key={name}><div><span>{name}</span><b>{money(value)}</b></div><div className="bar-track"><span style={{ width: `${Math.min(100, value / 1250)}%`, background: color }} /></div></div>)}</div><div className="chart-caption">Illustrative accumulated savings · Taka (৳) · authored comparison</div></section>
      <section className="panel chart-panel"><ChartHeading title="Financial risk distribution" label="FICTIONAL COHORT" /><DonutChart value={snapshot.risk} /><div className="chart-legend"><span><i className="legend-risk" /> Higher risk <b>{snapshot.risk}%</b></span><span><i className="legend-safe" /> Lower risk <b>{100 - snapshot.risk}%</b></span></div></section>
      <section className="panel chart-panel chart-wide"><ChartHeading title="Savings over six months" label={`${scenario.name.toUpperCase()} / ${severity.toUpperCase()}`} /><div className="savings-trend">{savingsTrend.map((value, index) => <div className="trend-month" key={`${index}-${value}`}><span className="trend-value">{money(value)}</span><i style={{ height: `${Math.max(28, value / 440)}px` }} /><small>M{index + 1}</small></div>)}</div><div className="chart-caption">Pre-authored monthly example values · final value matches this scenario snapshot</div></section>
      <section className="panel chart-panel"><ChartHeading title="Employment distribution" label="DEMO SNAPSHOT" /><div className="employment-chart"><div className="employment-stat"><strong>{100 - snapshot.unemployment}%</strong><span>Illustratively employed</span></div><div className="employment-track"><span style={{ width: `${100 - snapshot.unemployment}%` }} /></div><div className="employment-key"><span><i /> Employed / self-employed</span><span><i /> Unemployed</span></div><p>Distribution is an authored example for a fictional cohort of 500.</p></div></section>
      <section className="panel chart-panel chart-wide"><ChartHeading title="Household expenditure breakdown" label="MONTHLY / FICTIONAL" /><div className="expense-chart">{[['Food & groceries', 34, '#76bea2'], ['Housing', 27, '#77a5d0'], ['Transport', 15, '#d7ae69'], ['Education & health', 14, '#bd93bb'], ['Other', 10, '#71817d']].map(([label, amount, color]) => <div className="expense-row" key={label}><span>{label}</span><div className="expense-track"><i style={{ width: `${amount}%`, background: color }} /></div><b>{amount}%</b></div>)}</div><div className="chart-caption">Illustrative expense share · fixed example values</div></section>
      <section className="panel chart-panel"><ChartHeading title="Essential vs flexible spending" label="HOUSEHOLD EXAMPLE" /><div className="spending-balance"><div className="spending-balance-head"><span>ESSENTIALS <b>{spending[0]}%</b></span><span>FLEXIBLE <b>{spending[1]}%</b></span></div><div className="spending-balance-track"><i style={{ width: `${spending[0]}%` }} /><i style={{ width: `${spending[1]}%` }} /></div><p>Illustrative share of example monthly household spending.</p></div></section>
      <section className="panel chart-panel"><ChartHeading title="Vulnerability by occupation" label="AUTHORED EXAMPLE" /><div className="occupation-chart">{vulnerableOccupations.map(([role, score]) => <div key={role}><span>{role}</span><div><i style={{ width: `${score}%` }} /></div><b>{score}</b></div>)}</div><div className="chart-caption">Fixed illustrative indicators · not a risk model</div></section>
      <section className="panel chart-panel insight-analytics" data-tour="insights"><ChartHeading title="A human-scale takeaway" label="AUTHORED INSIGHT" /><div className="big-quote">“</div><p>{scenario.insight}</p><span>Illustrative example · not generated by AI</span></section>
      <section className="panel chart-panel" data-tour="planned"><ChartHeading title="Future intelligence modules" label="PLANNED ONLY" /><div className="module-list">{[['A* Search','Route planning'],['Constraint Satisfaction','Skills & vacancies'],['Logistic Regression','Risk classification'],['Agent-Based Simulation','Collective responses']].map(([name, desc]) => <div key={name}><Sparkles size={14} /><span><b>{name}</b><small>{desc}</small></span><em>PLANNED</em></div>)}</div><div className="chart-caption">No algorithms or models are implemented here.</div></section>
    </div>
  </main>;
}

function ChartHeading({ title, label }) { return <div className="chart-heading"><div><span className="section-kicker">{label}</span><h2>{title}</h2></div><span className="chart-more" title="This chart uses fixed illustrative data." aria-label="Chart fixture information"><CircleHelp size={14} /></span></div>; }

function DonutChart({ value }) {
  return <div className="donut-wrap"><svg viewBox="0 0 160 160" aria-label={`Illustrative risk share ${value} percent`}><circle cx="80" cy="80" r="58" fill="none" stroke="#283733" strokeWidth="13" /><circle cx="80" cy="80" r="58" fill="none" stroke="#e2a35a" strokeWidth="13" strokeDasharray={`${(value / 100) * 364} 364`} strokeLinecap="round" transform="rotate(-90 80 80)" /><text x="80" y="76" textAnchor="middle" className="donut-number">{value}%</text><text x="80" y="98" textAnchor="middle" className="donut-caption">AT RISK</text></svg></div>;
}

function ComparisonPage({ scenarioA, setScenarioA, scenarioB, setScenarioB }) {
  const left = scenarios.find((item) => item.id === scenarioA) || scenarios[0];
  const right = scenarios.find((item) => item.id === scenarioB) || scenarios[1];
  const a = left.snapshots.Moderate;
  const b = right.snapshots.Moderate;
  const compareRows = [
    ['Avg. accumulated savings', money(a.savings), money(b.savings), a.savings, b.savings, false],
    ['Monthly household expenses', money(a.expenses), money(b.expenses), a.expenses, b.expenses, true],
    ['Financial risk indicator', `${a.risk}%`, `${b.risk}%`, a.risk, b.risk, true],
    ['Unemployment indicator', `${a.unemployment}%`, `${b.unemployment}%`, a.unemployment, b.unemployment, true],
  ];
  return <main className="content-page comparison-page"><div className="page-title-row"><div><span className="section-kicker">ECONOMIC INTELLIGENCE / COMPARISON</span><h1>Two scenarios. Different pressures.</h1><p>Compare authored demo snapshots across fictional household groups. No values are calculated from user inputs.</p></div><span className="fixed-data-pill"><span /> PREDEFINED FIXTURES</span></div>
    <div className="compare-selectors"><ScenarioSelect label="SCENARIO A" value={scenarioA} onChange={setScenarioA} /><div className="versus">VS</div><ScenarioSelect label="SCENARIO B" value={scenarioB} onChange={setScenarioB} /></div>
    <div className="compare-snapshot-grid"><CompareSnapshot item={left} snapshot={a} tone="left" /><div className="compare-middle">VS</div><CompareSnapshot item={right} snapshot={b} tone="right" /></div>
    <section className="panel comparison-table" data-tour="analytics"><div className="chart-heading"><div><span className="section-kicker">SIDE-BY-SIDE SNAPSHOT</span><h2>Household indicators</h2></div><span className="snapshot-date">MODERATE PRESET</span></div>
      {compareRows.map(([label, valueA, valueB, numericA, numericB, lowerIsBetter]) => <div className="compare-row" key={label}><span>{label}</span><strong className={(lowerIsBetter ? numericA <= numericB : numericA >= numericB) ? 'compare-better' : ''}>{valueA}</strong><div className="compare-row-track" title={`${left.name}: ${valueA} · ${right.name}: ${valueB}`}><i style={{ width: `${Math.min(100, numericA / Math.max(numericA, numericB) * 100)}%` }} /><i className="compare-row-other" style={{ width: `${Math.min(100, numericB / Math.max(numericA, numericB) * 100)}%` }} /></div><strong className={(lowerIsBetter ? numericB < numericA : numericB > numericA) ? 'compare-better' : ''}>{valueB}</strong></div>)}
      <div className="group-comparison"><div className="group-comparison-title"><span className="section-kicker">ACCUMULATED SAVINGS BY FICTIONAL INCOME GROUP</span><span>৳ / illustrative snapshot</span></div><div className="group-comparison-head"><span>Group</span><span>{left.name}</span><span>{right.name}</span></div>{[['Lower income',left.low,right.low],['Middle income',left.middle,right.middle],['Higher income',left.high,right.high]].map(([label,x,y])=><div className="group-comparison-row" key={label}><span>{label}</span><strong>{money(x)}</strong><strong>{money(y)}</strong></div>)}</div>
    </section>
    <div className="compare-takeaway"><Sparkles size={18} /><div><span className="section-kicker">ILLUSTRATIVE TAKEAWAY</span><p>{right.id === 'food' ? 'The same food price shock can take a larger share of a lower-income household’s flexible budget, while a stronger savings buffer may offer more room to adapt.' : right.insight}</p><small>Authored example, not a validated prediction.</small></div></div>
  </main>;
}

function ScenarioSelect({ label, value, onChange }) { return <label className="scenario-select"><span className="section-kicker">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}>{scenarios.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>; }
function CompareSnapshot({ item, snapshot, tone }) { return <div className={`compare-snapshot ${tone}`}><div className="compare-snapshot-head"><span className={`scenario-icon ${item.tone}`}>{item.icon}</span><span><small>{tone === 'left' ? 'BASELINE / DEMO A' : 'SCENARIO / DEMO B'}</small><strong>{item.name}</strong></span></div><div className="compare-big-stat"><span>ACCUMULATED SAVINGS</span><strong>{money(snapshot.savings)}</strong><small>fictional 6-month example</small></div><div className="compare-small-stats"><span>Household expenses <b>{money(snapshot.expenses)}</b></span><span>Financial risk <b>{snapshot.risk}%</b></span><span>Employment <b>{100 - snapshot.unemployment}%</b></span></div></div>; }

function CitizensPage({ search, setSearch, filteredCitizens, onSelect }) {
  return <main className="content-page citizens-page"><div className="page-title-row"><div><span className="section-kicker">ECONOMIC INTELLIGENCE / PEOPLE</span><h1>Citizen explorer</h1><p>Six fictional profiles to make economic concepts tangible. Names, finances, and responses are demonstration examples.</p></div><span className="fixed-data-pill"><Users size={13} /> 06 FICTIONAL PROFILES</span></div>
    <div className="citizen-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, occupation, or income group" aria-label="Search citizens" /><span>{filteredCitizens.length} profiles</span></div>
    <div className="citizen-grid">{filteredCitizens.map((person) => <button key={person.id} className="citizen-card" onClick={() => onSelect(person)}><div className="citizen-card-top"><Avatar person={person} large /><span className={`risk-tag risk-${person.risk.toLowerCase()}`}>{person.risk} risk</span></div><h2>{person.name}</h2><p>{person.role} <i /> {person.age} years</p><div className="citizen-card-group"><span>{person.group}</span><span>Family of {person.family}</span></div><div className="citizen-card-finance"><span>MONTHLY INCOME <b>{money(person.income)}</b></span><span>MONTHLY EXPENSES <b>{money(person.expenses)}</b></span></div><div className="citizen-card-foot"><span>{person.status}</span><span>View profile <ArrowRight size={13} /></span></div></button>)}</div>
    <div className="citizen-disclaimer"><span className="disclaimer-mark">i</span> Citizen details and economic responses are fictional, authored examples—not generated predictions.</div>
  </main>;
}

function CitizenDrawer({ person, onClose, scenario, severity }) {
  const foodShock = scenario.id === 'food';
  const [foodExpenses, foodSurplus] = foodShockCitizenSnapshots[person.id][severity];
  return <div className="drawer-backdrop" onClick={onClose}><aside className="citizen-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><span className="section-kicker">FICTIONAL CITIZEN PROFILE</span><button className="icon-button" onClick={onClose} aria-label="Close citizen profile"><X size={18} /></button></div><div className="drawer-profile"><Avatar person={person} large /><div><h2>{person.name}</h2><p>{person.role} · {person.age} years old</p><span>{person.group} <i /> Family of {person.family}</span></div></div><div className="profile-status-row"><span><i className="status-dot" /> {person.status}</span><span className={`risk-tag risk-${person.risk.toLowerCase()}`}>{person.risk} risk</span></div><div className="drawer-finance-grid"><div><small>MONTHLY INCOME</small><strong>{money(person.income)}</strong></div><div><small>MONTHLY EXPENSES</small><strong>{money(person.expenses)}</strong></div><div><small>ACCUMULATED SAVINGS</small><strong>{money(person.savings)}</strong></div><div><small>EXAMPLE DEBT</small><strong>{money(person.debt)}</strong></div></div><div className="drawer-section"><span className="section-kicker">BEFORE / AFTER · {scenario.name.toUpperCase()}</span>{foodShock ? <><div className="before-after"><div><small>BASELINE EXPENSES</small><strong>{money(person.expenses)}</strong><span>Surplus {money(person.monthlySurplus)}</span></div><ArrowRight size={17} /><div className="after-cell"><small>{severity.toUpperCase()} DEMO EXAMPLE</small><strong>{money(foodExpenses)}</strong><span>Surplus {money(foodSurplus)}</span></div></div><p className="drawer-note">{person.id === 'rohan' && severity === 'Moderate' ? 'Food Price Shock example: expenses increase from ৳22,000 to ৳25,500; monthly surplus shifts from ৳8,000 to ৳4,500.' : `Pre-authored ${severity.toLowerCase()}-severity household example. All displayed values are static fixtures.`}</p></> : <div className="comparison-unavailable">A citizen-level before/after example is authored for Food Price Shock. This scenario’s fixed impact is shown in the city snapshot.</div>}</div><div className="drawer-section response-section"><span className="section-kicker">FINANCIAL GOAL</span><p className="goal-text">{person.goal}</p><span className="section-kicker">ILLUSTRATIVE RESPONSE</span><div className="response-note"><Sparkles size={15} /><p>{foodShock ? person.response : 'Example response to explore: review flexible spending while prioritizing essential household costs.'}</p></div></div><div className="drawer-disclaimer">Illustrative demo content · Not live predictions</div></aside></div>;
}

function TourModal({ step, tour, onChange, autoTour, onToggleAuto }) {
  const current = tour[step];
  return <div className="tour-backdrop"><section className="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title"><div className="tour-top"><span className="tour-brand"><Compass size={15} /> GUIDED DEMO</span><button onClick={() => onChange(-1)} aria-label="Skip tour"><X size={16} /></button></div><div className="tour-progress"><i style={{ width: `${((step + 1) / tour.length) * 100}%` }} /></div><span className="section-kicker">STEP {String(step + 1).padStart(2, '0')} / {String(tour.length).padStart(2, '0')}</span><h2 id="tour-title">{current.title}</h2><p>{current.body}</p><div className="tour-focus"><span className="focus-pulse" /> FOCUS AREA <b>{current.target.toUpperCase()}</b></div><div className="tour-footer"><div className="tour-footer-left"><button className="text-control" onClick={() => onChange(-1)}>Skip tour</button><button className={`auto-tour-toggle ${autoTour ? 'enabled' : ''}`} onClick={onToggleAuto}><span>{autoTour ? <Check size={10} /> : null}</span>Auto-advance · 68 sec</button></div><div><button className="icon-button" disabled={step === 0} onClick={() => onChange(step - 1)} aria-label="Previous tour step"><ChevronLeft size={16} /></button><button className="button button-primary" onClick={() => step === tour.length - 1 ? onChange(-1) : onChange(step + 1)}>{step === tour.length - 1 ? 'Finish tour' : 'Next step'} <ChevronRight size={14} /></button></div></div></section></div>;
}

function Footer() { return <footer className="landing-footer"><Logo small /><span>SIMULATE SOCIETY. UNDERSTAND THE ECONOMY.</span><span>© NAGAR / PROTOTYPE CONCEPT</span></footer>; }

export default App;
