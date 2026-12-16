export const projectTechFilters = [
  "All Projects",
  "AI & Machine Learning",
  "Healthcare & AI",
  "Cybersecurity & AI",
  "Mobile & Flutter",
  "VR & EdTech",
  "Web & SaaS"
];

export const projectsData = [
  {
    id: 1,
    title: "JUW Intellibot",
    supervisor: "Ms. Surayya Obaid",
    category: "AI & Machine Learning",
    description:
      "A secure, role-based AI assistant for Jinnah University for Women on web and mobile using RAG to deliver instant, 24/7 answers in English and Roman Urdu from official university data.",
    features: [
      "RAG-based answers from official JUW data",
      "English and Roman Urdu support",
      "Role-based access control & intent guardrails",
      "Live JUW notices feed & context-aware follow-ups"
    ],
    groupMembers: [
      "Wasifa Afroz",
      "Maryam Rida",
      "Nimrah Sadaqat",
      "Fareeha Shazad"
    ],
    techStack: [
      "React.js",
      "React Native (Expo)",
      "Node.js",
      "Express.js",
      "Firebase Firestore",
      "LangChain",
      "OpenAI GPT-4o-mini",
      "RAG"
    ],
    websiteUrl: "https://juw-intellibot-phase2-1.onrender.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.juw.intellibot",
    logo: "/PROJECT%20LOGOS/JUW%20INTELLIBOT.png"
  },
  {
    id: 2,
    title: "Presenova",
    supervisor: "Ms. Mehak Abbas",
    category: "AI & Machine Learning",
    description:
      "An AI-powered presentation analysis and coaching platform evaluating documents with the 7Cs of communication, speech clarity, and delivery posture to help users prepare for defenses and talks.",
    features: [
      "Document Analyzer using 7Cs of communication",
      "Speech Analyzer for pace, clarity & filler words",
      "Computer-vision eye contact & posture feedback",
      "AI slide generator & PowerPoint rewriter"
    ],
    groupMembers: [
      "Fatima Ahmed",
      "Hafiza Faiza Hina",
      "Lubaina Zafar",
      "Tuba Naeem"
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Vite",
      "Python",
      "Flask",
      "Google Gemini API",
      "MediaPipe",
      "OpenCV",
      "Firebase"
    ],
    websiteUrl: "https://fyp-presenova.onrender.com",
    playStoreUrl: ""
  },
  {
    id: 3,
    title: "Resident Connect",
    supervisor: "Ms. Tehreem Qamar",
    category: "Mobile & Flutter",
    description:
      "An integrated digital community management platform connecting residents, local businesses, service providers, and society administration through a centralized marketplace, listings, and complaint portal.",
    features: [
      "Digital marketplace for local shops & services",
      "Residential property buy/rent listings",
      "Transparent complaint submission & tracking",
      "Community announcements & AI SOP chatbot"
    ],
    groupMembers: [
      "Aiman Irfan",
      "Fariha Iqbal",
      "Mehwish Afsar",
      "Shafaq Abdul Moiz"
    ],
    techStack: [
      "React.js",
      "Flutter",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    websiteUrl: "https://resident-connect.onrender.com/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.residentconnect",
    logo: "/PROJECT%20LOGOS/RESIDENT%20CONNECT.webp"
  },
  {
    id: 4,
    title: "AttackShield",
    supervisor: "Ms. Soomaiya Hamid",
    category: "Cybersecurity & AI",
    description:
      "An AI-based firewall system protecting networks from evolving cyber threats with real-time traffic monitoring, IDS/IPS, anomaly detection, web filtering, and automated firewall rules.",
    features: [
      "AI-based threat & anomaly detection",
      "Intrusion Detection & Prevention (IDS/IPS)",
      "Automated firewall rule generation",
      "Web security filter & integrated pentesting"
    ],
    groupMembers: [
      "Neha Maqbool",
      "Abiha Afsar",
      "Rooman Noori",
      "Humna Amjad"
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python (Flask)",
      "Ubuntu Linux",
      "IPTables",
      "Isolation Forest",
      "Firebase"
    ],
    websiteUrl: "https://4neha789.github.io/AttackShield/",
    playStoreUrl: ""
  },
  {
    id: 5,
    title: "Career Nest",
    supervisor: "Ms. Ushna Tasleem",
    category: "Mobile & Flutter",
    description:
      "A centralized career development platform for Pakistani students and fresh graduates offering job and internship discovery, resume templates, AI skill-gap analysis, and application tracking.",
    features: [
      "Pakistan-focused job & internship board",
      "Resume builder & AI skill-gap analyzer",
      "Application status tracking & notifications",
      "Web portal and Flutter mobile application"
    ],
    groupMembers: [
      "Aleena Rafi"
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Flutter",
      "Dart",
      "Firebase Firestore"
    ],
    websiteUrl: "https://careernestwebsite.netlify.app/index.html",
    playStoreUrl: "",
    logo: "/PROJECT%20LOGOS/CAREERNEST.jpeg"
  },
  {
    id: 6,
    title: "VR LabeXplorer",
    supervisor: "Ms. Hafiza Anisa Ahmed",
    category: "VR & EdTech",
    description:
      "An immersive 3D virtual laboratory web and mobile platform enabling students to perform Physics, Chemistry, and Biology practicals safely with an AI Lab Assistant and Urdu/English support.",
    features: [
      "Immersive 3D Physics, Chemistry & Biology labs",
      "English and Urdu language support",
      "AI Lab Assistant for instant experiment guidance",
      "Automated quiz scoring & performance analytics"
    ],
    groupMembers: [
      "Eiman Yousuf",
      "Lamia Memon",
      "Muqeeba Waqar",
      "Waniya Butt"
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Flutter",
      "Unity 3D",
      "C#",
      "WebGL",
      "Firebase",
      "Google Gemini API"
    ],
    websiteUrl: "https://vr-labexplorer-e6f8d.web.app/",
    playStoreUrl: ""
  },
  {
    id: 7,
    title: "Women on Wheels (WoW)",
    supervisor: "Ms. Hira Sultan",
    category: "Mobile & Flutter",
    description:
      "A women-focused smart transportation platform in Karachi connecting female passengers with verified female drivers, featuring live ride tracking, AI fare prediction, ride-sharing, and SOS alerts.",
    features: [
      "Admin-verified female driver onboarding",
      "Ride-hailing, carpooling & scheduled rides",
      "AI-based smart fare prediction & live tracking",
      "Emergency SOS & privacy-safe in-app calls"
    ],
    groupMembers: [
      "Malaika Jawed",
      "Mehak Merchant",
      "Haniya Ali",
      "Shameen Fatima"
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Firebase",
      "PHP",
      "Mapbox API",
      "WebRTC"
    ],
    websiteUrl: "https://womenonwheels.infinityfreeapp.com/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.women_on_wheels_app",
    logo: "/PROJECT%20LOGOS/WOMENONWHEEL.png"
  },
  {
    id: 8,
    title: "Creovator",
    supervisor: "Ms. Soomaiya Hamid",
    category: "Web & SaaS",
    description:
      "An all-in-one event management platform with a built-in design studio automating multi-day scheduling, Excel bulk registration, QR-based attendance, ID cards, certificates, and analytics.",
    features: [
      "Built-in design studio for posters & badges",
      "Participant registration & Excel bulk import",
      "Automated QR attendance & verification",
      "Auto-generated ID cards, certificates & emails"
    ],
    groupMembers: [
      "Laiba Danish",
      "Imsha Anmol",
      "Maya Khurshid Anwar",
      "Alishba Iftikhar"
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Google Gemini API",
      "Fabric.js"
    ],
    websiteUrl: "https://www.creovator.vercel.app",
    playStoreUrl: ""
  },
  {
    id: 9,
    title: "MedScribeAI",
    supervisor: "Ms. Hira Tariq",
    category: "Healthcare & AI",
    description:
      "An AI-powered outpatient department (OPD) automation system featuring a conversational AI receptionist, Urdu/English consultation transcription, and automated structured SOAP notes and EMRs.",
    features: [
      "AI virtual receptionist for OPD registration",
      "Urdu & English speech-to-text transcription",
      "Automated structured SOAP note generation",
      "Centralized Electronic Medical Records (EMR)"
    ],
    groupMembers: [
      "Sumayya Shahid",
      "Muskan Kamran",
      "Habiba Idrees",
      "Myera Syed"
    ],
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "OpenAI Whisper",
      "ElevenLabs"
    ],
    websiteUrl: "https://medscribe-ai-gamma.vercel.app/",
    playStoreUrl: "",
    logo: "/PROJECT%20LOGOS/MEDSCRIBE%20AI.png"
  },
  {
    id: 10,
    title: "Aevion.AI",
    supervisor: "Ms. Tehreem Qamar",
    category: "AI & Machine Learning",
    description:
      "An AI-powered teaching assistant and productivity suite on web and mobile uniting quiz generation, lesson slide creation, PDF-to-slide conversion, academic email drafting, and smart reminders.",
    features: [
      "AI Quiz Studio from slides, PDFs, or topics",
      "Lesson Slide Studio & PDF-to-Slide converter",
      "Academic Email Writer & LinkedIn Post Studio",
      "Real-time assessments & teaching reminders"
    ],
    groupMembers: [
      "Dua Mansoor",
      "Tasbiha Anwar Adil",
      "Tooba Qamar",
      "Amna Noman"
    ],
    techStack: [
      "MERN Stack",
      "Groq API",
      "LangChain"
    ],
    websiteUrl: "https://aevion-ai.vercel.app/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.aevion.mobile&pcampaignid=web_share",
    logo: "/PROJECT%20LOGOS/AEVION%20AI.svg"
  }
];
