// Rohit Kumar Mandal - Portfolio Data Store (Updated from Current Resume)
const PORTFOLIO_DATA = {
  profile: {
    name: "Rohit Kumar Mandal",
    roles: [
      "Final-Year Data Science Student",
      "Machine Learning & AI Developer",
      "Computer Vision Practitioner",
      "Data & BI Analyst"
    ],
    tagline: "Final-year Data Science student who enjoys turning messy data into working tools. Building end-to-end projects including AutoAnalyst Pro and Safe Drive Vision AI.",
    email: "rohitkr02092005@gmail.com",
    phone: "+91 9334208157",
    location: "Dhanbad, Jharkhand, India",
    github: "https://github.com/rohitkr2005",
    githubUsername: "rohitkr2005",
    linkedin: "https://www.linkedin.com/in/rohit-kumar-mandal-31223929a/",
    portfolio: "https://rohit-kumar-mandal-portfolio-macos.vercel.app",
    stats: {
      repos: 29,
      techFestWins: "2x 1st Place (2025 & 2026)",
      airRank: "AIR 43 (Common Internship Test)",
      cgpa: "9.24 / 10"
    }
  },

  education: [
    {
      degree: "B.Sc. (Hons.) Data Science",
      institution: "Nalanda University Centre, Neemrana",
      period: "2023 – 2027",
      score: "CGPA: 9.24/10 (till 7th semester)",
      badge: "Final Year",
      courses: [
        "Statistics & Exploratory Data Analysis",
        "Machine Learning & Feature Engineering",
        "Computer Vision & Deep Learning",
        "Databases & SQL",
        "Data Visualization & Power BI"
      ]
    },
    {
      degree: "CBSE Class XII",
      institution: "CBSE Board",
      period: "2023",
      score: "87%",
      badge: "Senior Secondary",
      courses: ["Mathematics", "Physics", "Chemistry", "Computer Science"]
    },
    {
      degree: "CBSE Class X",
      institution: "CBSE Board",
      period: "2021",
      score: "94.5%",
      badge: "Secondary",
      courses: ["Science", "Mathematics", "Social Science", "English", "Hindi"]
    }
  ],

  experience: [
    {
      role: "Data Science Intern",
      company: "NovaNectar Services Pvt. Ltd.",
      type: "60-Day Internship",
      period: "May 2025 – Jul 2025",
      location: "Remote / Hybrid",
      highlights: [
        "Performed data cleaning, EDA, feature engineering and visualization using Python, Pandas and NumPy.",
        "Built and tuned regression and classification models in Scikit-learn using cross-validation.",
        "Delivered end-to-end ML tasks: car and house price prediction, landslide prediction, coupon sales prediction and IMDB sentiment analysis."
      ],
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "EDA", "Feature Engineering", "Data Cleaning", "Cross-Validation"]
    }
  ],

  achievements: [
    {
      title: "All India Rank 43 (AIR 43)",
      project: "Common Internship Test by Internship Studio",
      team: "Also completed its AI Internship, 2024",
      description: "Secured All India Rank 43 in the Common Internship Test by Internship Studio (also completed its AI Internship, 2024).",
      badge: "🎖️ AIR 43"
    },
    {
      title: "1st Place – Tech Fest 2026",
      project: "Safe Drive Vision AI",
      team: "Led a team of 4",
      description: "Won 1st Place at Tech Fest 2026 leading a team of 4 to build a real-time driver-monitoring system and deployed fleet dashboard.",
      badge: "🥇 1st Place"
    },
    {
      title: "1st Place – Tech Fest 2025",
      project: "Smart Physio Detection System",
      team: "Led a team of 4",
      description: "Won 1st Place at Tech Fest 2025 leading a team of 4 to develop a real-time physiotherapy posture assessment system.",
      badge: "🥇 1st Place"
    },
    {
      title: "1st Place – Open House Debate 2025",
      team: "Individual Speaker",
      description: "Secured 1st Place at the Open House Debate 2025.",
      badge: "🥇 1st Place"
    }
  ],

  certifications: [
    {
      name: "Data Analytics Job Simulation",
      issuer: "Tata Group (Forage)",
      date: "Jan 2026",
      icon: "🏢",
      skills: "Data Analytics, Business Intelligence, Reporting"
    },
    {
      name: "Data Analytics Job Simulation",
      issuer: "Deloitte Australia (Forage)",
      date: "Jan 2026",
      icon: "🏢",
      skills: "Data Analytics, Visualization, Dashboarding"
    },
    {
      name: "Data Science Job Simulation",
      issuer: "British Airways (Forage)",
      date: "Dec 2025",
      icon: "✈️",
      skills: "Data Science, Predictive Modeling, Sentiment Analysis"
    },
    {
      name: "Data Visualization with Python",
      issuer: "IBM (Coursera)",
      date: "Coursera",
      icon: "📈",
      skills: "Matplotlib, Seaborn, Data Visualization"
    },
    {
      name: "Data Analysis with Python",
      issuer: "IBM (Coursera)",
      date: "Coursera",
      icon: "💻",
      skills: "Pandas, NumPy, Statistical Modeling, Data Wrangling"
    },
    {
      name: "Databases and SQL for Data Science with Python",
      issuer: "IBM (Coursera)",
      date: "Coursera",
      icon: "🗄️",
      skills: "SQL, Relational Databases, Python DB Integration"
    },
    {
      name: "Python Project for Data Science",
      issuer: "IBM (Coursera)",
      date: "Coursera",
      icon: "📊",
      skills: "Data Extraction, Visualization, End-to-End Python Project"
    },
    {
      name: "Python for Data Science, AI & Development",
      issuer: "IBM (Coursera)",
      date: "Coursera",
      icon: "🐍",
      skills: "Python, APIs, Web Scraping, Data Manipulation"
    },
    {
      name: "AI Internship Certificate",
      issuer: "Internship Studio",
      date: "2024",
      icon: "🤖",
      skills: "Foundational AI Concepts, Supervised Learning"
    }
  ],

  skills: {
    programming_databases: [
      { name: "Python", icon: "🐍" },
      { name: "SQL", icon: "🗄️" }
    ],
    analytics_bi: [
      { name: "Pandas & NumPy", icon: "🐼" },
      { name: "Data Cleaning & EDA", icon: "🧹" },
      { name: "Statistics", icon: "📐" },
      { name: "Excel", icon: "📗" },
      { name: "Power BI", icon: "📊" },
      { name: "Data Visualization", icon: "📈" },
      { name: "Matplotlib & Seaborn", icon: "🎨" }
    ],
    ml_ai: [
      { name: "Scikit-learn", icon: "🧠" },
      { name: "Regression, Classification & Clustering", icon: "📉" },
      { name: "Feature Engineering", icon: "⚙️" },
      { name: "NLP", icon: "💬" },
      { name: "OpenCV & MediaPipe", icon: "👁️" },
      { name: "YOLO", icon: "🎯" },
      { name: "TensorFlow, PyTorch & CNN", icon: "🔥" },
      { name: "LLMs, RAG & AI Agents", icon: "🤖" }
    ],
    tools: [
      { name: "Flask", icon: "🌶️" },
      { name: "FastAPI", icon: "⚡" },
      { name: "Streamlit", icon: "🎈" },
      { name: "HTML/CSS/JavaScript", icon: "🌐" },
      { name: "Git/GitHub", icon: "🐙" },
      { name: "Jupyter", icon: "📓" },
      { name: "Google Colab", icon: "☁️" }
    ]
  },

  projects: [
    {
      id: "autoanalyst-pro",
      title: "AutoAnalyst Pro",
      category: "Machine Learning & Web",
      badge: "⭐ Flagship Platform",
      featured: true,
      github: "https://github.com/rohitkr2005/AutoAnalyst_Pro",
      tech: ["Python", "Flask", "Pandas", "Scikit-learn", "PostgreSQL", "Chart.js"],
      summary: "Full-stack web platform automating cleaning, EDA, ML and multi-table modeling of messy CSV, Excel and JSON files. Cleans 100,000 messy rows in 14.6 s (Data Health Score: 86.0% → 99.7%).",
      details: [
        "Built and deployed a full-stack web platform that automates cleaning, EDA, ML and multi-table modeling of messy CSV, Excel and JSON files, with a custom Data Health Score (raised from 86.0% to 99.7% on an e-commerce file).",
        "Designed an 8-step cleaning pipeline (deduplication, hidden-null detection, currency/date parsing, IQR outlier capping, median/mode imputation); cleans 100,000 messy rows in 14.6 s.",
        "Added an ML lab (K-Means + PCA, Isolation Forest anomaly detection, Random Forest driver ranking) and a local plain-English Q&A module with no external LLM calls.",
        "Implemented star-schema joins with auto key detection, an in-memory DAX engine, a read-only PostgreSQL SQL connector, OAuth/OTP authentication, rate limiting and 7 export formats."
      ]
    },
    {
      id: "safe-drive-vision",
      title: "Safe Drive Vision AI",
      category: "Computer Vision & AI",
      badge: "🏆 1st Place – Tech Fest 2026",
      featured: true,
      github: "https://github.com/rohitkr2005/SafeDriveVision.ai",
      tech: ["Python", "OpenCV", "MediaPipe", "YOLOv8", "FastAPI", "PostgreSQL"],
      summary: "Real-time driver-monitoring system (EAR drowsiness, MAR yawning, head tilt & YOLOv8 phone detection) with a login-protected FastAPI + PostgreSQL fleet dashboard deployed on Vercel.",
      details: [
        "Built a real-time driver-monitoring system detecting drowsiness (Eye Aspect Ratio over consecutive frames), yawning (Mouth Aspect Ratio) and head tilt from MediaPipe facial landmarks, plus YOLOv8 mobile-phone detection with audio alerts.",
        "Deployed a login-protected fleet dashboard on Vercel (FastAPI + PostgreSQL/SQLAlchemy backend, bcrypt-hashed credentials) with vehicle registry, live alert logging, severity filters and CSV export."
      ]
    },
    {
      id: "road-accident-analysis",
      title: "Road Accident Analysis",
      category: "Data Analytics & BI",
      badge: "📊 307,973 Records Analyzed",
      featured: true,
      github: "https://github.com/rohitkr2005/Road_Accident_Analysis",
      tech: ["Python", "Pandas", "Seaborn", "Scikit-learn"],
      summary: "Cleaned and analyzed 307,973 UK accident records across 21 variables; trained Decision Tree (81%) and Random Forest (84%) severity classifiers with class-imbalance diagnostics.",
      details: [
        "Cleaned and analyzed 307,973 UK accident records across 21 variables.",
        "Found that 85.5% of accidents are 'Slight', commute hours (08:00 and 15:00–17:00) peak, and rural roads have a fatal-accident rate of 2.2% vs 0.8% in urban areas.",
        "Trained Decision Tree (81%) and Random Forest (84%) severity classifiers; diagnosed class imbalance using per-class precision and recall."
      ]
    },
    {
      id: "smart-physio",
      title: "Smart Physio Detection System",
      category: "Computer Vision & AI",
      badge: "🏆 1st Place – Tech Fest 2025",
      featured: true,
      github: "https://github.com/rohitkr2005",
      tech: ["Python", "OpenCV", "MediaPipe Pose", "Healthcare AI"],
      summary: "AI-driven rehabilitation assistant evaluating patient exercise posture in real time to prevent re-injury.",
      details: [
        "Led a 4-member team in architecting real-time biomechanical angle calculations.",
        "Calculates joint kinematics (elbow, shoulder, knee, hip angles) against clinical benchmarks.",
        "Provides visual and auditory correctional feedback during patient physiotherapy regimens."
      ]
    },
    {
      id: "netflix-bi",
      title: "Netflix Global Content Intelligence Dashboard",
      category: "Data Analytics & BI",
      badge: "🎬 5,000+ Titles Explored",
      featured: true,
      github: "https://github.com/rohitkr2005/Netflix-Analysis-PowerBI",
      tech: ["Power BI", "DAX", "Power Query", "Excel"],
      summary: "Strategic media analytics dashboard analyzing over 5,000 titles by content type, genre, country, and release trends.",
      details: [
        "Transformed unnested genre and country data using M/Power Query ETL pipelines.",
        "Created DAX measures for Year-over-Year (YoY) content addition and country saturation.",
        "Designed executive-ready dark-themed Power BI report with interactive slicers."
      ]
    },
    {
      id: "superstore-profit",
      title: "Sample Superstore Profit & Sales Report",
      category: "Data Analytics & BI",
      badge: "📈 Executive BI Dashboard",
      featured: true,
      github: "https://github.com/rohitkr2005/Superstore-Profit-Report-Dashboard",
      tech: ["Power BI", "DAX", "Data Modeling", "Business Intelligence"],
      summary: "Comprehensive financial and retail analytics dashboard diagnosing profit leakages across regions and categories.",
      details: [
        "Built dimensional star-schema data model connecting sales, customers, products, and geographies.",
        "Calculated custom DAX metrics: Profit Margin %, Discount Impact, and Returns Rate.",
        "Identified loss-making sub-categories to drive margin recovery."
      ]
    },
    {
      id: "free-apps-costs",
      title: "Free Apps' Hidden Costs Dashboard",
      category: "Data Analytics & BI",
      badge: "🛡️ Privacy & Risk Analytics",
      featured: false,
      github: "https://github.com/rohitkr2005/Hidden_Cost_Of_Free_Apps_Dashboard",
      tech: ["Power BI", "DAX", "Python", "Data Cleaning"],
      summary: "Empirical study on the correlation between 'free' app monetization, intrusive permissions, and user privacy risks.",
      details: [
        "Scraped and aggregated metadata across Google Play store apps.",
        "Formulated risk metrics quantifying permission greed vs app utility.",
        "Visualized ad-tracker proliferation in gaming and utility apps."
      ]
    },
    {
      id: "resume-scanner-ai",
      title: "Resume Scanner AI",
      category: "Machine Learning & Web",
      badge: "🤖 NLP & Streamlit",
      featured: false,
      github: "https://github.com/rohitkr2005/resume-scanner-ai",
      tech: ["Python", "Streamlit", "NLP", "Scikit-learn"],
      summary: "AI-powered Applicant Tracking System (ATS) resume scanner matching candidate profiles to job descriptions.",
      details: [
        "Calculates cosine similarity and semantic overlap between candidate CVs and target role specifications.",
        "Flags missing industry keywords and suggests actionable formatting improvements."
      ]
    },
    {
      id: "gender-age-detection",
      title: "Gender & Age Detection",
      category: "Computer Vision & AI",
      badge: "👁️ Deep Learning CNN",
      featured: false,
      github: "https://github.com/rohitkr2005/gender-and-age-detection",
      tech: ["Python", "OpenCV", "Caffe/CNN", "Deep Learning"],
      summary: "Real-time webcam demographic attribute estimation using pre-trained convolutional neural networks.",
      details: [
        "Utilizes deep CNN models to classify gender and predict binned age brackets.",
        "Renders real-time bounding boxes with statistical confidence scores."
      ]
    },
    {
      id: "blockchain-voting",
      title: "Blockchain-Based Voting System",
      category: "Web & Security",
      badge: "🔐 Cryptographic Security",
      featured: false,
      github: "https://github.com/rohitkr2005/Blockchain-Based-Voting-System",
      tech: ["Python", "Jupyter Notebook", "Cryptography", "SHA-256"],
      summary: "Decentralized, tamper-resistant digital voting architecture ensuring election integrity and cryptographic immutability.",
      details: [
        "Implements cryptographic hash chaining and proof-of-work validation.",
        "Prevents double voting through digital wallet signatures and auditable ledgers."
      ]
    },
    {
      id: "car-price-prediction",
      title: "Car Price Prediction",
      category: "Machine Learning & Predictive Models",
      badge: "🚗 NovaNectar Internship",
      featured: false,
      github: "https://github.com/rohitkr2005/Elementary-task-Car-Price-Prediction-",
      tech: ["Python", "Pandas", "Scikit-learn", "Regression"],
      summary: "Vehicle resale price forecasting pipeline developed during NovaNectar Services internship.",
      details: [
        "Conducted outlier detection, mileage depreciation curves, and categorical encoding.",
        "Tuned regression models in Scikit-learn using cross-validation."
      ]
    },
    {
      id: "landslide-prediction",
      title: "Landslide Risk Prediction & Analysis",
      category: "Machine Learning & Predictive Models",
      badge: "⛰️ Geospatial ML",
      featured: false,
      github: "https://github.com/rohitkr2005/LandslidePredictionAnalysis",
      tech: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
      summary: "Geological risk forecasting model identifying high-probability landslide hazard zones.",
      details: [
        "Aggregated terrain slope, rainfall volume, soil composition, and seismic indices.",
        "Trained classification models to output early-warning hazard indicators."
      ]
    },
    {
      id: "house-price-prediction",
      title: "House Price Prediction",
      category: "Machine Learning & Predictive Models",
      badge: "🏠 Regression Pipeline",
      featured: false,
      github: "https://github.com/rohitkr2005/HousePricePrediction",
      tech: ["Python", "Scikit-learn", "Pandas"],
      summary: "Real-estate valuation modeling developed as part of the NovaNectar internship.",
      details: [
        "Performed EDA, feature engineering, and regression modeling in Scikit-learn.",
        "Evaluated model performance with cross-validation."
      ]
    },
    {
      id: "stock-data-viz",
      title: "Extracting & Visualizing Stock Data",
      category: "Data Analytics & BI",
      badge: "📈 Financial Analytics",
      featured: false,
      github: "https://github.com/rohitkr2005/Extracting-and-Visualizing-Stock-Data",
      tech: ["Python", "yfinance", "Plotly", "Pandas"],
      summary: "Historical financial data extraction, automated transformation, and interactive candlestick charting.",
      details: [
        "Extracted historical stock and revenue data via financial APIs.",
        "Generated multi-asset comparative trend charts with rolling volatility averages."
      ]
    }
  ]
};
