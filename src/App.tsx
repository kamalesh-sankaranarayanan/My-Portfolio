import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import { ArrowDown, ArrowUp, Check, ChevronDown, Code2, Copy, Download, ExternalLink, Mail, Menu, Pause, Play, Phone, Rocket, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { achievements, certificates, companies, experiences, heroStats, navItems, profile, projects, skills } from './data/portfolio';
import { PortfolioTerminal } from './components/PortfolioTerminal';

const rise = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 }
};

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={rise} transition={{ duration: 0.55 }}>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <span>{copy}</span>}
    </motion.div>
  );
}

function Pill({ children }: { children: string }) {
  return <span className="pill">{children}</span>;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [query, setQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [motionPaused, setMotionPaused] = useState(false);
  const { scrollYProgress } = useScroll();
  const filteredProjects = projects.filter((project) => {
    const matchesFilter = projectFilter === 'All' || (projectFilter === 'Live demos' ? Boolean(project.live) : !project.live);
    return matchesFilter && [project.title, project.category, ...project.tech].join(' ').toLowerCase().includes(query.trim().toLowerCase());
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timeout = window.setTimeout(() => setCopyState('idle'), 4000);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  }

  function exploreSkill(skill: string) {
    setQuery(skill);
    setProjectFilter('All');
    document.getElementById('projects')?.scrollIntoView();
    document.querySelector<HTMLInputElement>('.project-search input')?.focus({ preventScroll: true });
  }

  function resetProjects() {
    setQuery('');
    setProjectFilter('All');
  }

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
    <main className={motionPaused ? 'motion-paused' : ''} onClick={(event) => {
      if ((event.target as Element).closest('a[href="#projects"]')) resetProjects();
    }}>
      <div className="tech-traces" aria-hidden="true"><i /><i /><i /></div>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />

      <nav className="nav glass" aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); } }}>
        <a className="brand" href="#top" aria-label="Kamalesh home" onClick={() => setMenuOpen(false)}>KS<span className="brand-label">KAMALESH<span>SOFTWARE ENGINEERING</span></span></a>
        <button id="menu-toggle" type="button" className="icon-button menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="section-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        <div id="section-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} aria-current={activeSection === item.toLowerCase() ? 'location' : undefined}>{item}</a>)}
        </div>
        <button type="button" className="icon-button motion-toggle" aria-label={motionPaused ? 'Enable motion' : 'Pause motion'} title={motionPaused ? 'Enable motion' : 'Pause motion'} aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}>{motionPaused ? <Play size={16} /> : <Pause size={16} />}</button>
      </nav>

      <section id="top" className="hero section">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={rise} transition={{ duration: 0.65 }}>
          <div className="status-chip"><span /> Open to Backend / Software Engineering roles</div>
          <p className="eyebrow">Backend / AI Systems / Cloud / IoT / Streaming / DSA</p>
          <h1>{profile.name.split(' ')[0]} <span className="family-name">{profile.name.split(' ').slice(1).join(' ')}</span></h1>
          <h3>Backend-focused CSE student building AI, cloud, IoT, and adaptive streaming projects.</h3>
          <p className="hero-text">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects"><Rocket size={18} /> Explore Projects</a>
            <a className="secondary-btn" href={profile.resume} download="Kamalesh-Sankaranarayanan-Resume.pdf"><Download size={18} /> Download Resume</a>
            <a className="secondary-btn" href={profile.resume} target="_blank" rel="noreferrer"><ExternalLink size={18} /> View Resume</a>
            <a className="secondary-btn" href={profile.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
          </div>
          <div className="hero-stats">
            {heroStats.map((stat) => <div className="mini-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </motion.div>

        <motion.div className="system-card glass" initial={{ opacity: 0, scale: 0.92, rotate: 1 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.75 }}>
          <div className="terminal-top"><span /><span /><span /></div>
          <div className="code-label">portfolio.kernel.ts</div>
          <pre>{`const kamalesh = {\n  role: "Backend Software Engineer",
  education: "PSG iTech - CSE - ${heroStats.find((stat) => stat.label === 'CGPA')?.value} CGPA",
  currentOffer: "Infosys DSE",
  focus: ["DSA", "Backend APIs", "AI Workflows", "Streaming"],
  nextLearning: ["System Design", "Distributed Systems"],
  mission: "ship useful products, not templates"
};`}</pre>
          <div className="signal-grid">
            <div><ShieldCheck /><span>No active backlogs</span></div>
            <div><Sparkles /><span>Live deployments</span></div>
            <div><Code2 /><span>Public GitHub</span></div>
          </div>
          <PortfolioTerminal />
        </motion.div>
        <a className="scroll-cue" href="#about" aria-label="Go to About"><ArrowDown /></a>
      </section>

      <section id="about" className="section about-section">
        <SectionHeading eyebrow="About" title="Engineering with purpose." />
        <div className="about-grid">
          <div className="about-card glass large-card">
            <h4>Engineering Focus</h4>
            <p>Final-year B.E. Computer Science and Engineering student at PSG Institute of Technology and Applied Research with hands-on experience in Flask backends, AI workflows, IoT dashboards, databases, cloud deployment, and DSA practice.</p>
          </div>
          <div className="about-card glass">
            <h4>Target Role</h4>
            <p>Backend Software Engineer with a long-term path toward distributed systems, cloud infrastructure, practical AI-enabled products, and media infrastructure. IntelliStream is my current proof of adaptive streaming and ABR experimentation.</p>
          </div>
          <div className="about-card glass">
            <h4>Current Proof</h4>
            <p>Infosys DSE offer, HackWithInfy interview round, OCI certification, AI internship, Ideathon finalist, and multiple live deployed projects.</p>
          </div>
        </div>
        <div className="company-strip glass">
          <p className="company-caption">Companies I'm interested in</p>
          {companies.map((company) => <span key={company}>{company}</span>)}
        </div>
      </section>

      <section id="skills" className="section">
        <SectionHeading eyebrow="Skills" title="My engineering toolkit." />
        <div className="skills-grid">
          {skills.map(({ group, icon: Icon, items }) => (
            <motion.div className="skill-card glass" key={group} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise}>
              <div className="skill-head"><Icon /><h4>{group}</h4></div>
              <div className="pill-row">{items.map((item) => projects.some((project) => project.tech.some((tech) => tech.toLowerCase() === item.toLowerCase()))
                ? <button type="button" className="pill skill-link" key={item} title={`Explore ${item} projects`} aria-label={`Explore ${item} projects`} onClick={() => exploreSkill(item)}>{item}<Search size={12} aria-hidden="true" /></button>
                : <Pill key={item}>{item}</Pill>)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="experience" className="section timeline-section">
        <SectionHeading eyebrow="Experience" title="Internships and practical learning experience." />
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.article className="timeline-card glass" key={exp.role} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={rise} transition={{ delay: index * 0.08 }}>
              <div className="timeline-index">0{index + 1}</div>
              <div>
                <p className="type-label">{exp.type} - {exp.period}</p>
                <h3>{exp.role} - {exp.company}</h3>
                <p>{exp.summary}</p>
                <ul>{exp.impact.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <SectionHeading eyebrow="Projects" title="Systems I've built." />
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {['All', 'Live demos', 'Repository / concept'].map((filter) => (
              <button key={filter} type="button" aria-pressed={projectFilter === filter} onClick={() => { setProjectFilter(filter); if (filter === 'All') setQuery(''); }}>{filter}</button>
            ))}
          </div>
          <div className="project-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search projects by name or technology" placeholder="Search projects or stack" value={query} onChange={(event) => setQuery(event.target.value)} />
            {query && <button type="button" title="Clear search" aria-label="Clear search" onClick={() => setQuery('')}><X size={18} /></button>}
          </div>
        </div>
        <div className="project-results"><p className="project-count" role="status">{filteredProjects.length} of {projects.length} projects{query.trim() ? ` matching "${query.trim()}"` : ''}</p>
          {(query || projectFilter !== 'All') && <button type="button" className="reset-projects" onClick={resetProjects}><X size={14} /> Show all projects</button>}
        </div>
        {filteredProjects.length === 0 && <div className="empty-projects"><p>No projects match this search.</p><button className="secondary-btn" onClick={() => { setQuery(''); setProjectFilter('All'); }}>Reset filters</button></div>}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article className="project-card glass" key={project.title} initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.16) }}>
                <div className="project-visual">
                  <Icon />
                  <span>{project.category}</span>
                  <em>{project.status}</em>
                </div>
                <div className="project-body">
                  <div className="project-title-row"><h3>{project.title}</h3></div>
                  <p className="one-liner">{project.oneLiner}</p>
                  <p className="description">{project.description}</p>
                  <div className="pill-row">{project.tech.map((tech) => <Pill key={tech}>{tech}</Pill>)}</div>
                  <details className="technical-details">
                  <summary>Technical deep dive <ChevronDown size={18} /></summary>
                  <h4 className="architecture-heading">Architecture & implementation</h4>
                  <ol className="architecture-flow">
                    {project.architecture.map((step, stepIndex) => <li key={step} style={{ animationDelay: `${stepIndex * 45}ms` }}><span>{step}</span></li>)}
                  </ol>
                  <div className="project-details">
                    <div><strong>Features</strong>{project.features.map((x) => <small key={x}>{x}</small>)}</div>
                    <div><strong>Challenges</strong>{project.challenges.map((x) => <small key={x}>{x}</small>)}</div>
                    <div><strong>Roadmap</strong>{project.roadmap.map((x) => <small key={x}>{x}</small>)}</div>
                  </div>
                  </details>
                  <div className="project-actions">
                    {project.live ? <a className="primary-btn" href={project.live} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={16} /></a> : <span className="disabled-btn">Demo coming soon</span>}
                    {project.github ? <a className="secondary-btn" href={project.github} target="_blank" rel="noreferrer">Source <Code2 size={16} /></a> : <span className="disabled-btn">Planned repo</span>}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="certificates" className="section certificates-section">
        <SectionHeading eyebrow="Certificates" title="Credentials & continuous learning." />
        <div className="certificates-grid">
          {certificates.map(({ title, issuer, date, category, credential, link, icon: Icon }, index) => (
            <motion.article className="certificate-card glass" key={title} initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.16) }}>
              <a className="certificate-preview" href={link} target="_blank" rel="noreferrer" aria-label={`View ${title}`}><img src={/\.pdf$/i.test(link) ? `/certificates/previews/${decodeURIComponent(link.split('/').pop()!).replace(/\.pdf$/i, '.png')}` : link} alt={title} loading="lazy" width="640" height="400" /></a>
              <div className="certificate-icon"><Icon /></div>
              <div className="certificate-body">
                <span>{category}</span>
                <h3>{title}</h3>
                <p>{issuer} - {date}</p>
                <small>{credential}</small>
              </div>
              {link ? (
                <a className="certificate-link" href={link} target="_blank" rel="noreferrer" aria-label={`Open certificate for ${title}`}>
                  <ExternalLink size={18} />
                </a>
              ) : (
                <span className="certificate-link is-empty" aria-label="Certificate link not added yet">
                  <ExternalLink size={18} />
                </span>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      <section id="proof" className="section proof-section">
        <SectionHeading eyebrow="Proof" title="Achievements and participation highlights." />
        <div className="proof-grid">
          {achievements.map(({ title, icon: Icon }) => <div className="proof-card glass" key={title}><Icon /><span>{title}</span></div>)}
        </div>
      </section>

      <section id="github" className="section github-section">
        <SectionHeading eyebrow="GitHub + Coding" title="Beyond the finished project." />
        <div className="github-layout">
          <div className="github-card glass">
            <h3>GitHub: {profile.githubUser}</h3>
            <p>Public repositories include IntelliStream, MindCare AI, IoT Water Monitoring, AQI Prediction, restaurant management, and additional engineering practice projects.</p>
            <div className="profile-buttons">
              <a className="primary-btn" href={profile.github} target="_blank" rel="noreferrer">Open GitHub <ExternalLink size={16} /></a>
              <a className="secondary-btn" href={profile.leetcode} target="_blank" rel="noreferrer">Open LeetCode <ExternalLink size={16} /></a>
            </div>
          </div>
          <div className="leetcode-card glass">
            <h3>LeetCode Progress</h3>
            <div className="leetcode-stats">
              <strong>250+</strong><span>problems solved across C++, C, and Python</span>
            </div>
            <p>Strongest visible areas: arrays, hash tables, DFS, trees, dynamic programming, backtracking, strings, and two pointers.</p>
            <div className="leetcode-focus">
              {['Arrays', 'Hash Tables', 'Trees', 'DFS', 'DP', 'Backtracking', 'Strings', 'Two Pointers'].map((topic) => <Pill key={topic}>{topic}</Pill>)}
            </div>
            <a className="leetcode-profile-link" href={profile.leetcode} target="_blank" rel="noreferrer">
              View LeetCode Profile <ExternalLink size={16} />
            </a>
          </div>
        </div>
        <div className="coding-practice-grid">
          <div className="practice-card glass">
            <strong>Consistency</strong>
            <span>Regular DSA practice with solved problems visible on LeetCode.</span>
          </div>
          <div className="practice-card glass">
            <strong>Languages Used</strong>
            <span>C++, C, and Python for problem solving and implementation practice.</span>
          </div>
          <div className="practice-card glass">
            <strong>Interview Focus</strong>
            <span>Arrays, strings, trees, DFS, dynamic programming, and backtracking.</span>
          </div>
        </div>
        <div className="github-metrics glass">
          <div>
            <strong>Public work</strong>
            <span>Streaming systems, AI apps, IoT dashboards, ML dashboards, backend tools</span>
          </div>
          <div>
            <strong>Main languages</strong>
            <span>Python, C++, C, JavaScript</span>
          </div>
          <div>
            <strong>Backend stack</strong>
            <span>Spring Boot, FastAPI, Flask, PostgreSQL, Docker, REST APIs</span>
          </div>
          <div>
            <strong>Coding practice</strong>
            <span>250+ LeetCode problems with DSA focus</span>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <SectionHeading eyebrow="Contact" title="Open to backend internships and entry-level software roles." />
        <div className="contact-card glass">
          <p>I am looking for opportunities where I can work on backend systems, AI-enabled products, cloud applications, databases, APIs, streaming systems, and distributed-systems learning.</p>
          <div className="contact-actions">
            <a className="primary-btn" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
            <button type="button" className="icon-button copy-email" onClick={copyEmail} title={copyState === 'copied' ? 'Email copied' : 'Copy email address'} aria-label={copyState === 'copied' ? 'Email copied' : 'Copy email address'}>{copyState === 'copied' ? <Check size={18} /> : <Copy size={18} />}</button>
            <a className="secondary-btn" href={`tel:${profile.phone}`}><Phone size={18} /> {profile.phone}</a>
            <a className="secondary-btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={16} /></a>
          </div>
          <p className="copy-status" role="status">{copyState === 'copied' ? 'Email address copied.' : copyState === 'error' ? `Clipboard unavailable. Email: ${profile.email}` : ''}</p>
        </div>
      </section>

      <footer>Copyright 2026 {profile.name}. Built as a software engineering portfolio.</footer>
      {activeSection !== 'top' && <a className="back-to-top" href="#top" title="Back to top" aria-label="Back to top"><ArrowUp size={20} /></a>}
    </main>
    </MotionConfig>
  );
}
