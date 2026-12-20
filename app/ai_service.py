import os
import json
import asyncio
import re
from typing import AsyncGenerator, List, Dict, Any, Optional
import httpx
from app.knowledge import SYSTEM_PROMPT, ROHIT_PROFILE_DATA

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "google/gemini-2.0-flash-exp:free")


def get_grounded_fallback_response(query: str) -> str:
    """
    Intelligent brain-powered grounded response engine for Rohit Kumar Mandal.
    Strictly grounded in Rohit's current resume.
    """
    q = query.lower().strip()

    # =========================================================================
    # 1. SPECIFIC SKILL QUESTIONS (Direct Answers)
    # =========================================================================

    # Python
    if "python" in q:
        return (
            "**Yes, absolutely!** Rohit is highly proficient in **Python** and uses it as his primary language across "
            "Data Science, Machine Learning, Computer Vision, and full-stack backend development.\n\n"
            "Here is how he applies Python in real-world projects:\n"
            "- **AutoAnalyst Pro:** Built with `Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, and `Chart.js` — cleans **100,000 messy rows in 14.6 s** and includes an ML lab plus a local plain-English Q&A module.\n"
            "- **Safe Drive Vision AI:** Real-time driver monitoring using `OpenCV`, `MediaPipe`, and `YOLOv8`, paired with a `FastAPI` + `PostgreSQL/SQLAlchemy` fleet dashboard deployed on Vercel.\n"
            "- **Road Accident Analysis:** Cleaned and analyzed **307,973 UK accident records** and trained Decision Tree (**81%**) and Random Forest (**84%**) classifiers.\n"
            "- **NovaNectar Internship:** Built and tuned regression and classification models in `Scikit-learn` using cross-validation.\n"
            "- **IBM (Coursera) Certifications:** Holds 5 IBM Python & Data Science certificates, including *Python for Data Science, AI & Development*, *Data Analysis with Python*, and *Databases and SQL for Data Science with Python*."
        )

    # SQL / Database / PostgreSQL
    if any(k in q for k in ["sql", "postgres", "database", "dax"]):
        return (
            "**Yes!** Rohit works extensively with **SQL**, **PostgreSQL**, and analytical modeling:\n\n"
            "- **AutoAnalyst Pro:** Implemented a read-only **PostgreSQL SQL connector**, **star-schema joins with auto key detection**, and an **in-memory DAX engine**.\n"
            "- **Safe Drive Vision AI:** Deployed a **FastAPI + PostgreSQL/SQLAlchemy** backend on Vercel with `bcrypt`-hashed credentials, vehicle registry, live alert logging, severity filters, and CSV export.\n"
            "- **Certifications:** Completed IBM's *Databases and SQL for Data Science with Python* (Coursera)."
        )

    # Power BI / BI / Dashboards / Analytics
    if any(k in q for k in ["power bi", "powerbi", "power query", "dashboard", "business intelligence", "excel"]):
        return (
            "**Yes!** Rohit builds end-to-end **Data Analysis & BI** solutions using **Power BI, Excel, Pandas, NumPy, Matplotlib, Seaborn**, and **SQL**:\n\n"
            "- **AutoAnalyst Pro:** Includes **star-schema joins with auto key detection**, an **in-memory DAX engine**, `Chart.js` visualizations, and **7 export formats**.\n"
            "- **Road Accident Analysis:** Analyzed **307,973 UK accident records** across 21 variables — finding 85.5% Slight accidents, commute peaks at **08:00** and **15:00–17:00**, and rural fatal rate of **2.2% vs 0.8%** urban.\n"
            "- **BI Dashboards on GitHub:** Also built the **Netflix Global Content Intelligence Dashboard** (5,000+ titles), **Sample Superstore Profit Report**, and **Free Apps' Hidden Costs Dashboard** in Power BI.\n"
            "- **Job Simulations:** Completed Data Analytics simulations from **Tata Group** (Jan 2026) and **Deloitte Australia** (Jan 2026) via Forage."
        )

    # Computer Vision / OpenCV / MediaPipe / YOLO
    if any(k in q for k in ["computer vision", "opencv", "mediapipe", "yolo"]) or re.search(r'\bcv\b', q):
        return (
            "**Yes!** Computer Vision is one of Rohit's strongest areas:\n\n"
            "- **Safe Drive Vision AI (1st Place, Tech Fest 2026):** Real-time driver-monitoring system detecting drowsiness (**Eye Aspect Ratio** over consecutive frames), yawning (**Mouth Aspect Ratio**), and **head tilt** from MediaPipe facial landmarks, plus **YOLOv8** mobile-phone detection with audio alerts and a Vercel-deployed fleet dashboard.\n"
            "- **Smart Physio Detection System (1st Place, Tech Fest 2025):** Real-time exercise posture assessment using MediaPipe Pose.\n"
            "- **Core CV Stack:** `OpenCV`, `MediaPipe`, `YOLO (YOLOv8)`, `TensorFlow`, `PyTorch`, `CNN`."
        )

    # LLMs / RAG / AI Agents / GenAI
    if any(k in q for k in ["llm", "rag", "ai agent", "agents", "genai", "generative ai"]):
        return (
            "**Yes!** Rohit's current AI skill set includes **LLMs, RAG, and AI Agents**, alongside classical ML and deep learning (`Scikit-learn`, `TensorFlow`, `PyTorch`, `CNN`, `NLP`).\n\n"
            "Notably, in **AutoAnalyst Pro**, he deliberately engineered a **local plain-English Q&A module with no external LLM calls** so users can query cleaned datasets privately and deterministically without API latency or cost."
        )

    # FastAPI / Flask / Web Dev
    if any(k in q for k in ["fastapi", "flask", "streamlit", "web", "javascript", "html", "css", "full-stack", "fullstack"]):
        return (
            "**Yes!** Rohit builds and deploys full-stack data and AI web applications using **`Flask`, `FastAPI`, `Streamlit`, `HTML/CSS/JavaScript`**, and **`PostgreSQL`**:\n\n"
            "- **AutoAnalyst Pro:** Full-stack `Flask` + `PostgreSQL` + `Chart.js` platform with OAuth/OTP authentication, rate limiting, and 7 export formats.\n"
            "- **Safe Drive Vision AI:** Login-protected fleet dashboard deployed on **Vercel** with a `FastAPI` + `PostgreSQL/SQLAlchemy` backend and `bcrypt`-hashed credentials."
        )

    # Machine Learning / Scikit-learn
    if any(k in q for k in ["machine learning", "scikit", "scikit-learn", "deep learning"]) or re.search(r'\bml\b', q):
        return (
            "**Yes, definitely!** Rohit builds end-to-end **Machine Learning** pipelines from cleaning to deployment:\n\n"
            "- **AutoAnalyst Pro ML Lab:** Features **K-Means + PCA**, **Isolation Forest** anomaly detection, and **Random Forest** driver ranking.\n"
            "- **Road Accident Analysis:** Trained **Decision Tree (81%)** and **Random Forest (84%)** severity classifiers and diagnosed class imbalance using per-class precision and recall.\n"
            "- **NovaNectar Internship:** Built and tuned regression and classification models in `Scikit-learn` using cross-validation across car/house price prediction, landslide prediction, coupon sales prediction, and IMDB sentiment analysis.\n"
            "- **Stack:** `Scikit-learn`, Regression, Classification, Clustering, Feature Engineering, `NLP`, `TensorFlow`, `PyTorch`, `CNN`, `LLMs`, `RAG`, `AI Agents`."
        )

    # All Skills / Overview of Tech Stack
    if any(k in q for k in ["skill", "skills", "tech stack", "technologies", "tools", "capabilities", "what can rohit do", "what does he know"]):
        return (
            "### 🛠️ Rohit's Technical Skills\n\n"
            "- **Programming & Databases:** Python, SQL\n"
            "- **Data Analysis & BI:** Pandas, NumPy, Data Cleaning, EDA, Statistics, Excel, Power BI, Data Visualization, Matplotlib, Seaborn\n"
            "- **Machine Learning & AI:** Scikit-learn, Regression, Classification, Clustering, Feature Engineering, NLP, OpenCV, MediaPipe, YOLO, TensorFlow, PyTorch, CNN, LLMs, RAG, AI Agents\n"
            "- **Web & Tools:** Flask, FastAPI, Streamlit, HTML/CSS/JavaScript, Git/GitHub, Jupyter, Google Colab\n\n"
            "*Ask about any specific skill (e.g., 'Does Rohit know FastAPI?' or 'Tell me about his SQL and PostgreSQL work') for project examples!*"
        )

    # =========================================================================
    # 2. HR & BEHAVIORAL QUESTIONS (Brain-Powered Answers)
    # =========================================================================

    if any(k in q for k in ["why should we hire", "why hire", "why should i hire", "why rohit", "why hire you"]):
        return (
            "### 🎯 Why You Should Hire Rohit Kumar Mandal\n\n"
            "Rohit is a final-year Data Science student who builds **end-to-end, working tools** — not just notebooks:\n\n"
            "1. **Shipped Full-Stack Systems:** Built and deployed **AutoAnalyst Pro** (cleans 100,000 messy rows in **14.6 s**, lifts Data Health Score from **86.0% to 99.7%**, OAuth/OTP auth, in-memory DAX engine) and **Safe Drive Vision AI** (real-time CV + Vercel-deployed FastAPI/PostgreSQL fleet dashboard).\n"
            "2. **Analytical Rigor:** Analyzed **307,973 UK accident records** and went beyond headline accuracy (**84% Random Forest**) to diagnose class imbalance with per-class precision and recall.\n"
            "3. **Leadership & Execution:** Led teams of 4 to **1st Place at Tech Fest 2026 and 2025**, and won **1st Place in Open House Debate 2025**.\n"
            "4. **Academic & National Standing:** **CGPA 9.24/10 (till 7th semester)** at Nalanda University Centre and **All India Rank 43** in the Common Internship Test by Internship Studio.\n\n"
            "He is actively looking for a **Data Science, AI/ML, or Analyst internship** where he can do real work and grow into a full-time role."
        )

    if any(k in q for k in ["strength", "what are his strengths", "strongest skill", "greatest strength"]):
        return (
            "### 🌟 Rohit's Greatest Strengths\n\n"
            "- **End-to-End Execution:** Comfortable across the full stack — cleaning messy data, training ML/CV models, designing PostgreSQL schemas, building Flask/FastAPI backends, and deploying dashboards.\n"
            "- **Attention to Data Quality:** Built a custom Data Health Score and 8-step cleaning pipeline in AutoAnalyst Pro, and diagnosed class imbalance with per-class precision/recall on UK accident data.\n"
            "- **Team Leadership & Communication:** Led teams of 4 to back-to-back **1st Place Tech Fest** wins (2025 & 2026) and won **1st Place in Open House Debate 2025**.\n"
            "- **Consistency & Academic Rigor:** Maintains a **9.24/10 CGPA** (till 7th semester) alongside **AIR 43** nationally."
        )

    if any(k in q for k in ["weakness", "area of improvement", "areas of improvement", "what are his weaknesses"]):
        return (
            "### 🔍 Areas of Improvement & Growth Mindset\n\n"
            "- **Production Cloud & Team Scale:** Rohit has independently built and deployed full-stack apps on Vercel with FastAPI, Flask, and PostgreSQL, and is eager to deepen his experience with enterprise-scale data engineering, CI/CD, and collaborative production teams during his next internship.\n"
            "- **Depth Over Shortcuts:** He cares strongly about data cleanliness and evaluation rigor (e.g., diagnosing class imbalance instead of trusting raw accuracy), and balances that thoroughness with shipping working milestones end to end."
        )

    if any(k in q for k in ["leadership", "teamwork", "team player", "lead a team", "manage people"]):
        return (
            "### 🤝 Leadership & Team Collaboration\n\n"
            "- **Tech Fest 2026 – 1st Place:** Led a team of 4 to build **Safe Drive Vision AI**.\n"
            "- **Tech Fest 2025 – 1st Place:** Led a team of 4 to build **Smart Physio Detection System**.\n"
            "- **Open House Debate 2025 – 1st Place:** Demonstrated structured reasoning and persuasive communication."
        )

    if any(k in q for k in ["5 years", "where do you see", "career goal", "future plan", "looking for", "role"]):
        return (
            "### 🚀 Career Goals\n\n"
            "Right now, Rohit is looking for a **Data Science, AI/ML, or Analyst internship** where he can do real, hands-on work and **grow into a full-time role**.\n\n"
            "Long term, he wants to keep turning messy real-world data into reliable, deployed tools across analytics, machine learning, and AI engineering."
        )

    if any(k in q for k in ["tell me about yourself", "who is rohit", "introduce", "walk me through your resume", "bio", "summary"]):
        return (
            "### 👋 About Rohit Kumar Mandal\n\n"
            "Rohit is a **final-year Data Science student** at **Nalanda University Centre, Neemrana** (**CGPA: 9.24/10**, till 7th semester) who enjoys turning messy data into working tools.\n\n"
            "- **End-to-End Builds:** Created **AutoAnalyst Pro** (automated data-analysis platform) and **Safe Drive Vision AI** (real-time driver-monitoring system + deployed fleet dashboard).\n"
            "- **Experience:** Data Science Intern at **NovaNectar Services Pvt. Ltd.** (May – Jul 2025, 60-day internship).\n"
            "- **Recognition:** **AIR 43** (Common Internship Test, Internship Studio), **1st Place at Tech Fest 2026 & 2025** (led teams of 4), and **1st Place at Open House Debate 2025**.\n"
            "- **Current Goal:** Seeking a **Data Science, AI/ML, or Analyst internship** to do real work and grow into a full-time role."
        )

    if any(k in q for k in ["relocat", "remote", "notice period", "availab", "join", "location", "where is he based"]):
        return (
            "### 📍 Location & Contact\n\n"
            "- **Location:** Dhanbad, Jharkhand, India\n"
            "- **Looking For:** Data Science, AI/ML, or Analyst internship with growth into a full-time role\n"
            "- **Email:** [rohitkr02092005@gmail.com](mailto:rohitkr02092005@gmail.com)\n"
            "- **Phone:** [+91 9334208157](tel:+919334208157)\n"
            "- **Portfolio:** [rohit-kumar-mandal-portfolio-macos.vercel.app](https://rohit-kumar-mandal-portfolio-macos.vercel.app)"
        )

    if any(k in q for k in ["challenge", "difficult problem", "failure", "conflict", "pressure"]):
        return (
            "### 💡 Tackling Real Data & Engineering Challenges\n\n"
            "- **Messy Multi-Format Data (AutoAnalyst Pro):** Real CSV, Excel, and JSON files often contain hidden nulls, duplicates, mixed currencies/dates, and outliers. Rohit designed an **8-step cleaning pipeline** (deduplication, hidden-null detection, currency/date parsing, IQR outlier capping, median/mode imputation) that cleans **100,000 messy rows in 14.6 s** and lifted an e-commerce file's Data Health Score from **86.0% to 99.7%**.\n"
            "- **Class Imbalance (Road Accident Analysis):** With **85.5%** of the 307,973 UK accidents labeled 'Slight', headline accuracy (**84%** Random Forest) can be misleading — so Rohit diagnosed class imbalance using **per-class precision and recall**."
        )

    # =========================================================================
    # 3. SPECIFIC PROJECT DEEP-DIVES
    # =========================================================================

    if any(k in q for k in ["autoanalyst", "auto analyst", "health score", "dax engine"]):
        return (
            "### 🤖 AutoAnalyst Pro\n\n"
            "**Stack:** `Python`, `Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, `Chart.js`\n\n"
            "- **Full-Stack Platform:** Automates cleaning, EDA, ML, and multi-table modeling of messy CSV, Excel, and JSON files with a custom **Data Health Score** (raised from **86.0% to 99.7%** on an e-commerce file).\n"
            "- **8-Step Cleaning Pipeline:** Deduplication, hidden-null detection, currency/date parsing, IQR outlier capping, and median/mode imputation — cleans **100,000 messy rows in 14.6 s**.\n"
            "- **ML Lab & Local Q&A:** Includes **K-Means + PCA**, **Isolation Forest** anomaly detection, **Random Forest** driver ranking, and a **local plain-English Q&A module** with no external LLM calls.\n"
            "- **Modeling & Security:** Star-schema joins with auto key detection, an **in-memory DAX engine**, a read-only **PostgreSQL SQL connector**, **OAuth/OTP authentication**, rate limiting, and **7 export formats**.\n"
            "- **GitHub:** [rohitkr2005/AutoAnalyst_Pro](https://github.com/rohitkr2005/AutoAnalyst_Pro)"
        )

    if any(k in q for k in ["safe drive", "safedrive", "driver", "yawning", "drowsiness", "fleet"]):
        return (
            "### 🚗 Safe Drive Vision AI (1st Place – Tech Fest 2026)\n\n"
            "**Stack:** `Python`, `OpenCV`, `MediaPipe`, `YOLOv8`, `FastAPI`, `PostgreSQL`\n\n"
            "- **Real-Time Driver Monitoring:** Detects drowsiness (**Eye Aspect Ratio** over consecutive frames), yawning (**Mouth Aspect Ratio**), and **head tilt** from MediaPipe facial landmarks, plus **YOLOv8** mobile-phone detection with audio alerts.\n"
            "- **Deployed Fleet Dashboard:** Login-protected dashboard deployed on **Vercel** (`FastAPI` + `PostgreSQL/SQLAlchemy` backend, `bcrypt`-hashed credentials) with vehicle registry, live alert logging, severity filters, and CSV export.\n"
            "- **GitHub:** [rohitkr2005/SafeDriveVision.ai](https://github.com/rohitkr2005/SafeDriveVision.ai)"
        )

    if any(k in q for k in ["road accident", "accident analysis", "307", "uk accident"]):
        return (
            "### 📊 Road Accident Analysis\n\n"
            "**Stack:** `Python`, `Pandas`, `Seaborn`, `Scikit-learn`\n\n"
            "- Cleaned and analyzed **307,973 UK accident records** across **21 variables**.\n"
            "- **Key Findings:** **85.5%** of accidents are 'Slight', commute hours (**08:00** and **15:00–17:00**) peak, and rural roads have a fatal-accident rate of **2.2% vs 0.8%** in urban areas.\n"
            "- **Modeling:** Trained **Decision Tree (81%)** and **Random Forest (84%)** severity classifiers; diagnosed class imbalance using **per-class precision and recall**.\n"
            "- **GitHub:** [rohitkr2005/Road_Accident_Analysis](https://github.com/rohitkr2005/Road_Accident_Analysis)"
        )

    if any(k in q for k in ["smart physio", "physio", "posture"]):
        return (
            "### 🏥 Smart Physio Detection System (1st Place – Tech Fest 2025)\n\n"
            "An AI-driven physiotherapy rehabilitation assistant evaluating patient exercise posture in real time:\n\n"
            "- Uses MediaPipe Pose to calculate joint angles against clinical benchmarks.\n"
            "- Provides visual and audio correctional feedback during exercises.\n"
            "- Rohit led a team of 4 to **1st Place at Tech Fest 2025**."
        )

    if any(k in q for k in ["netflix", "netflix bi"]):
        return (
            "### 🎬 Netflix Global Content Intelligence Dashboard\n\n"
            "A Power BI media analytics dashboard analyzing **5,000+ titles** by content type, genre, country, and release trends with custom DAX measures.\n"
            "- **GitHub:** [rohitkr2005/Netflix-Analysis-PowerBI](https://github.com/rohitkr2005/Netflix-Analysis-PowerBI)"
        )

    if any(k in q for k in ["project", "projects", "what did he build", "portfolio", "flagship", "built"]):
        return (
            "### 🚀 Rohit's Featured Projects\n\n"
            "1. **AutoAnalyst Pro** (`Flask`, `Pandas`, `Scikit-learn`, `PostgreSQL`, `Chart.js`): Automated cleaning (100k messy rows in **14.6 s**, Health Score **86.0% → 99.7%**), ML lab, local plain-English Q&A, star-schema joins, in-memory DAX engine, OAuth/OTP auth, and 7 export formats.\n"
            "2. **Safe Drive Vision AI 🥇 (Tech Fest 2026 Winner)** (`OpenCV`, `MediaPipe`, `YOLOv8`, `FastAPI`, `PostgreSQL`): Real-time drowsiness, yawning, head tilt & phone detection with a Vercel-deployed fleet dashboard.\n"
            "3. **Road Accident Analysis** (`Python`, `Pandas`, `Seaborn`, `Scikit-learn`): Analyzed **307,973 UK records**; Decision Tree (**81%**) & Random Forest (**84%**) classifiers with class-imbalance diagnosis.\n"
            "4. **Smart Physio Detection System 🥇 (Tech Fest 2025 Winner):** Real-time rehabilitation posture assessment.\n\n"
            "*Open Finder on the desktop to explore all projects and GitHub repositories!*"
        )

    # =========================================================================
    # 4. EXPERIENCE / INTERNSHIP
    # =========================================================================

    if any(k in q for k in ["novanectar", "intern", "experience", "job", "work"]):
        return (
            "### 💼 Experience: Data Science Intern at NovaNectar Services\n\n"
            "**NovaNectar Services Pvt. Ltd.** | *Data Science Intern (60-Day Internship)* | **May 2025 – Jul 2025**\n\n"
            "- Performed data cleaning, EDA, feature engineering, and visualization using **Python, Pandas, and NumPy**.\n"
            "- Built and tuned regression and classification models in **Scikit-learn** using **cross-validation**.\n"
            "- Delivered end-to-end ML tasks: **car and house price prediction**, **landslide prediction**, **coupon sales prediction**, and **IMDB sentiment analysis**."
        )

    # =========================================================================
    # 5. EDUCATION, ACHIEVEMENTS, CERTS & CONTACT
    # =========================================================================

    if any(k in q for k in ["education", "college", "degree", "cgpa", "school", "nalanda", "semester"]):
        return (
            "### 🎓 Education\n\n"
            "- **Nalanda University Centre, Neemrana** — *B.Sc. (Hons.) Data Science* (2023 – 2027)\n"
            "  - **CGPA: 9.24/10 (till 7th semester)**\n"
            "- **CBSE Class XII (2023):** **87%**\n"
            "- **CBSE Class X (2021):** **94.5%**"
        )

    if any(k in q for k in ["award", "achievement", "prize", "tech fest", "air 43", "debate"]):
        return (
            "### 🏆 Achievements\n\n"
            "- 🎖️ **All India Rank 43**, Common Internship Test by **Internship Studio** (also completed its **AI Internship, 2024**)\n"
            "- 🥇 **1st Place, Tech Fest 2026 and 2025** (led teams of 4)\n"
            "- 🥇 **1st Place, Open House Debate 2025**"
        )

    if any(k in q for k in ["contact", "email", "phone", "linkedin", "reach", "hire"]):
        return (
            "### 📬 Contact Rohit Kumar Mandal\n\n"
            "- **📧 Email:** [rohitkr02092005@gmail.com](mailto:rohitkr02092005@gmail.com)\n"
            "- **📞 Phone:** [+91 9334208157](tel:+919334208157)\n"
            "- **📍 Location:** Dhanbad, Jharkhand, India\n"
            "- **💼 LinkedIn:** [linkedin.com/in/rohit-kumar-mandal-31223929a](https://www.linkedin.com/in/rohit-kumar-mandal-31223929a/)\n"
            "- **🐙 GitHub:** [github.com/rohitkr2005](https://github.com/rohitkr2005)\n"
            "- **🌐 Portfolio:** [rohit-kumar-mandal-portfolio-macos.vercel.app](https://rohit-kumar-mandal-portfolio-macos.vercel.app)"
        )

    if any(k in q for k in ["certif", "coursera", "forage", "ibm"]):
        return (
            "### 📜 Certifications\n\n"
            "- **Forage Job Simulations:**\n"
            "  - Tata Group – Data Analytics *(Jan 2026)*\n"
            "  - Deloitte Australia – Data Analytics *(Jan 2026)*\n"
            "  - British Airways – Data Science *(Dec 2025)*\n"
            "- **IBM (Coursera):**\n"
            "  - Data Visualization with Python\n"
            "  - Data Analysis with Python\n"
            "  - Databases and SQL for Data Science with Python\n"
            "  - Python Project for Data Science\n"
            "  - Python for Data Science, AI & Development\n"
            "- **Internship Studio:** AI Internship *(2024)*"
        )

    # Default response
    return (
        "**I'm Rohit's AI Assistant.** I can answer questions about Rohit Kumar Mandal's projects, "
        "skills, internship experience, education, or why he'd be a great fit for your team.\n\n"
        "Try asking:\n"
        "- 🤖 **'Tell me about AutoAnalyst Pro'**\n"
        "- 🚗 **'How does Safe Drive Vision AI work?'**\n"
        "- 📊 **'What did Rohit find in Road Accident Analysis?'**\n"
        "- 💼 **'What did he do at NovaNectar Services?'**\n"
        "- 🎓 **'What is his current CGPA and education?'**\n"
        "- 📬 **'How do I contact Rohit?'**"
    )


async def stream_ai_response(
    query: str,
    history: Optional[List[Dict[str, str]]] = None,
    api_key: Optional[str] = None,
    model: Optional[str] = None,
    streaming: bool = True
) -> AsyncGenerator[str, None]:
    """
    Stream response chunks.
    Uses OpenRouter / OpenAI if key is available.
    Otherwise uses the grounded intelligent answer engine.
    """
    effective_key = (api_key or os.getenv("OPENROUTER_API_KEY") or os.getenv("OPENAI_API_KEY") or "").strip()
    effective_model = model or os.getenv("OPENROUTER_MODEL") or DEFAULT_OPENROUTER_MODEL

    if effective_key:
        try:
            is_openai = effective_key.startswith("sk-proj-") or (not effective_key.startswith("sk-or-") and "openai" in effective_model.lower())
            api_endpoint = "https://api.openai.com/v1/chat/completions" if is_openai else OPENROUTER_URL

            messages = [{"role": "system", "content": SYSTEM_PROMPT}]
            if history:
                for h in history[-6:]:
                    role = h.get("role", "user")
                    content = h.get("content", "")
                    if role in ["user", "assistant"] and content:
                        messages.append({"role": role, "content": content})
            messages.append({"role": "user", "content": query})

            headers = {
                "Authorization": f"Bearer {effective_key}",
                "Content-Type": "application/json",
                "HTTP-Referer": "https://rohit-kumar-mandal-portfolio-macos.vercel.app",
                "X-Title": "Rohit Kumar Mandal Portfolio"
            }

            payload = {
                "model": "gpt-4o-mini" if is_openai else effective_model,
                "messages": messages,
                "stream": True,
                "temperature": 0.4
            }

            async with httpx.AsyncClient(timeout=30.0) as client:
                async with client.stream("POST", api_endpoint, headers=headers, json=payload) as response:
                    if response.status_code == 200:
                        async for line in response.aiter_lines():
                            if not line:
                                continue
                            if line.startswith("data: "):
                                data_str = line[6:].strip()
                                if data_str == "[DONE]":
                                    break
                                try:
                                    data_json = json.loads(data_str)
                                    choices = data_json.get("choices", [])
                                    if choices:
                                        delta = choices[0].get("delta", {})
                                        content_chunk = delta.get("content", "")
                                        if content_chunk:
                                            yield f"data: {json.dumps({'token': content_chunk})}\n\n"
                                except Exception:
                                    continue
                        yield f"data: {json.dumps({'done': True})}\n\n"
                        return
        except Exception:
            pass

    full_text = get_grounded_fallback_response(query)

    words = re.findall(r'\S+|\n', full_text)
    buffer = ""
    for idx, token in enumerate(words):
        if token == '\n':
            buffer += '\n'
            yield f"data: {json.dumps({'token': buffer})}\n\n"
            buffer = ""
            await asyncio.sleep(0.012)
        else:
            buffer += token + " "
            if len(buffer) >= 6 or idx == len(words) - 1:
                yield f"data: {json.dumps({'token': buffer})}\n\n"
                buffer = ""
                await asyncio.sleep(0.015)

    if buffer:
        yield f"data: {json.dumps({'token': buffer})}\n\n"
    yield f"data: {json.dumps({'done': True})}\n\n"
