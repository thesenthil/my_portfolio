import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderer } from './renderer'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))
app.get('/Senthil_Resume.pdf', serveStatic({ path: './public/Senthil_Resume.pdf' }))

app.use(renderer)

app.post('/api/contact', async (c) => {
  try {
    const body = await c.req.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return c.json({ success: false, error: 'All fields are required.' }, 400)
    }

    const endpoint = 'https://formspree.io/f/xvzenjwb'
    const bodyString = `name=${encodeURIComponent(String(name))}&email=${encodeURIComponent(String(email))}&subject=${encodeURIComponent(String(subject))}&message=${encodeURIComponent(String(message))}`

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
        'Origin': 'https://senthil-portfolio.pages.dev'
      },
      body: bodyString
    })

    if (res.ok) {
      return c.json({ success: true, message: 'Thank you! Your message has been delivered directly to my email.' })
    } else {
      const data = (await res.json().catch(() => ({}))) as any
      const errorMessage = data.errors 
        ? data.errors.map((e: any) => e.message || e.code || 'Form field validation failed').join(', ') 
        : (data.error || 'Failed to deliver message via Formspree.')
      return c.json({ success: false, error: errorMessage }, 500)
    }
  } catch (err: any) {
    console.error('Contact API error:', err)
    const errText = err instanceof Error ? err.message : String(err)
    return c.json({ success: false, error: `Worker exception: ${errText}` }, 500)
  }
})

app.get('/', (c) => {
  return c.render(
    <>
      <div class="noise"></div>
      <div class="gradient-mesh"></div>

      <div class="cursor-dot"></div>
      <div class="cursor-ring"></div>

      <div class="scroll-progress-h"></div>

      <nav id="main-nav">
        <div class="logo magnetic" id="logo-theme-toggle">
          S.
          <div class="logo-hint">Click to change accent color</div>
        </div>

        <div class="nav-overlay" id="nav-overlay"></div>

        <div class="nav-links" id="nav-links">
          <a href="#about" class="nav-link magnetic">About</a>
          <a href="#skills" class="nav-link magnetic">Skills</a>
          <a href="#education" class="nav-link magnetic">Education</a>
          <a href="#projects" class="nav-link magnetic">Projects</a>
          <a href="#experience" class="nav-link magnetic">Experience</a>
          <a href="#achievements" class="nav-link magnetic">Achievements</a>
          <a href="#contact" class="nav-link magnetic">Contact</a>
        </div>

        <div class="nav-right">
          <button class="theme-toggle-btn magnetic" id="theme-toggle" aria-label="Toggle dark / light mode">
            <i class="fas fa-moon"></i>
            <i class="fas fa-sun"></i>
          </button>
          <button class="hamburger" id="hamburger" aria-label="Toggle navigation menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section id="hero" class="container">
        <div class="hero-content">
          <div class="avatar-slot reveal">S</div>
          <span class="hero-eyebrow reveal" style="transition-delay:0.05s;">Pre-Final Year CSE Student · Open to Opportunities</span>
          <h1 class="hero-title reveal" style="transition-delay: 0.1s;">
            Hi, I'm <span class="text-accent scramble-text" data-value="Senthil">Senthil</span>
          </h1>
          <p class="hero-subtitle reveal" style="transition-delay: 0.2s;">
            A Computer Science Engineering student building full-stack &amp; AI/ML powered products —
            from real-time computer vision systems to end-to-end web applications. I don't give up on a
            problem until it's solved.
          </p>
          <div class="hero-btns reveal" style="transition-delay: 0.3s;">
            <a href="#projects" class="btn btn-primary magnetic">Explore Work</a>
            <a href="/Senthil_Resume.pdf" class="btn btn-secondary magnetic" target="_blank" rel="noopener" download>
              <i class="fas fa-download"></i> Download Resume
            </a>
          </div>
          <div class="hero-meta reveal" style="transition-delay: 0.4s;">
            <span><i class="fas fa-location-dot text-accent"></i> Dehradun, Uttarakhand</span>
            <span><i class="fas fa-graduation-cap text-accent"></i> B.Tech CSE, Uttaranchal University</span>
            <span><i class="fas fa-briefcase text-accent"></i> Software Development Intern</span>
          </div>
        </div>
        <a href="#about" class="scroll-cue magnetic"><span>Scroll</span><i class="fas fa-chevron-down"></i></a>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" class="container">
        <div class="section-header reveal">
          <span class="section-tag">Who I Am</span>
          <h2 class="section-title">About Me</h2>
        </div>

        <div class="bento-grid">
          <div class="bento-cell about-cell-main reveal">
            <h3 class="font-display" style="font-size: 1.4rem; margin-bottom: 1.2rem;">My Journey</h3>
            <p class="text-muted" style="margin-bottom: 1rem;">
              I'm currently a pre-final year B.Tech Computer Science Engineering student at Uttaranchal
              University, Dehradun, originally from Ayodhya. I come from a supportive family that has
              always pushed me toward discipline, education and continuous self-improvement — and that
              shows in how I approach my work.
            </p>
            <p class="text-muted" style="margin-bottom: 1rem;">
              I have a strong foundation in Data Structures &amp; Algorithms using C++, Java and Python,
              and I regularly practice problem-solving to sharpen my logic. Alongside that, I'm learning
              full-stack development — both front-end and back-end — and I genuinely enjoy figuring out
              how real applications are built and how technology can solve everyday problems.
            </p>
            <p class="text-muted">
              One of my biggest strengths is that I don't give up easily — when I get stuck on a problem,
              I keep working at it until it's solved. I'm a quick learner, I stay positive, and I try to
              improve a little every day. My goal is to become a skilled software engineer at a reputed
              company where I can apply what I know, keep growing, and contribute meaningfully.
            </p>
          </div>

          <div class="bento-cell about-cell-stat reveal" style="transition-delay: 0.1s;">
            <div class="stat-num" data-target="9.2">0</div>
            <div class="text-muted font-display" style="letter-spacing: 1px; text-transform: uppercase; font-size: 0.85rem;">CGPA</div>
          </div>

          <div class="bento-cell about-cell-stat reveal" style="transition-delay: 0.2s;">
            <div class="stat-num" data-target="9" data-suffix="+">0</div>
            <div class="text-muted font-display" style="letter-spacing: 1px; text-transform: uppercase; font-size: 0.85rem;">Projects Built</div>
          </div>

          <div class="bento-cell reveal" style="transition-delay: 0.3s; grid-column: span 2; display: flex; align-items: center; justify-content: center; text-align: center;">
            <div>
              <h4 class="font-display" style="font-size: 1.15rem; margin-bottom: 0.6rem;"><i class="fas fa-mountain-sun text-accent"></i> Beyond Coding</h4>
              <p class="text-muted" style="font-size: 0.95rem;">
                Cricket enthusiast, both playing and watching. I love travelling and trekking — especially
                in the mountains — and I unwind with music. It keeps me balanced, confident and refreshed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee-wrapper reveal">
        <div class="marquee">
          <div class="marquee-item">⚛️ React.js</div>
          <div class="marquee-item">🟢 Node.js</div>
          <div class="marquee-item">🐍 Python</div>
          <div class="marquee-item">⚙️ C++</div>
          <div class="marquee-item">☕ Java</div>
          <div class="marquee-item">🤖 AI / ML</div>
          <div class="marquee-item">👁️ OpenCV</div>
          <div class="marquee-item">🟠 TensorFlow</div>
          <div class="marquee-item">🍃 MongoDB</div>
          <div class="marquee-item">🐬 MySQL</div>
          {/* duplicate for seamless loop */}
          <div class="marquee-item">⚛️ React.js</div>
          <div class="marquee-item">🟢 Node.js</div>
          <div class="marquee-item">🐍 Python</div>
          <div class="marquee-item">⚙️ C++</div>
          <div class="marquee-item">☕ Java</div>
          <div class="marquee-item">🤖 AI / ML</div>
          <div class="marquee-item">👁️ OpenCV</div>
          <div class="marquee-item">🟠 TensorFlow</div>
          <div class="marquee-item">🍃 MongoDB</div>
          <div class="marquee-item">🐬 MySQL</div>
        </div>
      </div>

      {/* ================= SKILLS ================= */}
      <section id="skills" class="container">
        <div class="section-header reveal">
          <span class="section-tag">What I Work With</span>
          <h2 class="section-title">Technical Arsenal</h2>
        </div>

        <div class="bento-grid">
          <div class="bento-cell reveal" style="grid-column: span 2;">
            <h3 class="font-display" style="font-size:1.2rem;">Web &amp; Software Development</h3>
            <div class="tag-list">
              <span class="tag">🌐 HTML5 &amp; CSS3</span>
              <span class="tag">🟨 JavaScript</span>
              <span class="tag">⚛️ React.js</span>
              <span class="tag">🟢 Node.js</span>
              <span class="tag">🐘 PHP</span>
              <span class="tag">🟣 .NET</span>
              <span class="tag">📱 Android Dev</span>
            </div>
          </div>

          <div class="bento-cell reveal" style="grid-column: span 2; transition-delay: 0.1s;">
            <h3 class="font-display" style="font-size:1.2rem;">Programming &amp; Data</h3>
            <div class="tag-list">
              <span class="tag">☕ Java</span>
              <span class="tag">🐍 Python</span>
              <span class="tag">⚙️ C++</span>
              <span class="tag">🧠 DSA</span>
              <span class="tag">🍃 MongoDB</span>
              <span class="tag">🐬 MySQL</span>
              <span class="tag">📊 Data Analytics</span>
            </div>
          </div>

          <div class="bento-cell reveal" style="grid-column: span 4; transition-delay: 0.2s;">
            <h3 class="font-display" style="font-size:1.2rem;">AI / ML &amp; Core Competencies</h3>
            <div class="tag-list">
              <span class="tag">🤖 Artificial Intelligence</span>
              <span class="tag">🧠 Machine Learning</span>
              <span class="tag">👁️ OpenCV</span>
              <span class="tag">🟠 TensorFlow</span>
              <span class="tag">👥 Team Leadership</span>
              <span class="tag">💡 Problem Solving</span>
              <span class="tag">⏳ Time Management</span>
              <span class="tag">🗣️ Critical Thinking</span>
            </div>
          </div>

          <div class="bento-cell reveal" style="grid-column: span 2; transition-delay: 0.3s;">
            <h3 class="font-display" style="font-size:1.2rem; margin-bottom: 0.6rem;">Core Proficiency</h3>
            <div class="skill-bar-block">
              <div class="skill-bar-head"><span>DSA (C++ / Java / Python)</span><span class="text-muted">90%</span></div>
              <div class="skill-bar-track"><div class="skill-bar-fill" data-width="90"></div></div>
            </div>
            <div class="skill-bar-block">
              <div class="skill-bar-head"><span>Full-Stack (React / Node / Mongo)</span><span class="text-muted">85%</span></div>
              <div class="skill-bar-track"><div class="skill-bar-fill" data-width="85"></div></div>
            </div>
            <div class="skill-bar-block">
              <div class="skill-bar-head"><span>AI / ML &amp; Computer Vision</span><span class="text-muted">78%</span></div>
              <div class="skill-bar-track"><div class="skill-bar-fill" data-width="78"></div></div>
            </div>
          </div>

          <div class="bento-cell reveal" style="grid-column: span 2; transition-delay: 0.4s;">
            <h3 class="font-display" style="font-size:1.2rem; margin-bottom: 0.6rem;">Languages</h3>
            <div class="skill-bar-block">
              <div class="skill-bar-head"><span>English</span><span class="text-muted">Fluent</span></div>
              <div class="skill-bar-track"><div class="skill-bar-fill" data-width="90"></div></div>
            </div>
            <div class="skill-bar-block">
              <div class="skill-bar-head"><span>Hindi</span><span class="text-muted">Native</span></div>
              <div class="skill-bar-track"><div class="skill-bar-fill" data-width="100"></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education" class="container">
        <div class="two-col-layout">
          <div class="reveal">
            <div class="section-header" style="margin-bottom: 2rem;">
              <span class="section-tag">Academics</span>
              <h2 class="section-title" style="font-size: 2.1rem;">Education</h2>
            </div>

            <div class="list-block">
              <h3 class="list-title font-display text-accent">B.Tech in Computer Science Engineering</h3>
              <div class="list-meta">
                <span>Uttaranchal University, Dehradun</span>
                <span>2023 – 2027</span>
              </div>
              <p class="text-muted" style="margin-top: 0.5rem;">CGPA: 9.2 &nbsp;|&nbsp; Pre-final year student</p>
            </div>

            <div class="list-block">
              <h3 class="list-title font-display text-accent">Class XII</h3>
              <div class="list-meta">
                <span>Lucknow Public School</span>
                <span>2021 – 2022</span>
              </div>
              <p class="text-muted" style="margin-top: 0.5rem;">Percentage: 91%</p>
            </div>

            <div class="list-block">
              <h3 class="list-title font-display text-accent">Class X</h3>
              <div class="list-meta">
                <span>RAV Public School</span>
                <span>2019 – 2020</span>
              </div>
              <p class="text-muted" style="margin-top: 0.5rem;">Percentage: 94%</p>
            </div>
          </div>

          <div class="reveal" style="transition-delay: 0.15s;">
            <div class="section-header" style="margin-bottom: 2rem;">
              <span class="section-tag">Research</span>
              <h2 class="section-title" style="font-size: 2.1rem;">Papers &amp; Publications</h2>
            </div>

            <div class="list-block">
              <h3 class="list-title font-display text-accent">AI-Driven Recommendation Systems for Hyperlocal Food Delivery</h3>
              <div class="list-meta" style="margin-bottom: 0.5rem;">
                <span>Conference Paper</span>
                <span>Communicated</span>
              </div>
              <p class="text-muted">Leveraging machine learning and graph-based algorithms for personalized vendor matching in urban food ecosystems.</p>
            </div>

            <div class="list-block">
              <h3 class="list-title font-display text-accent">Real-Time Computer Vision for Smart Parking Analytics</h3>
              <div class="list-meta" style="margin-bottom: 0.5rem;">
                <span>Journal Paper</span>
                <span>Communicated</span>
              </div>
              <p class="text-muted">Advanced deep learning approaches for occupancy detection and predictive utilization in urban parking infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" class="container">
        <div class="section-header reveal">
          <span class="section-tag">Featured Work</span>
          <h2 class="section-title">Projects</h2>
          <p class="section-sub">A selection of things I've built — spanning AI/ML, computer vision, and full-stack web applications.</p>
        </div>

        <div class="bento-grid">
          <div class="bento-cell project-card reveal" style="grid-column: span 2;">
            <span class="project-status ongoing">Ongoing</span>
            <div>
              <div class="project-header">
                <span class="project-index">01</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/food-delivery-app" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">AI Food Delivery Platform</h3>
              <p class="project-desc">An AI-based food delivery platform connecting users with local vendors and home chefs, with hardware-software integration.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">React</span><span class="tag">Node.js</span><span class="tag">MongoDB</span><span class="tag">AI/ML</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.1s;">
            <div>
              <div class="project-header">
                <span class="project-index">02</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/ai-parking-analytics" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">AI Parking Analytics</h3>
              <p class="project-desc">A computer vision system that detects empty parking spaces in real time to improve parking utilization analysis.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Python</span><span class="tag">AI/ML</span><span class="tag">Computer Vision</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.2s;">
            <div>
              <div class="project-header">
                <span class="project-index">03</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/driver-monitoring-system" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">Driver Monitoring System</h3>
              <p class="project-desc">An AI system for driver fatigue and distraction detection using OpenCV and TensorFlow for real-time monitoring.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Python</span><span class="tag">OpenCV</span><span class="tag">TensorFlow</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.3s;">
            <div>
              <div class="project-header">
                <span class="project-index">04</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/DSA" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">Data Structures &amp; Algorithms</h3>
              <p class="project-desc">A comprehensive collection of DSA implementations focused on optimization, problem-solving and logical thinking.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">C++</span><span class="tag">Java</span><span class="tag">Python</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.4s;">
            <div>
              <div class="project-header">
                <span class="project-index">05</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/Fullstack_development" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">Fullstack Web Development</h3>
              <p class="project-desc">A collection of full-stack web applications demonstrating scalable backend architecture and responsive frontends.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">React</span><span class="tag">Node.js</span><span class="tag">MongoDB</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.5s;">
            <div>
              <div class="project-header">
                <span class="project-index">06</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/Pocketify" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">Pocketify</h3>
              <p class="project-desc">An application designed to simplify personal finance and daily task management with an intuitive interface.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Web Dev</span><span class="tag">UI/UX</span><span class="tag">Database</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.6s;">
            <div>
              <div class="project-header">
                <span class="project-index">07</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/odysseus-sent" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">Odysseus Sent</h3>
              <p class="project-desc">A repository focused on robust application deployment, backend optimization and reliable system architecture.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Backend</span><span class="tag">Architecture</span><span class="tag">Deployment</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 2; transition-delay: 0.7s;">
            <div>
              <div class="project-header">
                <span class="project-index">08</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/CrowdSense" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">CrowdSense</h3>
              <p class="project-desc">An analytics tool leveraging data science to track crowd density, movement patterns and engagement metrics.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Analytics</span><span class="tag">Data Science</span><span class="tag">Sensors</span>
              </div>
            </div>
          </div>

          <div class="bento-cell project-card reveal" style="grid-column: span 4; transition-delay: 0.8s;">
            <div>
              <div class="project-header">
                <span class="project-index">09</span>
                <div class="project-links">
                  <a href="https://github.com/thesenthil/bringit" target="_blank" rel="noopener"><i class="fab fa-github"></i></a>
                </div>
              </div>
              <h3 class="project-title font-display">BringIt</h3>
              <p class="project-desc">A fast, reliable delivery and logistics application designed to connect users with essential items and services seamlessly.</p>
              <div class="tag-list" style="margin-top: 0;">
                <span class="tag">Logistics</span><span class="tag">Web App</span><span class="tag">API Integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" class="container">
        <div class="section-header reveal">
          <span class="section-tag">Where I've Worked</span>
          <h2 class="section-title">Experience</h2>
        </div>

        <div class="timeline">
          <div class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-date">Ongoing</div>
            <h3 class="timeline-title font-display">Software Development Intern</h3>
            <div class="timeline-org">Digital Byte Solution</div>
            <div class="timeline-content">
              <ul>
                <li>Contributing to open-source software initiatives and codebases.</li>
                <li>Building and maintaining full-stack applications using React, Node.js and MongoDB.</li>
                <li>Collaborating with senior developers to architect scalable web solutions.</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-date">8 Weeks</div>
            <h3 class="timeline-title font-display">Data Science &amp; ML Intern</h3>
            <div class="timeline-org">Remote Internship</div>
            <div class="timeline-content">
              <ul>
                <li>Completed an intensive Data Science with ML internship applying core algorithms.</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-date">Internship</div>
            <h3 class="timeline-title font-display">Web Development Intern</h3>
            <div class="timeline-org">Code Alpha</div>
            <div class="timeline-content">
              <ul>
                <li>Built and shipped web development tasks as part of a structured internship program.</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-date">Internship</div>
            <h3 class="timeline-title font-display">Full Stack Intern</h3>
            <div class="timeline-org">Cognifyz</div>
            <div class="timeline-content">
              <ul>
                <li>Worked across the stack, strengthening practical front-end and back-end skills.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section id="achievements" class="container">
        <div class="section-header reveal">
          <span class="section-tag">Recognition</span>
          <h2 class="section-title">Achievements &amp; Certifications</h2>
        </div>

        <div class="bento-grid">
          <div class="bento-cell reveal" style="grid-column: span 4;">
            <div class="achieve-item">
              <i class="fas fa-award"></i>
              <span>Tech-Lead, Core Team of Coding Ninjas</span>
            </div>
            <div class="achieve-item">
              <i class="fab fa-google"></i>
              <span>Google Cloud Vertex AI Skill Badge</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-certificate"></i>
              <span>NPTEL Cloud Computing Certification</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-user-shield"></i>
              <span>Ethical Cyber Hacking Workshop</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-chart-line"></i>
              <span>Data Science with ML Internship (8 Weeks)</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-laptop-code"></i>
              <span>Web Development Internship — Code Alpha</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-layer-group"></i>
              <span>Full Stack Internship — Cognifyz</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-trophy"></i>
              <span>Participated in NinjaSprint Ideathon 2024</span>
            </div>
            <div class="achieve-item">
              <i class="fas fa-microchip"></i>
              <span>Attended hands-on IoT workshop series</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" class="container">
        <div class="section-header reveal">
          <span class="section-tag">What's Next?</span>
          <h2 class="section-title contact-title" style="font-size: clamp(2.4rem, 5vw, 3.8rem);">Get In Touch</h2>
          <p class="section-sub">
            I'm always open to connecting with professionals in tech — whether it's about opportunities,
            collaboration, or just talking about AI and development. Drop a message below or reach me directly.
          </p>
        </div>

        <div class="contact-grid">
          <div class="reveal">
            <div class="contact-info-item">
              <i class="fas fa-envelope"></i>
              <div>
                <div class="text-muted" style="font-size:0.8rem;">Email</div>
                <a href="mailto:thesenthil0114@gmail.com">thesenthil0114@gmail.com</a>
              </div>
            </div>
            <div class="contact-info-item">
              <i class="fas fa-phone"></i>
              <div>
                <div class="text-muted" style="font-size:0.8rem;">Phone</div>
                <a href="tel:+916388264030">+91 63882 64030</a>
              </div>
            </div>
            <div class="contact-info-item">
              <i class="fas fa-location-dot"></i>
              <div>
                <div class="text-muted" style="font-size:0.8rem;">Location</div>
                <span>Dehradun, Uttarakhand, India</span>
              </div>
            </div>

            <div class="contact-links">
              <a href="https://github.com/thesenthil" target="_blank" rel="noopener" class="magnetic" aria-label="GitHub"><i class="fab fa-github"></i></a>
              <a href="https://www.linkedin.com/in/codersenthil/" target="_blank" rel="noopener" class="magnetic" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
              <a href="https://leetcode.com/u/Senthil_114/" target="_blank" rel="noopener" class="magnetic" aria-label="LeetCode"><i class="fas fa-code"></i></a>
              <a href="mailto:thesenthil0114@gmail.com" class="magnetic" aria-label="Email"><i class="fas fa-envelope"></i></a>
              <a href="tel:+916388264030" class="magnetic" aria-label="Phone"><i class="fas fa-phone"></i></a>
            </div>
          </div>

          <form class="contact-form reveal" id="contact-form" style="transition-delay:0.15s;" novalidate>
            <div class="form-row">
              <div class="form-group">
                <label for="name">Your Name</label>
                <input type="text" id="name" name="name" placeholder="John Doe" autocomplete="name" />
                <div class="form-error" id="name-error"></div>
              </div>
              <div class="form-group">
                <label for="email">Your Email</label>
                <input type="email" id="email" name="email" placeholder="john@example.com" autocomplete="email" />
                <div class="form-error" id="email-error"></div>
              </div>
            </div>
            <div class="form-group">
              <label for="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Let's collaborate on..." />
              <div class="form-error" id="subject-error"></div>
            </div>
            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" name="message" maxlength="600" placeholder="Tell me a bit about your project or opportunity..."></textarea>
              <div class="char-count"><span id="char-count">0</span>/600</div>
              <div class="form-error" id="message-error"></div>
            </div>
            <button type="submit" class="btn btn-primary magnetic" style="width:100%;" id="submit-btn">
              <i class="fas fa-paper-plane"></i> Send Message
            </button>
            <div class="form-status" id="form-status"></div>
          </form>
        </div>
      </section>

      <footer>
        <div class="container">
          <p>Designed &amp; built by <span class="text-accent">Senthil</span> &copy; <span id="footer-year"></span></p>
          <div class="footer-links">
            <a href="https://github.com/thesenthil" target="_blank" rel="noopener">GitHub</a>
            <a href="https://www.linkedin.com/in/codersenthil/" target="_blank" rel="noopener">LinkedIn</a>
            <a href="mailto:thesenthil0114@gmail.com">Email</a>
          </div>
        </div>
      </footer>

      <button class="back-to-top" id="back-to-top" aria-label="Back to top"><i class="fas fa-arrow-up"></i></button>

      <script src="/static/app.js"></script>
    </>
  )
})

export default app
