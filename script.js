(() => {
  // ── 1. THEME TOGGLE (White & Pink <-> Black & Pink) ──
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggleBtn');
  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#09090b' : '#ec4899');
  };

  try {
    const saved = localStorage.getItem('pj-theme');
    applyTheme(saved === 'light' ? 'light' : 'dark');
  } catch {
    applyTheme('dark');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('pj-theme', next); } catch {}
    });
  }

  // ── 2. CURSOR GLOW ──
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    const animateCursor = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursorGlow.style.transform = `translate3d(${cx - cursorGlow.offsetWidth / 2}px, ${cy - cursorGlow.offsetHeight / 2}px, 0)`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.addEventListener('mouseover', (e) => {
      cursorGlow.classList.toggle('cursor-glow--expanded', Boolean(e.target.closest('a, button, [data-cursor="expand"]')));
    });
  }

  // ── 3. SCROLL PROGRESS & NAVBAR STATE ──
  const navbar = document.getElementById('navbar');
  const progressFill = document.getElementById('scrollProgressFill');
  const navLinks = document.querySelectorAll('.nav-link');
  const trackedSections = Array.from(document.querySelectorAll('section[id]'));

  const updateScroll = () => {
    const sy = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill && maxScroll > 0) {
      progressFill.style.transform = `scaleY(${Math.min(sy / maxScroll, 1)})`;
    }
    if (navbar) navbar.classList.toggle('nav-container--scrolled', sy > 40);

    let currentId = 'home';
    for (const sec of trackedSections) {
      if (sy >= sec.offsetTop - 160) currentId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('nav-link--active', link.dataset.section === currentId);
    });
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // ── 4. MOBILE HAMBURGER MENU ──
  const hamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('nav-bar--mobile-open');
      hamburger.classList.toggle('nav-hamburger--open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav-bar--mobile-open');
        hamburger.classList.remove('nav-hamburger--open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ── 5. TYPING ROLE EFFECT ──
  const roles = [
    'Artificial Intelligence Developer',
    'LLM & RAG Systems Builder',
    'Computer Vision Researcher',
    'Machine Learning Engineer'
  ];
  const roleEl = document.getElementById('typedRole');
  if (roleEl) {
    let rIdx = 0, cIdx = roles[0].length, deleting = true;
    const stepTyping = () => {
      const word = roles[rIdx];
      if (!deleting) {
        cIdx++;
        roleEl.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) { deleting = true; setTimeout(stepTyping, 1700); return; }
      } else {
        cIdx--;
        roleEl.textContent = word.slice(0, cIdx);
        if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
      }
      setTimeout(stepTyping, deleting ? 36 : 68);
    };
    setTimeout(stepTyping, 1600);
  }

  // ── 6. HERO MOUSE PARALLAX ──
  const parallaxEls = document.querySelectorAll('.parallax-el');
  if (parallaxEls.length && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const dx = e.clientX - window.innerWidth / 2;
      const dy = e.clientY - window.innerHeight / 2;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.02');
        el.style.transform = `translate3d(${dx * speed}px, ${dy * speed}px, 0)`;
      });
    }, { passive: true });
  }

  // ── 7. RADIAL RESUME MENU & MODAL ──
  const resumeMenu = document.getElementById('resumeMenu');
  const resumeTrigger = document.getElementById('resumeMenuTrigger');
  const openResumeBtnTop = document.getElementById('openResumeBtnTop');
  const resumeModalOverlay = document.getElementById('resumeModalOverlay');
  const resumeModalClose = document.getElementById('resumeModalClose');
  const printResumeBtn = document.getElementById('printResumeBtn');

  const openResumeModal = () => {
    if (!resumeModalOverlay) return;
    resumeModalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  };
  const closeResumeModal = () => {
    if (!resumeModalOverlay) return;
    resumeModalOverlay.style.display = 'none';
    document.body.style.overflow = '';
  };

  if (resumeMenu && resumeTrigger) {
    let closeTimer = null;
    const openMenu = () => { clearTimeout(closeTimer); resumeMenu.classList.add('resume-menu--open'); };
    const closeMenu = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => resumeMenu.classList.remove('resume-menu--open'), 220); };

    resumeMenu.addEventListener('mouseenter', openMenu);
    resumeMenu.addEventListener('mouseleave', closeMenu);
    resumeTrigger.addEventListener('click', () => {
      if (resumeMenu.classList.contains('resume-menu--open')) openResumeModal();
      else openMenu();
    });
  }
  if (openResumeBtnTop) openResumeBtnTop.addEventListener('click', openResumeModal);
  if (resumeModalClose) resumeModalClose.addEventListener('click', closeResumeModal);
  if (resumeModalOverlay) resumeModalOverlay.addEventListener('click', (e) => { if (e.target === resumeModalOverlay) closeResumeModal(); });
  if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());

  // ── 8. ABOUT PARTICLES + 3D TILT ──
  const particlesWrap = document.getElementById('aboutParticles');
  if (particlesWrap) {
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'about-section__particle';
      const size = 4 + (i % 4) * 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${(i * 7.3) % 96}%`;
      p.style.animationDelay = `${(i * 0.9) % 7}s`;
      p.style.animationDuration = `${11 + (i % 5) * 2.5}s`;
      particlesWrap.appendChild(p);
    }
  }

  const profileTilt = document.getElementById('aboutProfileTilt');
  if (profileTilt) {
    const frame = profileTilt.querySelector('.about-profile__frame');
    profileTilt.addEventListener('mousemove', (e) => {
      if (!frame) return;
      const r = profileTilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    profileTilt.addEventListener('mouseleave', () => {
      if (frame) frame.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg)';
    });
  }

  // ── 9. SKILLS MARQUEE (Strictly Requested 33 Skills Only) ──
  const row1Skills = [
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
    { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
    { name: 'ML', emoji: '🧠' },
    { name: 'DL', emoji: '🕸️' },
    { name: 'CV', emoji: '👁️' },
    { name: 'NLP', emoji: '💬' },
    { name: 'LLM', emoji: '🤖' },
    { name: 'RAG', emoji: '🔍' },
    { name: 'GenAI', emoji: '✨' },
    { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
    { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
    { name: 'Seaborn', icon: 'https://seaborn.pydata.org/_images/logo-mark-lightbg.svg' },
    { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
    { name: 'Excel', emoji: '📗' }
  ];

  const row2Skills = [
    { name: 'Power BI', emoji: '📊' },
    { name: 'EDA', emoji: '📉' },
    { name: 'Data Analysis', emoji: '🔬' },
    { name: 'Data Visualization', emoji: '📈' },
    { name: 'DSA', emoji: '🌲' },
    { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'n8n', emoji: '⚡' },
    { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    { name: 'REST API', emoji: '🔌' },
    { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' }
  ];

  const renderMarquee = (elId, items) => {
    const track = document.getElementById(elId);
    if (!track) return;
    const doubled = [...items, ...items];
    track.innerHTML = doubled.map((s) => `
      <div class="skill-card" data-cursor="expand">
        <div class="skill-card__icon">
          ${s.icon ? `<img src="${s.icon}" alt="${s.name}" loading="lazy" />` : `<span>${s.emoji}</span>`}
        </div>
        <span class="skill-card__name">${s.name}</span>
      </div>
    `).join('');
  };
  renderMarquee('marqueeRow1', row1Skills);
  renderMarquee('marqueeRow2', row2Skills);

  // ── 10. EXPERIENCE MODAL ──
  const experiences = [
    {
      title: 'Data Mining Intern',
      company: 'CodeVyasa (Remote)',
      location: 'Remote',
      duration: 'Jul 2026 to Aug 2026',
      tech: ['Data Mining', 'Web Research', 'Data Validation', 'Data Cleaning', 'Quality Checks'],
      details: [
        'Collected and structured 2,500+ leadership records across 1,000+ companies through large-scale data mining and web research (CEOs, CTOs, CPOs, CHROs, VPs, Directors).',
        'Performed data validation, cleaning, and quality checks to keep the dataset accurate, consistent, and ready for business use.'
      ],
      learned: [
        'Structuring and verifying large-scale corporate datasets at high accuracy',
        'Systematic data quality assurance and anomaly filtering pipelines'
      ]
    },
    {
      title: 'AI/ML Research Intern',
      company: 'Netaji Subhas University of Technology (NSUT)',
      location: 'New Delhi, India',
      duration: 'Jun 2026 to Jul 2026',
      tech: ['Intelligent Transportation Systems', 'CNNs', 'LLMs', 'Computer Vision', 'Academic Research'],
      details: [
        'Conducted a literature review of 10+ research papers on Intelligent Transportation Systems (ITS) to identify gaps and open problems.',
        'Defined and finalized the research problem: LLM-assisted traffic sign interpretation within ITS.'
      ],
      learned: [
        'End-to-end academic literature surveying and research problem formulation',
        'Bridging CNN visual traffic-sign classification with LLM contextual reasoning'
      ]
    }
  ];

  const expOverlay = document.getElementById('expModalOverlay');
  const expBody = document.getElementById('expModalBody');
  const expClose = document.getElementById('expModalClose');

  document.querySelectorAll('[data-exp-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const exp = experiences[Number(btn.dataset.expIndex)];
      if (!exp || !expOverlay || !expBody) return;
      expBody.innerHTML = `
        <p class="vexp-card__duration" style="margin-bottom:8px;">${exp.duration}</p>
        <h3 id="expModalTitle" class="hexp-popup__title">${exp.title}</h3>
        <p class="hexp-popup__company">${exp.company}</p>
        <p class="hexp-popup__location">${exp.location}</p>
        <div class="hexp-popup__tech">
          ${exp.tech.map((t) => `<span class="hexp-popup__tech-tag">${t}</span>`).join('')}
        </div>
        <div class="hexp-popup__section">
          <h4 class="hexp-popup__section-title">Key Responsibilities</h4>
          <ul class="hexp-popup__list">
            ${exp.details.map((d) => `<li><span class="hexp-popup__bullet">▸</span><span>${d}</span></li>`).join('')}
          </ul>
        </div>
        <div class="hexp-popup__section">
          <h4 class="hexp-popup__section-title">What I Learned</h4>
          <ul class="hexp-popup__list">
            ${exp.learned.map((l) => `<li><span class="hexp-popup__bullet">✦</span><span>${l}</span></li>`).join('')}
          </ul>
        </div>
      `;
      expOverlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  const closeExpModal = () => {
    if (!expOverlay) return;
    expOverlay.style.display = 'none';
    document.body.style.overflow = '';
  };
  if (expClose) expClose.addEventListener('click', closeExpModal);
  if (expOverlay) expOverlay.addEventListener('click', (e) => { if (e.target === expOverlay) closeExpModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeExpModal(); closeResumeModal(); } });

  // ── 11. FEATURED PROJECTS WITH LIVE IFRAMES (4 Deployed Projects) ──
  const featuredProjects = [
    {
      badge: '🚦 Computer Vision + LLM',
      title: 'Traffic Sign Prediction AI',
      urlLabel: 'traffic-sign-frontend-9huw.onrender.com',
      demo: 'https://traffic-sign-frontend-9huw.onrender.com/',
      repo: 'https://github.com/Purvijain1234',
      tech: ['Python', 'Deep Learning', 'CNNs', 'Transfer Learning', 'Computer Vision', 'LLMs', 'NLP'],
      features: [
        'Trained and benchmarked 4 CNN architectures (ResNet18, MobileNetV2, EfficientNet-B0, custom CNN) on 85 Indian traffic sign classes (4,438 train / 1,288 test images).',
        'Selected ResNet18 achieving 87.58% test accuracy and 72.25% macro F1 score.',
        'Integrated an LLM with structured sign metadata (names, meanings, descriptions) for context-aware sign interpretation and deployed as a live web app.'
      ]
    },
    {
      badge: '📚 Multimodal RAG Assistant',
      title: 'RAG Chatbot',
      urlLabel: 'rag-chatbot-sklm.onrender.com',
      demo: 'https://rag-chatbot-sklm.onrender.com/',
      repo: 'https://github.com/Purvijain1234/UniGuide-AI-RAG-Chatbot',
      tech: ['Python', 'RAG', 'Ollama', 'Hugging Face', 'Llama 3.2', 'BGE Embeddings'],
      features: [
        'Built a Retrieval-Augmented Generation (RAG) chatbot that answers questions from PDF, JPG, and PNG documents.',
        'Tuned retrieval with 1,200-token chunks and 250-token overlap, Hugging Face BGE embeddings for semantic search, and Ollama (Llama 3.2) for generation.'
      ]
    },
    {
      badge: '🎬 Full-Stack Recommender',
      title: 'ReelFind | YouTube Recommender',
      urlLabel: 'reelfind-skc7.onrender.com',
      demo: 'https://reelfind-skc7.onrender.com/',
      repo: 'https://github.com/Purvijain1234',
      tech: ['Python', 'FastAPI', 'MySQL', 'Scikit-learn', 'YouTube Data API', 'JavaScript', 'REST APIs'],
      features: [
        'Built a full-stack content-based recommender converting video metadata into sparse vectors (scikit-learn HashingVectorizer) and ranking similar videos via cosine similarity.',
        'Developed a FastAPI REST backend integrating YouTube Data API v3 with MySQL caching to cut repeat API calls.',
        'Created a JavaScript frontend with Top 3 / Top 10 recommendations and an interactions endpoint logging clicks, likes, skips, and watches.'
      ]
    },
    {
      badge: '🧸 E-Commerce Web App',
      title: 'Mishu Fun Toy Website',
      urlLabel: 'mishufuntoy.netlify.app',
      demo: 'https://mishufuntoy.netlify.app/',
      repo: 'https://github.com/Purvijain1234',
      tech: ['HTML', 'CSS', 'JavaScript', 'React.js'],
      features: [
        'Designed and deployed a responsive promotional e-commerce storefront for Mishu Fun Toys.',
        'Features structured product categorization, interactive browsing, and customer enquiry workflows.'
      ]
    }
  ];

  const featuredGrid = document.getElementById('featuredProjectsGrid');
  if (featuredGrid) {
    featuredGrid.innerHTML = featuredProjects.map((p, idx) => `
      <article class="project-card ${idx % 2 !== 0 ? 'project-card--reversed' : ''} reveal-child">
        <div class="project-card__connector">
          <span class="project-card__dot">${idx + 1}</span>
        </div>
        <div class="project-card__image-wrapper">
          <div class="project-card__device-frame">
            <div class="project-card__device-bar">
              <span class="project-card__device-circle project-card__device-circle--red"></span>
              <span class="project-card__device-circle project-card__device-circle--yellow"></span>
              <span class="project-card__device-circle project-card__device-circle--green"></span>
              <span class="project-card__device-url">${p.urlLabel}</span>
              <a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="project-card__device-open">Open ↗</a>
            </div>
            <div class="project-iframe-wrap" id="iframeWrap-${idx}">
              <div class="project-iframe-loading">
                <span>Loading live preview for <strong>${p.title}</strong>...</span>
              </div>
              <iframe
                src="${p.demo}"
                title="${p.title} live preview"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                onload="document.getElementById('iframeWrap-${idx}').classList.add('is-loaded')"
              ></iframe>
            </div>
          </div>
        </div>
        <div class="project-card__content">
          <span class="project-card__badge">${p.badge}</span>
          <h3 class="project-card__title">${p.title}</h3>
          <div class="project-card__tech">
            ${p.tech.map((t) => `<span class="project-card__tech-tag">${t}</span>`).join('')}
          </div>
          <ul class="project-card__features">
            ${p.features.map((f) => `<li class="project-card__feature">${f}</li>`).join('')}
          </ul>
          <div class="project-card__actions">
            <a href="${p.demo}" target="_blank" rel="noopener noreferrer">
              <button type="button" class="project-card__btn project-card__btn--primary">
                <span>Live Demo</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </button>
            </a>
            <a href="${p.repo}" target="_blank" rel="noopener noreferrer">
              <button type="button" class="project-card__btn project-card__btn--secondary">
                <span>GitHub Repo</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </button>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  // ── 12. MINI PROJECTS: SINGLE UNIFIED CAROUSEL (Iris, Power BI, n8n + All Others) ──
  const allMiniProjects = [
    {
      tagLabel: 'Prediction Project',
      title: 'Iris Classification',
      description: 'Multi-class iris flower species prediction using Scikit-learn supervised classifiers, feature visualization, and evaluation metrics.',
      tech: ['Python', 'Scikit-learn', 'ML'],
      img: 'images/iris_classification.png',
      repo: 'https://github.com/Purvijain1234/Machine-Learning/blob/main/05_ML_Projects/iris_classification.ipynb'
    },
    {
      tagLabel: 'Power BI Dashboard',
      title: 'E-Commerce Power BI Dashboard',
      description: 'Business sales performance analytics dashboard in Power BI uncovering revenue trends, top products, and regional insights.',
      tech: ['Power BI', 'Data Analysis', 'Excel'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/FUTURE_DS_01'
    },
    {
      tagLabel: 'n8n Workflow',
      title: 'n8n Mini RAG System',
      description: 'Minimal n8n RAG pipeline that embeds user documents, stores vector data, and generates responses using retrieved context.',
      tech: ['n8n', 'RAG', 'GenAI'],
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/n8n-Mini-RAG-System'
    },
    {
      tagLabel: 'NLP Prediction',
      title: 'Spam Detection',
      description: 'NLP-based email spam classifier using feature extraction and ML models to flag spam vs ham emails.',
      tech: ['Python', 'NLP', 'Scikit-learn'],
      img: 'images/spam_detection.jpg',
      repo: 'https://github.com/Purvijain1234/Email-Spam-Detection-NLP'
    },
    {
      tagLabel: 'NLP Prediction',
      title: 'Fake News Detection',
      description: 'NLP fake news detection system performing text preprocessing, TF-IDF extraction, and real/fake classification.',
      tech: ['Python', 'NLP', 'TF-IDF'],
      img: 'images/fake_news_detection.avif',
      repo: 'https://github.com/Purvijain1234/Fale-News-Detection-NLP'
    },
    {
      tagLabel: 'NLP Prediction',
      title: 'Sentiment Analysis',
      description: 'Product review sentiment analysis model classifying customer review polarity with NLP and supervised ML.',
      tech: ['Python', 'NLP', 'ML'],
      img: 'images/sentiment_analysis.webp',
      repo: 'https://github.com/Purvijain1234/Sentiment-Analysis-on-Product-Review'
    },
    {
      tagLabel: 'Retention Prediction',
      title: 'Churn Prediction',
      description: 'Customer retention and churn prediction pipeline identifying at-risk customers using EDA and ML classification.',
      tech: ['Python', 'EDA', 'Scikit-learn'],
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Machine-Learning/blob/main/05_ML_Projects/churn_prediction.ipynb'
    },
    {
      tagLabel: 'Regression Prediction',
      title: 'House Price Prediction',
      description: 'Supervised Linear & Polynomial Regression modeling predicting house prices with MAE, MSE, RMSE, and R² evaluation.',
      tech: ['Python', 'ML', 'Scikit-learn'],
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Machine-Learning/tree/main/02_Supervised_Learning/Regression/Linear_Regression'
    },
    {
      tagLabel: 'Recommender ML',
      title: 'Recommendation System',
      description: 'Content-based video recommendation engine vectorizing metadata with HashingVectorizer and cosine similarity ranking.',
      tech: ['Python', 'FastAPI', 'Scikit-learn'],
      img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=700&q=80',
      repo: 'https://reelfind-skc7.onrender.com/'
    },
    {
      tagLabel: 'Forecasting ML',
      title: 'Weather Trend Forecasting',
      description: 'Weather trend forecasting using data preprocessing, EDA, time series analysis, and Linear Regression.',
      tech: ['Python', 'EDA', 'Regression'],
      img: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Weather-Trend-Forecasting'
    },
    {
      tagLabel: 'Exploratory Analysis',
      title: 'Netflix EDA',
      description: 'Data visualization project analyzing Netflix content trends, genres, and release growth using Pandas & Seaborn.',
      tech: ['Python', 'Pandas', 'Seaborn'],
      img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Netflix-Data-Analysis'
    },
    {
      tagLabel: 'BI Dashboard',
      title: 'Zomato Power BI Dashboard',
      description: 'Interactive Power BI dashboard for Zomato restaurant data analysis with KPIs, charts, and regional insights.',
      tech: ['Power BI', 'Data Visualization'],
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Zomato-PowerBI-dashboard'
    },
    {
      tagLabel: 'Computer Vision',
      title: 'Detectify',
      description: 'Real-time webcam face, eye, and smile detection using OpenCV and Haar Cascade Classifiers.',
      tech: ['Python', 'CV', 'ML'],
      img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Detectify'
    },
    {
      tagLabel: 'Computer Vision',
      title: 'Sketchify',
      description: 'Converts images into creative styles like pencil sketch, cartoon, grayscale, blur, and edge detection.',
      tech: ['Python', 'CV'],
      img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/Sketchify-App'
    },
    {
      tagLabel: 'NLP Toolkit',
      title: 'NLP Text Processing App',
      description: 'Interactive app for tokenization, stemming, lemmatization, POS tagging, and named entity recognition.',
      tech: ['Python', 'NLP'],
      img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/NLP-Text-Processing-App'
    },
    {
      tagLabel: 'Data Analytics & BI',
      title: 'AadhaarVista',
      description: 'Python EDA and Power BI dashboards studying Aadhaar enrolment and update dynamics (UIDAI Data Hackathon 2026).',
      tech: ['Python', 'EDA', 'Power BI'],
      img: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=700&q=80',
      repo: 'https://github.com/Purvijain1234/AadhaarVista'
    }
  ];

  const renderMiniCard = (item) => `
    <div class="mini-project-card" data-cursor="expand">
      <div class="mini-card-thumbnail">
        <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
        <div class="mini-card-fallback"><span>${item.title}</span></div>
        <div class="mini-card-overlay">
          <div class="mini-card-actions">
            <a href="${item.repo}" target="_blank" rel="noopener noreferrer" class="mini-card-btn">View Project →</a>
          </div>
        </div>
      </div>
      <div class="mini-card-content">
        <span class="mini-card-category">${item.tagLabel}</span>
        <h3 class="mini-card-title">${item.title}</h3>
        <p class="mini-card-desc">${item.description}</p>
        <div class="mini-card-tags">
          ${item.tech.map((t) => `<span class="mini-card-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  const miniTrack = document.getElementById('miniProjectsTrack');
  const miniProgressBar = document.getElementById('miniProgressBar');
  const miniArrowLeft = document.getElementById('miniArrowLeft');
  const miniArrowRight = document.getElementById('miniArrowRight');

  if (miniTrack) {
    miniTrack.innerHTML = allMiniProjects.map(renderMiniCard).join('');
    miniTrack.addEventListener('scroll', () => {
      const max = miniTrack.scrollWidth - miniTrack.clientWidth;
      const pct = max > 0 ? Math.max((miniTrack.scrollLeft / max) * 100, 8) : 100;
      if (miniProgressBar) miniProgressBar.style.width = `${pct}%`;
    }, { passive: true });

    let isDown = false, startX = 0, scrollStart = 0;
    miniTrack.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - miniTrack.offsetLeft;
      scrollStart = miniTrack.scrollLeft;
      miniTrack.style.cursor = 'grabbing';
    });
    window.addEventListener('mouseup', () => { isDown = false; miniTrack.style.cursor = 'grab'; });
    miniTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      miniTrack.scrollLeft = scrollStart - ((e.pageX - miniTrack.offsetLeft) - startX) * 1.4;
    });
  }
  if (miniArrowLeft && miniTrack) miniArrowLeft.addEventListener('click', () => miniTrack.scrollBy({ left: -330, behavior: 'smooth' }));
  if (miniArrowRight && miniTrack) miniArrowRight.addEventListener('click', () => miniTrack.scrollBy({ left: 330, behavior: 'smooth' }));

  // ── 13. LEARNING REPOSITORIES: 1D FLEXBOX (DA, ML, NLP, DSA) ──
  const learningRepos = [
    {
      icon: '📊',
      lang: 'Python · Data Analysis',
      title: 'Data Analysis',
      repoName: 'Purvijain1234/Data-Analysis-with-Python',
      desc: 'Structured repository covering NumPy, Pandas, Matplotlib, Seaborn, and exploratory data analysis.',
      topics: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'EDA'],
      url: 'https://github.com/Purvijain1234/Data-Analysis-with-Python'
    },
    {
      icon: '🤖',
      lang: 'Python · Scikit-learn',
      title: 'Machine Learning (ML)',
      repoName: 'Purvijain1234/Machine-Learning',
      desc: 'End-to-end ML learning repo covering preprocessing, regression, classification, evaluation, and ML projects.',
      topics: ['Preprocessing', 'Regression', 'Classification', 'Evaluation'],
      url: 'https://github.com/Purvijain1234/Machine-Learning'
    },
    {
      icon: '🧠',
      lang: 'Python · NLP',
      title: 'Natural Language Processing',
      repoName: 'Purvijain1234/Natural-Language-Processing-by-Purvi-Jain',
      desc: 'Hands-on NLP learning path from text preprocessing and TF-IDF to Word2Vec embeddings and NLP projects.',
      topics: ['Tokenization', 'TF-IDF', 'Word2Vec', 'CBoW'],
      url: 'https://github.com/Purvijain1234/Natural-Language-Processing-by-Purvi-Jain'
    },
    {
      icon: '🌲',
      lang: 'C++ · DSA',
      title: 'DSA in C++',
      repoName: 'Purvijain1234/DSA-in-Cpp',
      desc: 'Topic-wise Data Structures & Algorithms notes, patterns, and C++ solutions across Arrays, Trees, Graphs, and DP.',
      topics: ['Arrays', 'Trees & Graphs', 'Dynamic Programming', 'Patterns'],
      url: 'https://github.com/Purvijain1234/DSA-in-Cpp'
    }
  ];

  const learningsGrid = document.getElementById('learningsGrid');
  if (learningsGrid) {
    learningsGrid.innerHTML = learningRepos.map((r) => `
      <article class="learning-card reveal-child" data-cursor="expand">
        <div class="learning-card__top">
          <div class="learning-card__icon">${r.icon}</div>
          <span class="learning-card__lang">${r.lang}</span>
        </div>
        <div>
          <h3 class="learning-card__title">${r.title}</h3>
          <div class="learning-card__repo-name">${r.repoName}</div>
        </div>
        <p class="learning-card__desc">${r.desc}</p>
        <div class="learning-card__topics">
          ${r.topics.map((t) => `<span class="learning-card__topic">${t}</span>`).join('')}
        </div>
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="learning-card__link">
          <span>Open Repository →</span>
        </a>
      </article>
    `).join('');
  }

  // ── 14. COMBINED ACHIEVEMENTS & CERTIFICATIONS (Strictly Requested 7 Only) ──
  // const certFolderUrl = 'https://drive.google.com/drive/folders/1UQfBVaLdDl66hGQDGEJ6fHVNQpFzjmjv?usp=sharing';
  const certFolderUrl1 = 'https://drive.google.com/file/d/137HeHTenM9s_pxERUDuO9dkNlGuJ6nJQ/view?usp=drive_link';
  const certFolderUrl2 = 'https://drive.google.com/file/d/1oxYc_Fv6LgDVfiQWhySPviStOp_BdkKF/view?usp=drive_link';
  const certFolderUrl3 = 'https://drive.google.com/file/d/1ZoeEQglvMCWN0mkpuuxZxjUwaxjdn3nW/view?usp=drive_link';
  const certFolderUrl4 = 'https://drive.google.com/file/d/1rTqI3VMPopwFwC-9C61_2d0M59RCdU8g/view?usp=drive_link';
  const certFolderUrl5 = 'https://drive.google.com/file/d/1KX7t4G8N7QUOzkCH8uTpq-rR_EmUX2Ms/view?usp=drive_link';
  const certFolderUrl6 = 'https://drive.google.com/file/d/1hTp8tU2RnnpO7bn34a0r6L_bO5-bibCc/view?usp=drive_link';
  const certFolderUrl7 = 'https://drive.google.com/file/d/1xdy_ltdIWmPEWrZ2SdNHFYKUvfywZ6zC/view?usp=drive_link';
  const achvCerts = [
    { icon: '🎓', title: "CS50's Introduction to AI with Python (CS50AI)", org: 'Harvard University', url: certFolderUrl1 },
    { icon: '🏆', title: 'Finalist: Delhi AI Grind', org: 'National AI Hackathon', url: certFolderUrl2 },
    { icon: '💳', title: 'Paytm AI Hackathon', org: 'Hackathon Achievement', url: certFolderUrl3 },
    { icon: '🌍', title: 'Smart Earth Hackathon Kazakhstan', org: 'International Hackathon', url: certFolderUrl4 },
    { icon: '💻', title: 'IBM SkillsBuild Hackathon 2026', org: 'IBM SkillsBuild', url: certFolderUrl5 },
    { icon: '🏅', title: 'Top 10: DSA Cohort 1', org: 'Girls Leading Tech', url: certFolderUrl6 },
    { icon: '📊', title: 'GenAI Powered Data Analysis Job Simulation', org: 'Tata · Forage', url: certFolderUrl7 }
  ];

  const achvCertGrid = document.getElementById('achvCertGrid');
  if (achvCertGrid) {
    achvCertGrid.innerHTML = achvCerts.map((c) => `
      <a href="${c.url || certFolderUrl}" target="_blank" rel="noopener noreferrer" class="cert-card-v2 reveal-child" data-cursor="expand">
        <div class="cert-card-v2__icon">${c.icon}</div>
        <h4 class="cert-card-v2__title">${c.title}</h4>
        <p class="cert-card-v2__org">${c.org}</p>
        <span class="cert-card-v2__btn">View Certificate →</span>
      </a>
    `).join('');
  }

  // ── 15. LEADERSHIP SECTION (Strictly Requested 5 Roles) ──
  const leadershipRoles = [
    { icon: '💼', role: 'Placement Cell Coordinator', org: 'BPDSEU', period: 'Jul 2025 to Present' },
    { icon: '📣', role: 'Social Media Head', org: 'Urja Newsletter', period: 'Jan 2026 to Present' },
    { icon: '📖', role: 'Vice President', org: 'Literary Club, BPDSEU', period: 'Dec 2024 to Aug 2025' },
    { icon: '🎭', role: 'Treasurer', org: 'Adakari Club', period: 'Campus Club Leadership' },
    { icon: '🎪', role: 'Core Team: Fest Organising', org: 'BPDSEU', period: 'University Fest Core Team' }
  ];

  const leadershipGrid = document.getElementById('leadershipGrid');
  if (leadershipGrid) {
    leadershipGrid.innerHTML = leadershipRoles.map((item) => `
      <div class="lead-card reveal-child" data-cursor="expand">
        <div class="lead-card__icon">${item.icon}</div>
        <div>
          <h3 class="lead-card__role">${item.role}</h3>
          <div class="lead-card__org">${item.org}</div>
          <div class="lead-card__period">${item.period}</div>
        </div>
      </div>
    `).join('');
  }

  // ── 16. GITHUB CONTRIBUTION FALLBACK GRID (Pink) ──
  const ghcFallback = document.getElementById('ghcFallback');
  if (ghcFallback) {
    const opacities = [0.12, 0.28, 0.48, 0.72, 0.92];
    for (let i = 0; i < 130; i++) {
      const cell = document.createElement('div');
      cell.className = 'ghc__cell';
      cell.style.background = `rgba(236, 72, 153, ${opacities[(i * 7 + (i % 5)) % opacities.length]})`;
      ghcFallback.appendChild(cell);
    }
  }

  // ── 17. 3D TILT FOR PROFILE CARD ──
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    const inner = card.firstElementChild;
    if (!inner) return;
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      inner.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    card.addEventListener('mouseleave', () => { inner.style.transform = ''; });
  });

  // ── 18. SCROLL REVEAL OBSERVER ──
  const revealEls = document.querySelectorAll('.reveal-child');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ── 19. CONTACT FORM HANDLER ──
  const contactForm = document.getElementById('contactForm');
  const contactAlert = document.getElementById('contactAlert');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('csName')?.value.trim() || '';
      const email = document.getElementById('csEmail')?.value.trim() || '';
      const message = document.getElementById('csMessage')?.value.trim() || '';
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:purvijain2708@gmail.com?subject=${subject}&body=${body}`;
      if (contactAlert) {
        contactAlert.style.display = 'block';
        setTimeout(() => { contactAlert.style.display = 'none'; }, 5000);
      }
      contactForm.reset();
    });
  }
})();
