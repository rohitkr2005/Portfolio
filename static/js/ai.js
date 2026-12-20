// ==========================================================================
// Ask Rohit's AI Assistant - Controller & Real-Time Streaming Client
// ==========================================================================

class AskAIController {
  constructor() {
    this.messagesContainer = document.getElementById('ai-messages');
    this.inputField = document.getElementById('ai-input-field');
    this.sendBtn = document.getElementById('ai-send-btn');
    this.statusBadge = document.getElementById('ai-status-badge');
    
    this.history = [];
    this.isStreaming = false;
    this.abortController = null;
    
    this.initEventListeners();
    this.renderInitialGreeting();
  }

  initEventListeners() {
    if (this.sendBtn) {
      this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    }

    if (this.inputField) {
      this.inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.handleSendMessage();
        }
      });
    }

    // Quick Prompt Chips
    document.querySelectorAll('.chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const query = btn.getAttribute('data-prompt') || btn.innerText;
        this.askQuestion(query);
      });
    });

    // Clear Chat Button
    const clearBtn = document.getElementById('ai-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.clearChat());
    }
  }

  renderInitialGreeting() {
    if (!this.messagesContainer) return;
    this.messagesContainer.innerHTML = '';
    
    const greetingHtml = `
      <div class="chat-bubble assistant">
        <h3>👋 Hi, I'm Rohit's AI Assistant!</h3>
        <p>I'm grounded in Rohit Kumar Mandal's current resume, projects, and experience.</p>
        <p>Ask me about <strong>AutoAnalyst Pro</strong>, <strong>Safe Drive Vision AI</strong>, <strong>Road Accident Analysis</strong>, his <strong>NovaNectar internship</strong>, skills (Python, SQL, ML, CV, LLMs/RAG, FastAPI), or why he'd be a great hire!</p>
      </div>
    `;
    this.messagesContainer.innerHTML = greetingHtml;
  }

  async askQuestion(query) {
    if (this.isStreaming) return;
    if (this.inputField) {
      this.inputField.value = query;
    }
    await this.handleSendMessage();
  }

  async handleSendMessage() {
    if (this.isStreaming) return;
    const text = this.inputField ? this.inputField.value.trim() : '';
    if (!text) return;

    // Clear input
    if (this.inputField) this.inputField.value = '';

    // Append User Message Bubble
    this.appendMessage('user', text);
    this.history.push({ role: 'user', content: text });

    // Append Assistant Bubble placeholder with cursor
    const assistantBubble = this.createAssistantBubble();
    this.messagesContainer.appendChild(assistantBubble);
    this.scrollToBottom();

    // Set streaming status
    this.isStreaming = true;
    this.updateStatus(true);
    this.abortController = new AbortController();

    let fullResponse = '';

    try {
      // Backend handles model and API key securely via server-side .env
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text,
          history: this.history.slice(-6),
          streaming: true // Requested requirement: streaming=true
        }),
        signal: this.abortController.signal
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop(); // keep remainder

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const dataStr = trimmed.slice(6);
            if (dataStr === '[DONE]') {
              break;
            }
            try {
              const data = JSON.parse(dataStr);
              if (data.token) {
                fullResponse += data.token;
                assistantBubble.innerHTML = this.renderMarkdown(fullResponse) + '<span class="streaming-cursor"></span>';
                this.scrollToBottom();
              }
              if (data.done) {
                break;
              }
            } catch (err) {
              console.error('Error parsing SSE event:', err);
            }
          }
        }
      }

      // Remove blinking cursor on completion
      assistantBubble.innerHTML = this.renderMarkdown(fullResponse);
      this.history.push({ role: 'assistant', content: fullResponse });

    } catch (error) {
      if (error.name === 'AbortError') {
        assistantBubble.innerHTML += '<br/><em>[Stream stopped by user]</em>';
      } else {
        console.warn('Backend streaming encountered status error, falling back to instant client intelligence:', error);
        // Seamless Client-Side Fallback: streams direct, brain-powered answers without showing errors
        const fallbackAnswer = this.generateClientFallbackAnswer(text);
        await this.simulateTokenStream(assistantBubble, fallbackAnswer);
        this.history.push({ role: 'assistant', content: fallbackAnswer });
      }
    } finally {
      this.isStreaming = false;
      this.abortController = null;
      this.updateStatus(false);
      this.scrollToBottom();
    }
  }

  async simulateTokenStream(bubble, fullText) {
    bubble.innerHTML = '<span class="streaming-cursor"></span>';
    const words = fullText.split(' ');
    let current = '';

    for (let i = 0; i < words.length; i++) {
      current += (i === 0 ? '' : ' ') + words[i];
      bubble.innerHTML = this.renderMarkdown(current) + '<span class="streaming-cursor"></span>';
      this.scrollToBottom();
      await new Promise(r => setTimeout(r, 18));
    }
    bubble.innerHTML = this.renderMarkdown(fullText);
  }

  generateClientFallbackAnswer(query) {
    const q = query.toLowerCase().trim();

    // AutoAnalyst Pro
    if (q.includes('autoanalyst') || q.includes('auto analyst') || q.includes('health score')) {
      return (
        "### 🤖 AutoAnalyst Pro\n\n" +
        "**Stack:** `Python`, `Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, `Chart.js`\n\n" +
        "- **Full-Stack Platform:** Automates cleaning, EDA, ML, and multi-table modeling of messy CSV, Excel, and JSON files with a custom **Data Health Score** (raised from **86.0% to 99.7%** on an e-commerce file).\n" +
        "- **8-Step Cleaning Pipeline:** Deduplication, hidden-null detection, currency/date parsing, IQR outlier capping, and median/mode imputation — cleans **100,000 messy rows in 14.6 s**.\n" +
        "- **ML Lab & Local Q&A:** Includes **K-Means + PCA**, **Isolation Forest** anomaly detection, **Random Forest** driver ranking, and a **local plain-English Q&A module** with no external LLM calls.\n" +
        "- **Modeling & Security:** Star-schema joins with auto key detection, an **in-memory DAX engine**, a read-only **PostgreSQL SQL connector**, **OAuth/OTP authentication**, rate limiting, and **7 export formats**.\n" +
        "- **GitHub:** [rohitkr2005/AutoAnalyst_Pro](https://github.com/rohitkr2005/AutoAnalyst_Pro)"
      );
    }

    // Safe Drive Vision AI
    if (q.includes('safe drive') || q.includes('safedrive') || q.includes('driver') || q.includes('yawning') || q.includes('drowsiness') || q.includes('fleet')) {
      return (
        "### 🚗 Safe Drive Vision AI (1st Place – Tech Fest 2026)\n\n" +
        "**Stack:** `Python`, `OpenCV`, `MediaPipe`, `YOLOv8`, `FastAPI`, `PostgreSQL`\n\n" +
        "- **Real-Time Driver Monitoring:** Detects drowsiness (**Eye Aspect Ratio** over consecutive frames), yawning (**Mouth Aspect Ratio**), and **head tilt** from MediaPipe facial landmarks, plus **YOLOv8** mobile-phone detection with audio alerts.\n" +
        "- **Deployed Fleet Dashboard:** Login-protected dashboard deployed on **Vercel** (`FastAPI` + `PostgreSQL/SQLAlchemy` backend, `bcrypt`-hashed credentials) with vehicle registry, live alert logging, severity filters, and CSV export.\n" +
        "- **GitHub:** [rohitkr2005/SafeDriveVision.ai](https://github.com/rohitkr2005/SafeDriveVision.ai)"
      );
    }

    // Road Accident Analysis
    if (q.includes('road accident') || q.includes('accident') || q.includes('307')) {
      return (
        "### 📊 Road Accident Analysis\n\n" +
        "**Stack:** `Python`, `Pandas`, `Seaborn`, `Scikit-learn`\n\n" +
        "- Cleaned and analyzed **307,973 UK accident records** across **21 variables**.\n" +
        "- **Key Findings:** **85.5%** of accidents are 'Slight', commute hours (**08:00** and **15:00–17:00**) peak, and rural roads have a fatal-accident rate of **2.2% vs 0.8%** in urban areas.\n" +
        "- **Modeling:** Trained **Decision Tree (81%)** and **Random Forest (84%)** severity classifiers; diagnosed class imbalance using **per-class precision and recall**.\n" +
        "- **GitHub:** [rohitkr2005/Road_Accident_Analysis](https://github.com/rohitkr2005/Road_Accident_Analysis)"
      );
    }

    // Python
    if (q.includes('python')) {
      return (
        "**Yes, absolutely!** Rohit is highly proficient in **Python** and uses it across Data Science, ML, Computer Vision, and full-stack web apps:\n\n" +
        "- **AutoAnalyst Pro:** `Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, `Chart.js` — cleans **100,000 messy rows in 14.6 s**.\n" +
        "- **Safe Drive Vision AI:** `OpenCV`, `MediaPipe`, `YOLOv8`, and a deployed `FastAPI` + `PostgreSQL/SQLAlchemy` fleet dashboard on Vercel.\n" +
        "- **Road Accident Analysis:** Analyzed **307,973 UK records**; Decision Tree (**81%**) and Random Forest (**84%**) classifiers.\n" +
        "- **NovaNectar Internship:** Built and tuned regression and classification models in `Scikit-learn` using cross-validation.\n" +
        "- **IBM (Coursera):** 5 Python & Data Science certifications."
      );
    }

    // SQL / Database
    if (q.includes('sql') || q.includes('postgres') || q.includes('database') || q.includes('dax')) {
      return (
        "**Yes!** Rohit works with **SQL**, **PostgreSQL**, and analytical modeling:\n\n" +
        "- **AutoAnalyst Pro:** Read-only PostgreSQL SQL connector, star-schema joins with auto key detection, and an in-memory DAX engine.\n" +
        "- **Safe Drive Vision AI:** FastAPI + PostgreSQL/SQLAlchemy backend on Vercel with bcrypt-hashed credentials, vehicle registry, and live alert logging.\n" +
        "- **Certification:** IBM's *Databases and SQL for Data Science with Python* (Coursera)."
      );
    }

    // Power BI / BI / Analytics
    if (q.includes('power bi') || q.includes('powerbi') || q.includes('dashboard') || q.includes('excel')) {
      return (
        "**Yes!** Rohit builds Data Analysis & BI solutions using **Power BI, Excel, Pandas, NumPy, Matplotlib, Seaborn**, and **SQL**:\n\n" +
        "- **AutoAnalyst Pro:** Star-schema joins, in-memory DAX engine, `Chart.js` visualizations, and 7 export formats.\n" +
        "- **Road Accident Analysis:** 307,973 UK records (85.5% Slight, peak commute hours 08:00 & 15:00–17:00, rural vs urban fatal rate 2.2% vs 0.8%).\n" +
        "- **Power BI Dashboards:** Netflix Global Content (5,000+ titles) and Sample Superstore Profit Report.\n" +
        "- **Forage Simulations:** Tata Group – Data Analytics (Jan 2026) and Deloitte Australia – Data Analytics (Jan 2026)."
      );
    }

    // Computer Vision & YOLO
    if (q.includes('computer vision') || q.includes('opencv') || q.includes('mediapipe') || q.includes('yolo') || /\bcv\b/.test(q)) {
      return (
        "**Yes!** Computer Vision is one of Rohit's core specializations:\n\n" +
        "- **Safe Drive Vision AI (1st Place, Tech Fest 2026):** Detects drowsiness (Eye Aspect Ratio over consecutive frames), yawning (Mouth Aspect Ratio), and head tilt from MediaPipe facial landmarks, plus YOLOv8 mobile-phone detection with audio alerts.\n" +
        "- **Smart Physio Detection System (1st Place, Tech Fest 2025):** Real-time rehabilitation posture assessment.\n" +
        "- **Stack:** `OpenCV`, `MediaPipe`, `YOLOv8`, `TensorFlow`, `PyTorch`, `CNN`."
      );
    }

    // LLMs / RAG / AI Agents
    if (q.includes('llm') || q.includes('rag') || q.includes('agent')) {
      return (
        "**Yes!** Rohit's AI skills include **LLMs, RAG, and AI Agents** alongside `Scikit-learn`, `TensorFlow`, `PyTorch`, `CNN`, and `NLP`.\n\n" +
        "In **AutoAnalyst Pro**, he also engineered a **local plain-English Q&A module with no external LLM calls**."
      );
    }

    // Skills Overview
    if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
      return (
        "### 🛠️ Rohit's Technical Skills\n\n" +
        "- **Programming & Databases:** Python, SQL\n" +
        "- **Data Analysis & BI:** Pandas, NumPy, Data Cleaning, EDA, Statistics, Excel, Power BI, Data Visualization, Matplotlib, Seaborn\n" +
        "- **Machine Learning & AI:** Scikit-learn, Regression, Classification, Clustering, Feature Engineering, NLP, OpenCV, MediaPipe, YOLO, TensorFlow, PyTorch, CNN, LLMs, RAG, AI Agents\n" +
        "- **Web & Tools:** Flask, FastAPI, Streamlit, HTML/CSS/JavaScript, Git/GitHub, Jupyter, Google Colab"
      );
    }

    // NovaNectar Internship
    if (q.includes('novanectar') || q.includes('intern') || q.includes('experience') || q.includes('job')) {
      return (
        "### 💼 Experience: Data Science Intern at NovaNectar Services\n\n" +
        "**NovaNectar Services Pvt. Ltd.** | *Data Science Intern (60-Day Internship)* | **May 2025 – Jul 2025**\n\n" +
        "- Performed data cleaning, EDA, feature engineering, and visualization using **Python, Pandas, and NumPy**.\n" +
        "- Built and tuned regression and classification models in **Scikit-learn** using **cross-validation**.\n" +
        "- Delivered end-to-end ML tasks: **car and house price prediction**, **landslide prediction**, **coupon sales prediction**, and **IMDB sentiment analysis**."
      );
    }

    // Contact & Hiring
    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('join')) {
      return (
        "### 📬 Contact Rohit Kumar Mandal\n\n" +
        "- **📧 Email:** [rohitkr02092005@gmail.com](mailto:rohitkr02092005@gmail.com)\n" +
        "- **📞 Phone:** [+91 9334208157](tel:+919334208157)\n" +
        "- **📍 Location:** Dhanbad, Jharkhand, India\n" +
        "- **💼 LinkedIn:** [linkedin.com/in/rohit-kumar-mandal-31223929a](https://www.linkedin.com/in/rohit-kumar-mandal-31223929a/)\n" +
        "- **🐙 GitHub:** [github.com/rohitkr2005](https://github.com/rohitkr2005)\n" +
        "- **🌐 Portfolio:** [rohit-kumar-mandal-portfolio-macos.vercel.app](https://rohit-kumar-mandal-portfolio-macos.vercel.app)\n\n" +
        "Looking for a **Data Science, AI/ML, or Analyst internship** where he can do real work and grow into a full-time role."
      );
    }

    // Tech Fest Wins & Achievements
    if (q.includes('tech fest') || q.includes('award') || q.includes('achievement') || q.includes('air 43') || q.includes('debate')) {
      return (
        "### 🏆 Achievements\n\n" +
        "- 🎖️ **All India Rank 43**, Common Internship Test by **Internship Studio** (also completed its **AI Internship, 2024**)\n" +
        "- 🥇 **1st Place, Tech Fest 2026 and 2025** (led teams of 4)\n" +
        "- 🥇 **1st Place, Open House Debate 2025**"
      );
    }

    // Certifications
    if (q.includes('certif') || q.includes('coursera') || q.includes('forage') || q.includes('ibm')) {
      return (
        "### 📜 Certifications\n\n" +
        "- **Forage Job Simulations:** Tata Group – Data Analytics *(Jan 2026)*, Deloitte Australia – Data Analytics *(Jan 2026)*, British Airways – Data Science *(Dec 2025)*\n" +
        "- **IBM (Coursera):** Data Visualization with Python, Data Analysis with Python, Databases and SQL for Data Science with Python, Python Project for Data Science, Python for Data Science, AI & Development\n" +
        "- **Internship Studio:** AI Internship *(2024)*"
      );
    }

    // Education
    if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('cgpa') || q.includes('school') || q.includes('nalanda') || q.includes('semester')) {
      return (
        "### 🎓 Education\n\n" +
        "- **Nalanda University Centre, Neemrana** — *B.Sc. (Hons.) Data Science* (2023 – 2027)\n" +
        "  - **CGPA: 9.24/10 (till 7th semester)**\n" +
        "- **CBSE Class XII (2023):** **87%**\n" +
        "- **CBSE Class X (2021):** **94.5%**"
      );
    }

    // Why Hire / HR
    if (q.includes('why should we hire') || q.includes('why hire') || q.includes('why you') || q.includes('strength')) {
      return (
        "### 🎯 Why You Should Hire Rohit Kumar Mandal\n\n" +
        "1. **Shipped Full-Stack Tools:** Built **AutoAnalyst Pro** (cleans 100k messy rows in **14.6 s**, Data Health Score **86.0% → 99.7%**, DAX engine, OAuth/OTP auth) and **Safe Drive Vision AI** (real-time CV + deployed FastAPI/PostgreSQL fleet dashboard).\n" +
        "2. **Analytical Rigor:** Cleaned **307,973 UK accident records** and diagnosed class imbalance with per-class precision & recall on **81% Decision Tree / 84% Random Forest** classifiers.\n" +
        "3. **Leadership:** Led teams of 4 to **1st Place at Tech Fest 2026 & 2025**; **1st Place in Open House Debate 2025**.\n" +
        "4. **Academic Standing:** **CGPA 9.24/10 (till 7th semester)** and **AIR 43** (Common Internship Test)."
      );
    }

    // Projects
    if (q.includes('project') || q.includes('projects') || q.includes('what did he build') || q.includes('portfolio') || q.includes('built')) {
      return (
        "### 🚀 Rohit's Featured Projects\n\n" +
        "1. **AutoAnalyst Pro** (`Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, `Chart.js`): 8-step cleaning pipeline (100k rows in 14.6 s), ML lab, local plain-English Q&A, star-schema joins, in-memory DAX engine, OAuth/OTP auth, 7 export formats.\n" +
        "2. **Safe Drive Vision AI 🥇 (Tech Fest 2026)** (`OpenCV`, `MediaPipe`, `YOLOv8`, `FastAPI`, `PostgreSQL`): Real-time EAR/MAR/head tilt + YOLOv8 phone detection with a Vercel-deployed fleet dashboard.\n" +
        "3. **Road Accident Analysis** (`Python`, `Pandas`, `Seaborn`, `Scikit-learn`): 307,973 UK records; Decision Tree (81%) & Random Forest (84%) classifiers with class-imbalance diagnostics.\n" +
        "4. **Smart Physio Detection System 🥇 (Tech Fest 2025):** Real-time rehabilitation posture assessment.\n\n" +
        "*Open Finder on the desktop to explore all projects and GitHub repositories!*"
      );
    }

    // Default Overview
    return (
      "**I'm Rohit's AI Assistant.** I can answer questions about Rohit Kumar Mandal's projects, " +
      "technical skills, internship experience, education, or why he'd be a great fit.\n\n" +
      "Try asking:\n" +
      "- 🤖 **'Tell me about AutoAnalyst Pro'**\n" +
      "- 🚗 **'How does Safe Drive Vision AI work?'**\n" +
      "- 📊 **'What did Rohit find in Road Accident Analysis?'**\n" +
      "- 💼 **'What did Rohit do at NovaNectar Services?'**\n" +
      "- 🎓 **'What is his current CGPA and education?'**\n" +
      "- 📬 **'How can I contact Rohit?'**"
    );
  }

  createAssistantBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble assistant';
    bubble.innerHTML = '<span class="streaming-cursor"></span>';
    return bubble;
  }

  appendMessage(role, text) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${role}`;
    if (role === 'user') {
      bubble.textContent = text;
    } else {
      bubble.innerHTML = this.renderMarkdown(text);
    }
    this.messagesContainer.appendChild(bubble);
    this.scrollToBottom();
  }

  scrollToBottom() {
    if (this.messagesContainer) {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
  }

  updateStatus(generating) {
    if (!this.statusBadge) return;
    if (generating) {
      this.statusBadge.textContent = 'Generating...';
      this.statusBadge.style.color = '#a855f7';
      this.statusBadge.style.background = 'rgba(168, 85, 247, 0.15)';
    } else {
      this.statusBadge.textContent = 'Online';
      this.statusBadge.style.color = '#16a34a';
      this.statusBadge.style.background = 'rgba(34, 197, 94, 0.15)';
    }
  }

  clearChat() {
    if (this.isStreaming && this.abortController) {
      this.abortController.abort();
    }
    this.history = [];
    this.renderInitialGreeting();
  }

  // Safe and clean Markdown rendering
  renderMarkdown(text) {
    if (!text) return '';
    let html = text;

    // Escape basic html tags except what we generate
    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Headings (###, ##, #)
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^# (.*$)/gim, '<h3>$1</h3>');

    // Bold (**text** or __text__)
    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
    html = html.replace(/__(.*?)__/gim, '<strong>$1</strong>');

    // Italics (*text* or _text_)
    html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');

    // Inline code (`code`)
    html = html.replace(/`([^`]+)`/gim, '<code>$1</code>');

    // Markdown Links [text](url)
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s]+)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>');

    // Bullet points (- or * )
    html = html.replace(/^\s*[-*]\s+(.*$)/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>');
    // Consolidate adjacent <ul>
    html = html.replace(/<\/ul>\s*<ul>/gim, '');

    // Numbered lists
    html = html.replace(/^\s*\d+\.\s+(.*$)/gim, '<li>$1</li>');

    // Line breaks
    html = html.replace(/\n\n/g, '<br/><br/>');
    html = html.replace(/\n/g, '<br/>');

    return html;
  }
}

// Instantiate on load
window.addEventListener('DOMContentLoaded', () => {
  window.askAI = new AskAIController();
});
