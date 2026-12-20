// ==========================================================================
// macOS Sequoia Window Manager & Desktop Environment
// ==========================================================================

class MacOSManager {
  constructor() {
    this.highestZIndex = 100;
    this.activeWindow = null;
    this.windows = {};
    this.desktop = document.getElementById('macos-desktop');
    this.currentTheme = localStorage.getItem('macos_theme') || 'dark';
    this.currentWallpaper = localStorage.getItem('macos_wallpaper') || 'wallpaper-sonoma';
    
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.applyWallpaper(this.currentWallpaper);
    this.initClock();
    this.initWindows();
    this.initDock();
    this.initDesktopIcons();
    this.initSpotlight();
    this.initFinderContent();
    this.initPreviewContent();
    this.initSettingsContent();
    this.initDropdownMenu();

    // Default open Ask AI (and Finder on desktop) on launch to welcome visitor!
    const isMobile = window.innerWidth <= 768;
    setTimeout(() => {
      this.openWindow('app-ask-ai');
      if (!isMobile) {
        this.openWindow('app-finder');
      }
    }, 400);
  }

  // Clock in Top Menu Bar
  initClock() {
    const clockEl = document.getElementById('topbar-clock');
    const updateTime = () => {
      if (!clockEl) return;
      const now = new Date();
      const options = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric', 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      };
      clockEl.textContent = now.toLocaleDateString('en-US', options).replace(/,/g, '');
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  // Windows Setup & Dragging
  initWindows() {
    const windowEls = document.querySelectorAll('.macos-window');
    windowEls.forEach((win) => {
      const id = win.id;
      this.windows[id] = {
        el: win,
        isMinimized: false,
        isMaximized: false,
        prevBounds: null
      };

      // Click to focus
      win.addEventListener('mousedown', () => {
        this.focusWindow(id);
      });

      // Traffic Light Buttons
      const closeBtn = win.querySelector('.traffic-close');
      const minBtn = win.querySelector('.traffic-min');
      const maxBtn = win.querySelector('.traffic-max');

      if (closeBtn) closeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.closeWindow(id); });
      if (minBtn) minBtn.addEventListener('click', (e) => { e.stopPropagation(); this.minimizeWindow(id); });
      if (maxBtn) maxBtn.addEventListener('click', (e) => { e.stopPropagation(); this.toggleMaximizeWindow(id); });

      // Title bar drag
      const titlebar = win.querySelector('.window-titlebar');
      if (titlebar) {
        this.makeDraggable(win, titlebar);
      }
    });
  }

  makeDraggable(winEl, handle) {
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    const onMouseDown = (e) => {
      // Do not drag on mobile to preserve natural touch scrolling
      if (window.innerWidth <= 768) return;
      if (e.target.closest('.traffic-lights') || e.target.closest('button')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = winEl.offsetLeft;
      initialTop = winEl.offsetTop;

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      // Keep within viewport bounds
      const minTop = 28; // height of menubar
      const maxTop = window.innerHeight - 90;
      const maxLeft = window.innerWidth - 100;
      const minLeft = -winEl.offsetWidth + 100;

      newTop = Math.max(minTop, Math.min(newTop, maxTop));
      newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));

      winEl.style.left = `${newLeft}px`;
      winEl.style.top = `${newTop}px`;
    };

    const onMouseUp = () => {
      isDragging = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    handle.addEventListener('mousedown', onMouseDown);
  }

  focusWindow(id) {
    const win = this.windows[id];
    if (!win) return;
    this.highestZIndex += 2;
    win.el.style.zIndex = this.highestZIndex;

    document.querySelectorAll('.macos-window').forEach(w => w.classList.remove('active'));
    win.el.classList.remove('minimized');
    win.el.classList.add('active');
    this.activeWindow = id;

    // Update active app title in top menu bar
    const titleEl = win.el.querySelector('.window-title');
    const appNameEl = document.getElementById('menubar-app-name');
    if (appNameEl && titleEl) {
      appNameEl.textContent = titleEl.textContent;
    }

    if (id === 'app-terminal' && window.terminalApp) {
      setTimeout(() => window.terminalApp.focus(), 50);
    }
  }

  openWindow(id) {
    const win = this.windows[id];
    if (!win) return;

    win.el.style.display = 'flex';
    win.el.classList.remove('minimized', 'closing');
    win.isMinimized = false;
    this.focusWindow(id);

    if (id === 'app-terminal' && window.terminalApp) {
      setTimeout(() => window.terminalApp.focus(), 80);
    }

    // Mark dock icon as open
    const dockIcon = document.querySelector(`.dock-item[data-window="${id}"]`);
    if (dockIcon) {
      dockIcon.classList.add('open');
    }
  }

  closeWindow(id) {
    const win = this.windows[id];
    if (!win) return;
    win.el.classList.add('closing');
    setTimeout(() => {
      win.el.style.display = 'none';
      win.el.classList.remove('closing');
      // Update dock
      const dockIcon = document.querySelector(`.dock-item[data-window="${id}"]`);
      if (dockIcon) {
        dockIcon.classList.remove('open');
      }
    }, 180);
  }

  minimizeWindow(id) {
    const win = this.windows[id];
    if (!win) return;
    win.el.classList.add('minimized');
    win.isMinimized = true;
  }

  toggleMaximizeWindow(id) {
    const win = this.windows[id];
    if (!win) return;
    if (win.isMaximized) {
      // Restore
      if (win.prevBounds) {
        win.el.style.top = win.prevBounds.top;
        win.el.style.left = win.prevBounds.left;
        win.el.style.width = win.prevBounds.width;
        win.el.style.height = win.prevBounds.height;
      }
      win.el.classList.remove('maximized');
      win.isMaximized = false;
    } else {
      // Maximize
      win.prevBounds = {
        top: win.el.style.top,
        left: win.el.style.left,
        width: win.el.style.width,
        height: win.el.style.height
      };
      win.el.classList.add('maximized');
      win.isMaximized = true;
    }
    this.focusWindow(id);
  }

  // Dock items handling
  initDock() {
    const dockItems = document.querySelectorAll('.dock-item');
    dockItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetId = item.getAttribute('data-window');
        if (targetId) {
          const win = this.windows[targetId];
          if (win && win.isMinimized) {
            win.el.classList.remove('minimized');
            win.isMinimized = false;
            this.focusWindow(targetId);
          } else if (win && win.el.style.display !== 'none' && this.activeWindow === targetId) {
            // Minimize if already active
            this.minimizeWindow(targetId);
          } else {
            this.openWindow(targetId);
          }
        }
      });
    });
  }

  // Desktop Icons selection & double click (or single tap on mobile) to launch
  initDesktopIcons() {
    const icons = document.querySelectorAll('.desktop-icon');
    const isTouchOrMobile = () => window.innerWidth <= 768 || ('ontouchstart' in window);

    icons.forEach(icon => {
      const launch = () => {
        const target = icon.getAttribute('data-target');
        const filter = icon.getAttribute('data-filter');
        if (target) {
          this.openWindow(target);
          if (target === 'app-finder' && filter) {
            this.filterFinder(filter);
          }
        }
      };

      icon.addEventListener('click', (e) => {
        e.stopPropagation();
        icons.forEach(i => i.classList.remove('selected'));
        icon.classList.add('selected');
        // On mobile or touch devices, single tap immediately opens the item
        if (isTouchOrMobile()) {
          launch();
        }
      });

      icon.addEventListener('dblclick', () => {
        launch();
      });
    });

    // Deselect icons when clicking desktop background
    if (this.desktop) {
      this.desktop.addEventListener('click', (e) => {
        if (!e.target.closest('.desktop-icon') && !e.target.closest('.macos-window') && !e.target.closest('.macos-dock')) {
          icons.forEach(i => i.classList.remove('selected'));
        }
      });
    }
  }

  // Spotlight Search
  initSpotlight() {
    const modal = document.getElementById('spotlight-modal');
    const input = document.getElementById('spotlight-input');
    const results = document.getElementById('spotlight-results');
    const trigger = document.getElementById('topbar-spotlight-btn');

    const toggle = () => {
      if (modal.classList.contains('show')) {
        modal.classList.remove('show');
      } else {
        modal.classList.add('show');
        if (input) {
          input.value = '';
          input.focus();
          renderSearchResults('');
        }
      }
    };

    if (trigger) trigger.addEventListener('click', toggle);

    // Cmd+K or Ctrl+K
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggle();
      } else if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
      }
    });

    const renderSearchResults = (query) => {
      if (!results) return;
      results.innerHTML = '';
      const q = query.toLowerCase().trim();

      const items = [
        { title: 'Ask Rohit AI Assistant', sub: 'Chat with streaming AI about Rohit\'s profile', action: () => this.openWindow('app-ask-ai') },
        { title: 'AutoAnalyst Pro', sub: 'Flask + PostgreSQL platform · 100k rows in 14.6 s · DAX engine', action: () => { this.openWindow('app-finder'); this.filterFinder('ml'); } },
        { title: 'Safe Drive Vision AI', sub: '1st Place Tech Fest 2026 · MediaPipe + YOLOv8 + FastAPI on Vercel', action: () => { this.openWindow('app-finder'); this.filterFinder('cv'); } },
        { title: 'Road Accident Analysis', sub: '307,973 UK records · Decision Tree (81%) & Random Forest (84%)', action: () => { this.openWindow('app-finder'); this.filterFinder('bi'); } },
        { title: 'Smart Physio Detection System', sub: '1st Place Tech Fest 2025 Winner', action: () => { this.openWindow('app-finder'); this.filterFinder('cv'); } },
        { title: 'View Current Resume (Preview)', sub: 'Updated Resume · CGPA 9.24/10 (till 7th sem)', action: () => this.openWindow('app-preview') },
        { title: 'Interactive Terminal', sub: 'Explore skills, projects, neofetch via CLI', action: () => this.openWindow('app-terminal') },
        { title: 'GitHub & Portfolio Links', sub: 'GitHub @rohitkr2005, LinkedIn & Portfolio URL in Safari', action: () => this.openWindow('app-safari') },
        { title: 'NovaNectar Services Internship', sub: 'Data Science Intern (May–Jul 2025)', action: () => { this.openWindow('app-ask-ai'); window.askAI.askQuestion('Tell me about Rohit\'s NovaNectar internship'); } }
      ];

      const filtered = q ? items.filter(i => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)) : items;

      filtered.forEach(item => {
        const row = document.createElement('div');
        row.className = 'spotlight-item';
        row.innerHTML = `
          <div class="spotlight-item-icon">🔍</div>
          <div class="spotlight-item-text">
            <div class="spotlight-item-title">${item.title}</div>
            <div class="spotlight-item-sub">${item.sub}</div>
          </div>
        `;
        row.addEventListener('click', () => {
          modal.classList.remove('show');
          item.action();
        });
        results.appendChild(row);
      });
    };

    if (input) {
      input.addEventListener('input', (e) => {
        renderSearchResults(e.target.value);
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const first = results.querySelector('.spotlight-item');
          if (first) first.click();
        }
      });
    }
  }

  // Populate Finder Content with project cards
  initFinderContent() {
    const grid = document.getElementById('finder-projects-grid');
    if (!grid || !PORTFOLIO_DATA) return;

    this.renderFinderProjects(PORTFOLIO_DATA.projects);

    // Sidebar navigation
    document.querySelectorAll('.finder-sidebar .sidebar-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.finder-sidebar .sidebar-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const filter = item.getAttribute('data-filter');
        this.filterFinder(filter);
      });
    });

    // Finder Search
    const searchInput = document.getElementById('finder-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = PORTFOLIO_DATA.projects.filter(p => 
          p.title.toLowerCase().includes(query) || 
          p.tech.some(t => t.toLowerCase().includes(query)) ||
          p.category.toLowerCase().includes(query)
        );
        this.renderFinderProjects(filtered);
      });
    }
  }

  filterFinder(category) {
    if (!PORTFOLIO_DATA) return;
    let list = PORTFOLIO_DATA.projects;
    if (category === 'cv') {
      list = list.filter(p => p.category.includes('Vision'));
    } else if (category === 'bi') {
      list = list.filter(p => p.category.includes('BI') || p.category.includes('Analytics'));
    } else if (category === 'ml') {
      list = list.filter(p => p.category.includes('Machine Learning') || p.category.includes('Predictive'));
    } else if (category === 'featured') {
      list = list.filter(p => p.featured);
    }
    this.renderFinderProjects(list);
  }

  renderFinderProjects(projects) {
    const grid = document.getElementById('finder-projects-grid');
    if (!grid) return;
    grid.innerHTML = '';

    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-card-header">
          <div class="project-card-title">${p.title}</div>
          ${p.badge ? `<div class="project-card-badge">${p.badge}</div>` : ''}
        </div>
        <div class="project-card-desc">${p.summary}</div>
        <div class="project-card-tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-card-footer">
          <span style="font-size: 11px; opacity: 0.7;">${p.category}</span>
          ${p.github ? `<a href="${p.github}" target="_blank" class="project-link-btn">GitHub Repo ↗</a>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Preview App (Dual Resumes)
  initPreviewContent() {
    const tabs = document.querySelectorAll('.preview-tab');
    const docWrapper = document.getElementById('preview-doc');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const resumeType = tab.getAttribute('data-type');
        this.renderResume(resumeType);
      });
    });

    // Render default Data Science resume
    this.renderResume('ds');
  }

  renderResume(type) {
    const docWrapper = document.getElementById('preview-doc');
    if (!docWrapper) return;

    const isDS = type === 'ds';

    docWrapper.innerHTML = `
      <div class="resume-paper">
        <div class="resume-header">
          <div class="resume-name">ROHIT KUMAR MANDAL</div>
          <div class="resume-tagline">Dhanbad, Jharkhand, India</div>
          <div class="resume-contact">
            +91 9334208157 &nbsp;|&nbsp;
            <a href="mailto:rohitkr02092005@gmail.com" style="color:inherit;text-decoration:none;">rohitkr02092005@gmail.com</a> &nbsp;|&nbsp;
            <a href="https://www.linkedin.com/in/rohit-kumar-mandal-31223929a/" target="_blank" style="color:#0284c7;text-decoration:none;">linkedin.com/in/rohit-kumar-mandal-31223929a</a><br/>
            <a href="https://github.com/rohitkr2005" target="_blank" style="color:#0284c7;text-decoration:none;">github.com/rohitkr2005</a> &nbsp;|&nbsp;
            <a href="https://rohit-kumar-mandal-portfolio-macos.vercel.app" target="_blank" style="color:#0284c7;text-decoration:none;">rohit-kumar-mandal-portfolio-macos.vercel.app</a>
          </div>
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Professional Summary</div>
          <p style="font-size: 12px; line-height: 1.5; color: #374151;">
            Final-year Data Science student who enjoys turning messy data into working tools. I build projects end to end, including <strong>AutoAnalyst Pro</strong>, an automated data-analysis platform, and <strong>Safe Drive Vision AI</strong>, a real-time driver-monitoring system. Looking for a Data Science, AI/ML or Analyst internship where I can do real work and grow into a full-time role.
          </p>
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Education</div>
          <div class="resume-item">
            <div class="resume-item-row">
              <span><strong>Nalanda University Centre, Neemrana</strong> &nbsp;|&nbsp; B.Sc. (Hons.) Data Science &nbsp;|&nbsp; 2023 – 2027</span>
            </div>
            <div class="resume-item-sub">CGPA: <strong>9.24/10</strong> (till 7th semester)</div>
            <div class="resume-item-sub">CBSE Class XII: 87% (2023) &nbsp;|&nbsp; CBSE Class X: 94.5% (2021)</div>
          </div>
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Experience</div>
          <div class="resume-item">
            <div class="resume-item-row">
              <span>NovaNectar Services Pvt. Ltd.</span>
              <span>May 2025 – Jul 2025</span>
            </div>
            <div class="resume-item-sub" style="display:flex;justify-content:space-between;">
              <span><em>Data Science Intern</em></span>
              <span><em>60-Day Internship</em></span>
            </div>
            <ul class="resume-bullets">
              <li>Performed data cleaning, EDA, feature engineering and visualization using Python, Pandas and NumPy.</li>
              <li>Built and tuned regression and classification models in Scikit-learn using cross-validation.</li>
              <li>Delivered end-to-end ML tasks: car and house price prediction, landslide prediction, coupon sales prediction and IMDB sentiment analysis.</li>
            </ul>
          </div>
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Projects</div>
          ${isDS ? `
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>AutoAnalyst Pro</strong> <span style="font-weight:400;color:#4b5563;">| Python, Flask, Pandas, Scikit-learn, PostgreSQL, Chart.js</span></span>
                <span><a href="https://github.com/rohitkr2005/AutoAnalyst_Pro" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Built and deployed a full-stack web platform that automates cleaning, EDA, ML and multi-table modeling of messy CSV, Excel and JSON files, with a custom <strong>Data Health Score</strong> (raised from 86.0% to 99.7% on an e-commerce file).</li>
                <li>Designed an 8-step cleaning pipeline (deduplication, hidden-null detection, currency/date parsing, IQR outlier capping, median/mode imputation); cleans <strong>100,000 messy rows in 14.6 s</strong>.</li>
                <li>Added an ML lab (K-Means + PCA, Isolation Forest anomaly detection, Random Forest driver ranking) and a local plain-English Q&amp;A module with no external LLM calls.</li>
                <li>Implemented star-schema joins with auto key detection, an in-memory DAX engine, a read-only PostgreSQL SQL connector, OAuth/OTP authentication, rate limiting and 7 export formats.</li>
              </ul>
            </div>
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>Safe Drive Vision AI</strong> <span style="font-weight:400;color:#4b5563;">| Python, OpenCV, MediaPipe, YOLOv8, FastAPI, PostgreSQL</span></span>
                <span><a href="https://github.com/rohitkr2005/SafeDriveVision.ai" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Built a real-time driver-monitoring system detecting drowsiness (Eye Aspect Ratio over consecutive frames), yawning (Mouth Aspect Ratio) and head tilt from MediaPipe facial landmarks, plus YOLOv8 mobile-phone detection with audio alerts.</li>
                <li>Deployed a login-protected fleet dashboard on Vercel (FastAPI + PostgreSQL/SQLAlchemy backend, bcrypt-hashed credentials) with vehicle registry, live alert logging, severity filters and CSV export.</li>
              </ul>
            </div>
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>Road Accident Analysis</strong> <span style="font-weight:400;color:#4b5563;">| Python, Pandas, Seaborn, Scikit-learn</span></span>
                <span><a href="https://github.com/rohitkr2005/Road_Accident_Analysis" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Cleaned and analyzed 307,973 UK accident records across 21 variables.</li>
                <li>Found that 85.5% of accidents are "Slight", commute hours (08:00 and 15:00–17:00) peak, and rural roads have a fatal-accident rate of 2.2% vs 0.8% in urban areas.</li>
                <li>Trained Decision Tree (81%) and Random Forest (84%) severity classifiers; diagnosed class imbalance using per-class precision and recall.</li>
              </ul>
            </div>
          ` : `
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>Road Accident Analysis</strong> <span style="font-weight:400;color:#4b5563;">| Python, Pandas, Seaborn, Scikit-learn</span></span>
                <span><a href="https://github.com/rohitkr2005/Road_Accident_Analysis" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Cleaned and analyzed 307,973 UK accident records across 21 variables.</li>
                <li>Found that 85.5% of accidents are "Slight", commute hours (08:00 and 15:00–17:00) peak, and rural roads have a fatal-accident rate of 2.2% vs 0.8% in urban areas.</li>
                <li>Trained Decision Tree (81%) and Random Forest (84%) severity classifiers; diagnosed class imbalance using per-class precision and recall.</li>
              </ul>
            </div>
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>AutoAnalyst Pro (BI &amp; Modeling)</strong> <span style="font-weight:400;color:#4b5563;">| Flask, Pandas, PostgreSQL, Chart.js</span></span>
                <span><a href="https://github.com/rohitkr2005/AutoAnalyst_Pro" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>8-step automated cleaning pipeline lifting Data Health Score from 86.0% to 99.7% (100,000 messy rows in 14.6 s).</li>
                <li>Star-schema joins with auto key detection, in-memory DAX engine, read-only PostgreSQL SQL connector, and 7 export formats.</li>
              </ul>
            </div>
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>Netflix Global Content Dashboard</strong> <span style="font-weight:400;color:#4b5563;">| Power BI, DAX, Power Query</span></span>
                <span><a href="https://github.com/rohitkr2005/Netflix-Analysis-PowerBI" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Analyzed 5,000+ titles by content type, genre, rating, country, and release trends with interactive Power BI visualizations.</li>
              </ul>
            </div>
            <div class="resume-item">
              <div class="resume-item-row">
                <span><strong>Sample Superstore Profit Report</strong> <span style="font-weight:400;color:#4b5563;">| Power BI, DAX, Data Modeling</span></span>
                <span><a href="https://github.com/rohitkr2005/Superstore-Profit-Report-Dashboard" target="_blank" style="color:#0284c7;text-decoration:none;font-size:11px;">GitHub ↗</a></span>
              </div>
              <ul class="resume-bullets">
                <li>Star-schema financial dashboard tracking sales, profit, and quantity across regions, segments, and sub-categories.</li>
              </ul>
            </div>
          `}
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Technical Skills</div>
          <div style="font-size: 11.5px; line-height: 1.6; color: #374151;">
            <div><strong>Programming &amp; Databases:</strong> Python, SQL</div>
            <div><strong>Data Analysis &amp; BI:</strong> Pandas, NumPy, Data Cleaning, EDA, Statistics, Excel, Power BI, Data Visualization, Matplotlib, Seaborn</div>
            <div><strong>Machine Learning &amp; AI:</strong> Scikit-learn, Regression, Classification, Clustering, Feature Engineering, NLP, OpenCV, MediaPipe, YOLO, TensorFlow, PyTorch, CNN, LLMs, RAG, AI Agents</div>
            <div><strong>Web &amp; Tools:</strong> Flask, FastAPI, Streamlit, HTML/CSS/JavaScript, Git/GitHub, Jupyter, Google Colab</div>
          </div>
        </div>

        <div class="resume-section">
          <div class="resume-section-title">Certifications</div>
          <ul class="resume-bullets">
            <li><strong>Forage Job Simulations:</strong> Tata Group – Data Analytics (Jan 2026), Deloitte Australia – Data Analytics (Jan 2026), British Airways – Data Science (Dec 2025)</li>
            <li><strong>IBM (Coursera):</strong> Data Visualization with Python, Data Analysis with Python, Databases and SQL for Data Science with Python, Python Project for Data Science, Python for Data Science, AI &amp; Development</li>
          </ul>
        </div>

        <div class="resume-section" style="margin-bottom: 0;">
          <div class="resume-section-title">Achievements</div>
          <ul class="resume-bullets">
            <li><strong>All India Rank 43</strong>, Common Internship Test by Internship Studio (also completed its AI Internship, 2024)</li>
            <li><strong>1st Place</strong>, Tech Fest 2026 and 2025 (led teams of 4); <strong>1st Place</strong>, Open House Debate 2025</li>
          </ul>
        </div>
      </div>
    `;
  }

  // System Settings App
  initSettingsContent() {
    const thumbs = document.querySelectorAll('.wallpaper-thumb');
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('selected'));
        thumb.classList.add('selected');
        const wp = thumb.getAttribute('data-wallpaper');
        this.applyWallpaper(wp);
      });
    });

    const themeSelect = document.getElementById('settings-theme-select');
    if (themeSelect) {
      themeSelect.value = this.currentTheme;
      themeSelect.addEventListener('change', (e) => {
        this.applyTheme(e.target.value);
      });
    }
  }

  applyTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('macos_theme', theme);
  }

  applyWallpaper(wallpaperClass) {
    this.currentWallpaper = wallpaperClass;
    if (this.desktop) {
      this.desktop.className = `macos-desktop ${wallpaperClass}`;
    }
    localStorage.setItem('macos_wallpaper', wallpaperClass);
  }

  // Apple Logo Menu
  initDropdownMenu() {
    const appleBtn = document.getElementById('apple-menu-btn');
    const menu = document.getElementById('apple-dropdown-menu');

    if (appleBtn && menu) {
      appleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('show');
      });

      document.addEventListener('click', () => {
        menu.classList.remove('show');
      });
    }
  }
}

// Launch on load
window.addEventListener('DOMContentLoaded', () => {
  window.macOS = new MacOSManager();
});
