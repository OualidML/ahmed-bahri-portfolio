export interface Profile {
  name: string;
  headline: string;
  titles: string[];
  bio: string;
  executiveSummary: string;
  avatarUrl: string;
  cvUrl: string;
  location: string;
  availability: string;
  cirtecRole: {
    title: string;
    club: string;
    institution: string;
    description: string;
    metrics: string;
  };
  contacts: {
    email: string;
    github: string;
    linkedin: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Leadership & Coaching" | "Engineering" | "Research";
  summary: string;
  metrics: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  description: string;
  coursework: string[];
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: string[];
}

export interface Tier1Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  images: string[];
  previewImage?: string;
  thumbnail?: string;
  screenshots?: string[];
  liveUrl?: string;
  repoUrl?: string;
  hasVideo: boolean;
  highlights: {
    label: string;
    value: string;
  }[];
  challenge: string;
  solution: string;
  result: string;
  technicalArchitecture: string[];
  keyFeatures: string[];
}

export interface Tier2Project {
  id: string;
  title: string;
  description: string;
  category: "AI/ML" | "Full-Stack" | "Data Science";
  tags: string[];
  image: string;
  repoUrl: string;
  liveUrl?: string;
  stats?: string;
}

export interface EducationCertification {
  id: string;
  title: string;
  institution: string;
  category: "Education" | "Certification" | "Language";
  period: string;
  description: string;
  badge?: string;
  image: string;
  credentialUrl?: string;
}

export const PROFILE_DATA: Profile = {
  name: "Ahmed Oualid Bahri",
  headline: "AI Engineer & Full-Stack Developer",
  titles: [
    "AI Engineer",
    "Data Scientist",
    "Full-Stack Developer",
    "Python Coach",
  ],
  bio: "Engineering student at the National Polytechnic School of Constantine specializing in calibrated machine learning architectures, multimodal medical computer vision, and resilient offline-first distributed web systems.",
  executiveSummary:
    "Ahmed Oualid Bahri is an engineering student at the National Polytechnic School of Constantine (ENPC). He combines theoretical rigor with production engineering, delivering calibrated deep neural networks (10,015-image HAM10000 dermatology pipeline with T=1.5909 temperature scaling) and high-throughput offline software (ORDO-DZ 16,700+ medication and 5,300+ pharmacy index, and SuperManager Pro offline POS). As Python Coach at Cirtec Engineering Club, he mentors 60+ engineering students in algorithmic problem-solving and production software design.",
  avatarUrl: "/images/profile.png",
  cvUrl: "/cv/Ahmed_Oualid_Bahri_CV.pdf",
  location: "Constantine, Algeria",
  availability: "Available for AI Engineering & Full-Stack Roles",
  cirtecRole: {
    title: "Python Coach & AI Mentor",
    club: "Cirtec Engineering Club",
    institution: "National Polytechnic School of Constantine (ENPC)",
    description:
      "Directing algorithmic problem-solving workshops and machine learning bootcamps for 60+ engineering students, teaching clean Python design patterns, data structures, and PyTorch production pipelines.",
    metrics: "60+ Engineering Students Trained",
  },
  contacts: {
    email: "bahriahmedwalid@gmail.com",
    github: "https://github.com/OualidML",
    linkedin: "https://www.linkedin.com/in/ahmed-oualid-bahri-15701a3b7",
  },
};

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "cirtec-python-coach",
    role: "Python Coach & Technical Mentor",
    organization: "Cirtec Engineering Club (ENP Constantine)",
    location: "Constantine, Algeria",
    period: "2023 – Present",
    type: "Leadership & Coaching",
    summary:
      "Lead technical instructor organizing intensive algorithms, software architecture, and machine learning bootcamps for polytechnic engineering cohorts.",
    metrics: "60+ Students Coached",
    highlights: [
      "Authored and delivered a structured curriculum on algorithmic problem solving, time complexity analysis, and modular Python design.",
      "Conducted practical deep learning workshops covering CNN feature extraction, transfer learning, and PyTorch model evaluation.",
      "Mentored student engineering teams on version control, automated testing, and software design principles.",
    ],
    technologies: ["Python", "PyTorch", "Algorithms", "Data Structures", "Git"],
  },
  {
    id: "medical-ai-research",
    role: "Lead Machine Learning Developer",
    organization: "Academic Research Capstone",
    location: "Constantine, Algeria",
    period: "2023 – 2024",
    type: "Research",
    summary:
      "Designed and deployed an end-to-end multimodal diagnostic pipeline on the 10,015-image HAM10000 dermoscopy benchmark combining computer vision and patient tabular priors.",
    metrics: "10,015 Benchmark Images Evaluated (HAM10000)",
    highlights: [
      "Engineered late-fusion multimodal gating architecture uniting deep dermoscopic embeddings with patient demographic covariates.",
      "Implemented post-hoc temperature scaling (T = 1.5909) on hold-out validation splits to eliminate neural overconfidence.",
      "Enforced a strict 15% safety triage rule that flags borderline malignant cases for mandatory clinical dermatologist review.",
    ],
    technologies: ["PyTorch", "Computer Vision", "Multimodal Fusion", "Temperature Scaling", "Streamlit"],
  },
  {
    id: "offline-systems-engineer",
    role: "Full-Stack & Systems Developer",
    organization: "Independent Software Engineering",
    location: "Constantine, Algeria",
    period: "2023 – Present",
    type: "Engineering",
    summary:
      "Architected zero-downtime offline-first web and desktop applications engineered for high reliability under constrained network environments.",
    metrics: "16,700+ Medications & 5,300+ Pharmacies / < 15ms Latency",
    highlights: [
      "Engineered ORDO-DZ, an offline-first Progressive Web App indexing 16,700+ medications and 5,300+ pharmacies nationwide with sub-15ms local search.",
      "Constructed SuperManager Pro, a standalone desktop Point-of-Sale with hardware barcode scanner synchronization and embedded ACID storage.",
      "Implemented client-side caching strategies via Dexie.js and IndexedDB to guarantee complete functionality in zero-connectivity areas.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "IndexedDB", "Dexie.js", "SQLite", "Tailwind CSS"],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "enp-constantine",
    degree: "State Engineering Degree in Computer Systems & Intelligence",
    institution: "National Polytechnic School of Constantine (ENPC)",
    location: "Constantine, Algeria",
    period: "2021 – Present",
    status: "Ongoing",
    description:
      "Rigorous national polytechnic curriculum focused on advanced applied mathematics, signal and image processing, computational intelligence, and distributed computing architectures.",
    coursework: [
      "Advanced Linear Algebra & Numerical Analysis",
      "Probability Theory & Mathematical Statistics",
      "Algorithms, Data Structures & Computational Complexity",
      "Machine Learning & Artificial Intelligence",
      "Operating Systems & Distributed Computing",
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    name: "Artificial Intelligence & ML",
    description: "Deep neural networks, multimodal calibration, gradient boosting, and explainable AI.",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Computer Vision",
      "Multimodal Fusion",
      "Temperature Scaling",
      "LightGBM",
      "Scikit-Learn",
      "SHAP (XAI)",
    ],
  },
  {
    name: "Full-Stack & Web Systems",
    description: "Modern component architectures, typed interfaces, and reactive design systems.",
    skills: [
      "TypeScript",
      "Python",
      "Next.js (App Router)",
      "React",
      "Node.js",
      "Tailwind CSS",
      "RESTful APIs",
      "Framer Motion",
    ],
  },
  {
    name: "Offline-First & Databases",
    description: "Zero-latency client-side caching, embedded transactions, and resilient storage.",
    skills: [
      "IndexedDB",
      "Dexie.js",
      "SQLite",
      "Progressive Web Apps",
      "Service Workers",
      "Relational Modeling",
    ],
  },
  {
    name: "Engineering & Operations",
    description: "Production versioning, deployment automation, containerization, and clinical interfaces.",
    skills: [
      "Git & GitHub",
      "Linux / Bash",
      "Docker",
      "Streamlit",
      "Vercel Edge",
      "CI/CD Workflows",
    ],
  },
];

export const TIER1_PROJECTS: Tier1Project[] = [
  {
    id: "skin-lesion-classification",
    title: "Skin Lesion Multimodal Classification Pipeline",
    tagline:
      "Dermatological diagnostic pipeline with multimodal feature fusion and post-hoc temperature scaling calibration on the 10,015-image HAM10000 benchmark.",
    category: "Medical AI & Computer Vision",
    tags: [
      "PyTorch",
      "Multimodal Fusion",
      "Temperature Scaling",
      "Streamlit",
      "Medical AI",
      "HAM10000 Benchmark",
    ],
    images: [
      "/images/skin-lesion-preview.png",
      "/images/skin-lesion-calibration.png",
      "/images/skin-lesion-confusion.png",
    ],
    previewImage: "/images/skin-lesion-preview.png",
    thumbnail: "/images/skin-lesion-preview.png",
    screenshots: [
      "/images/skin-lesion-preview.png",
      "/images/skin-lesion-calibration.png",
      "/images/skin-lesion-confusion.png",
    ],
    liveUrl: "https://skin-disease-classification-pipeline.streamlit.app/",
    repoUrl: "https://github.com/OualidML",
    hasVideo: false,
    highlights: [
      { label: "Optimal Temperature", value: "T = 1.5909" },
      { label: "Safety Triage Threshold", value: "15% High-Risk Cutoff" },
      { label: "Dataset Scale", value: "10,015 Images (HAM10000)" },
      { label: "Clinical Target", value: "Zero False-Negative Target" },
    ],
    challenge:
      "Deep convolutional and transformer vision models produce uncalibrated, overconfident softmax distributions on medical benchmarks. In clinical dermatology, overconfidence on ambiguous malignant lesions presents unacceptable false-negative risks.",
    solution:
      "Built a multimodal fusion pipeline uniting 10,015 high-resolution dermoscopic image embeddings (HAM10000 benchmark) with tabular demographic patient covariates (age, sex, anatomical location). Optimized logits post-hoc using temperature scaling (T = 1.5909) on hold-out validation splits, aligning predicted probabilities directly with true empirical risk.",
    result:
      "Enforced a strict 15% safety triage rule that flags borderline cases for mandatory physician review, eliminating dangerous false negatives while achieving reliable diagnostic confidence scores. Deployed live on Streamlit Cloud for interactive clinical trials.",
    technicalArchitecture: [
      "Feature extractor patch layer for 10,015 high-resolution dermoscopic images (HAM10000)",
      "Tabular embedding MLP for patient age, sex, and anatomical location priors",
      "Late fusion gating layer joining vision embeddings and clinical priors",
      "Post-hoc temperature scaling calibration layer (T = 1.5909) on hold-out validation splits",
      "Interactive Streamlit web application providing real-time inference and risk triage indicator",
    ],
    keyFeatures: [
      "Multimodal neural network fusing 10,015 visual dermoscopy images and tabular patient metadata",
      "Calibrated probability outputs preventing clinical overconfidence",
      "15% Safety Triage boundary prioritizing recall on malignant melanoma cases",
      "Real-time interactive deployment on Streamlit Cloud",
    ],
  },
  {
    id: "ordo-dz",
    title: "ORDO-DZ",
    tagline:
      "Offline-first Progressive Web App pharmaceutical catalog indexing 16,700+ medications and 5,300+ pharmacies.",
    category: "PWA & Offline Systems",
    tags: [
      "PWA",
      "IndexedDB",
      "Dexie.js",
      "Next.js",
      "Tailwind CSS",
      "Offline First",
    ],
    images: [
      "/images/ordo-dz-preview.png",
      "/images/ordo-dz-2.png",
      "/images/ordo-dz-3.png",
    ],
    previewImage: "/images/ordo-dz-preview.png",
    thumbnail: "/images/ordo-dz-preview.png",
    screenshots: [
      "/images/ordo-dz-preview.png",
      "/images/ordo-dz-2.png",
      "/images/ordo-dz-3.png",
    ],
    liveUrl: "https://ordodz.vercel.app",
    repoUrl: "https://github.com/OualidML",
    hasVideo: false,
    highlights: [
      { label: "Medications Indexed", value: "16,700+ Records" },
      { label: "Pharmacies Indexed", value: "5,300+ Locations" },
      { label: "Network State", value: "100% Offline Usable" },
      { label: "Search Latency", value: "< 15ms Local Index" },
    ],
    challenge:
      "Medical staff, emergency responders, and patients across Algeria frequently experience cellular dead zones and severe bandwidth throttling when searching for essential medications and night-duty pharmacies.",
    solution:
      "Engineered an offline-first client architecture using Dexie.js over IndexedDB. The application replicates the entire 16,700+ medication database and 5,300+ pharmacy directory into client storage upon first connection and runs background sync workers to maintain consistency.",
    result:
      "Achieved sub-15ms multi-criteria search and geographic filtering across 16,700+ medications and 5,300+ pharmacies in all 58 wilayas with 100% offline uptime, zero network dependency, and native PWA installability across mobile and desktop.",
    technicalArchitecture: [
      "Service Worker caching strategy for instant asset loading and background dataset sync",
      "IndexedDB database schema managed via Dexie.js for sub-15ms client-side querying",
      "Compressed client-side search index covering 16,700+ medications and 5,300+ verified pharmacy records",
      "Responsive Progressive Web App installable across Android, iOS, and desktop browsers",
    ],
    keyFeatures: [
      "Instant offline search across 16,700+ medications and 5,300+ pharmacies nationwide",
      "Complete functional reliability in zero-connectivity environments",
      "Low storage footprint with native-like installable PWA experience",
      "Night-duty pharmacy roster with direct rapid contact integration",
    ],
  },
  {
    id: "supermanager-pro",
    title: "SuperManager Pro",
    tagline:
      "High-throughput offline Point-of-Sale (POS) and inventory workstation.",
    category: "Desktop & Retail Systems",
    tags: [
      "Desktop App",
      "Offline First",
      "Barcode Scanning",
      "Inventory Management",
      "SQLite",
      "POS",
    ],
    images: [
      "/images/supermanager-1.png",
      "/images/supermanager-2.png",
      "/images/supermanager-3.png",
    ],
    previewImage: "/images/supermanager-1.png",
    thumbnail: "/images/supermanager-1.png",
    screenshots: [
      "/images/supermanager-1.png",
      "/images/supermanager-2.png",
      "/images/supermanager-3.png",
    ],
    repoUrl: "https://github.com/OualidML/Supermanager-pro-100-offline-",
    hasVideo: false,
    highlights: [
      { label: "Architecture", value: "100% Offline" },
      { label: "Hardware Support", value: "Laser & Optical Scanner" },
      { label: "Database", value: "Embedded ACID Storage" },
      { label: "Processing Time", value: "< 10ms Scan to Cart" },
    ],
    challenge:
      "Cloud-based POS terminals freeze during connectivity drops, creating register bottlenecks, inventory desynchronization, and commercial downtime in high-throughput retail stores.",
    solution:
      "Architected a standalone offline POS workstation running an embedded relational database, high-frequency USB/optical barcode scanner listeners, and deterministic inventory reconciliation.",
    result:
      "Sub-10ms barcode-to-cart latency, zero cloud downtime vulnerability, automated thermal receipt generation, and automated end-of-day audit exports in CSV and PDF formats.",
    technicalArchitecture: [
      "Embedded relational database engine with automated transaction rollbacks and data integrity constraints",
      "Hardware-level USB barcode scanner listener and camera decoder integration",
      "Real-time stock deduction, reorder threshold triggers, and automated ledger balancing",
      "Local export pipelines generating accounting-ready CSV and PDF daily reconciliation reports",
    ],
    keyFeatures: [
      "Zero internet connection requirement: total operational resilience and data sovereignty",
      "Hardware laser and optical barcode scanner compatibility",
      "Real-time register tally, inventory reorder triggers, and receipt formatting",
      "High-contrast workstation UI optimized for rapid cashier operation and operator ergonomics",
    ],
  },
];

export const TIER2_PROJECTS: Tier2Project[] = [
  {
    id: "parfumworld",
    title: "ParfumWorld",
    description:
      "Responsive e-commerce showcase for luxury fragrances featuring categorized product filtering, search, and performant asset loading.",
    category: "Full-Stack",
    tags: ["React", "Tailwind CSS", "TypeScript", "E-Commerce"],
    image: "/images/project-parfumworld.png",
    repoUrl: "https://github.com/OualidML/parfumworld",
  },
  {
    id: "vibecoder-guide",
    title: "VibeCoder Guide Platform",
    description:
      "Performant landing platform and digital product portal designed for high conversion, structured curriculum delivery, and responsive layouts.",
    category: "Full-Stack",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "Digital Product"],
    image: "/images/project-vibecoder.png",
    repoUrl: "https://github.com/OualidML/vibecoder-landing-page",
    liveUrl: "https://vibecoder-dz.netlify.app/",
  },
  {
    id: "used-car-price-prediction",
    title: "Used Car Price Prediction Engine",
    description:
      "LightGBM regression engine trained on 1M+ automotive transaction records across 25 engineered features with SHAP feature attribution.",
    category: "AI/ML",
    tags: ["LightGBM", "1M+ Dataset", "SHAP", "Feature Engineering", "Python"],
    image: "/images/project-usedcar.png",
    repoUrl: "https://github.com/OualidML/Vehicle-Price-prediction",
    stats: "1M+ Records | 25 Features",
  },
  {
    id: "adult-income-predictor",
    title: "Adult Income Predictor Capstone",
    description:
      "Machine learning capstone implementing unsupervised clustering, Principal Component Analysis (PCA), and classification benchmarks on the UCI Adult dataset.",
    category: "Data Science",
    tags: ["PCA", "Clustering", "UCI Benchmark", "Scikit-Learn", "Data Analytics"],
    image: "/images/project-adultincome.png",
    repoUrl: "https://github.com/OualidML/UCI-Adult-Income-ML-Capstone",
    stats: "Clustering & PCA Analysis",
  },
];

export const EDUCATION_CERTIFICATIONS: EducationCertification[] = [
  {
    id: "python-coach-enpc",
    title: "Python Coach — National Polytechnic School of Constantine",
    institution: "Cirtec Engineering Club & ENP Constantine",
    category: "Certification",
    period: "2023 – Present",
    description:
      "Led intensive bootcamps and hands-on workshops for 60+ polytechnic engineering students, mentoring them in algorithmic problem-solving, advanced Python data structures, software architecture, and production-grade machine learning pipelines.",
    badge: "Python Coach",
    image: "/images/cert-python-coach.png",
  },
  {
    id: "brainerx-ai",
    title: "AI Masterclass Certification",
    institution: "BrainerX",
    category: "Certification",
    period: "Completed",
    description:
      "Specialized professional training in deep neural network architectures, computer vision workflows, feature engineering, and production machine learning deployment.",
    badge: "AI Specialist",
    image: "/images/cert-brainerx.jpg",
  },
  {
    id: "tcf-dap",
    title: "TCF DAP B2 Level Certification",
    institution: "France Éducation International",
    category: "Language",
    period: "Certified",
    description:
      "Official French language proficiency certification for professional engineering communication, technical reporting, and international collaboration.",
    badge: "Language B2",
    image: "/images/cert-tcf.jpg",
  },
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export interface BentoCardsData {
  header: {
    tag: string;
    title: string;
    subtitle: string;
  };
  card1: {
    category: string;
    badge: string;
    title: string;
    description: string;
    metrics: {
      label: string;
      value: string;
      subtext: string;
    }[];
    tags: string[];
  };
  card2: {
    category: string;
    badge: string;
    title: string;
    description: string;
    metrics: {
      label: string;
      value: string;
      subtext: string;
    }[];
    footerText: string;
  };
  card3: {
    category: string;
    badge: string;
    title: string;
    organization: string;
    institution: string;
    description: string;
    highlights: string[];
    period: string;
    subfooter: string;
  };
  card4: {
    category: string;
    badge: string;
    title: string;
    subfooterLabel: string;
    subfooterStatus: string;
  };
}

export const BENTO_CARDS_DATA: BentoCardsData = {
  header: {
    tag: "CORE_SPECIALIZATIONS",
    title: "Technical Architecture & Experience",
    subtitle:
      "A high-precision balance of statistical machine learning, resilient offline architectures, and engineering leadership.",
  },
  card1: {
    category: "Applied Machine Learning",
    badge: "Clinical AI • Vision",
    title: "Calibrated Neural Models & Multimodal Diagnostics",
    description:
      "Most machine learning models suffer from severe probability distortion when tested on high-stakes clinical tasks. My engineering approach centers on verifiable probability calibration, multimodal feature fusion, and deterministic triage rules.",
    metrics: [
      {
        label: "Benchmark Evaluated",
        value: "10,015 Images",
        subtext: "HAM10000 Benchmark + Clinical Priors",
      },
      {
        label: "Calibration Metric",
        value: "T = 1.5909",
        subtext: "Post-Hoc Temperature Scaling",
      },
    ],
    tags: ["#pytorch", "#multimodal-fusion", "#zero-false-negatives", "#shap-xai"],
  },
  card2: {
    category: "Resilient Systems",
    badge: "Offline-First",
    title: "Zero-Downtime Offline Architectures",
    description:
      "Building critical web and desktop tools that remain 100% operational in zero-connectivity environments, eliminating cloud outage vulnerabilities through local persistent storage.",
    metrics: [
      {
        label: "ORDO-DZ CATALOG",
        value: "16,700+ Medications",
        subtext: "5,300+ Pharmacies Indexed",
      },
      {
        label: "LOCAL LATENCY",
        value: "< 15ms",
        subtext: "Dexie.js / IndexedDB",
      },
    ],
    footerText: "Local SQLite • Service Workers • Hardware Scanners",
  },
  card3: {
    category: "Leadership & Mentorship",
    badge: "60+ Students",
    title: "Python Coach & Technical Mentor",
    organization: "Cirtec Engineering Club",
    institution: "National Polytechnic School of Constantine (ENPC)",
    description:
      "Directing technical training and hands-on bootcamps for 60+ engineering students, teaching advanced Python data structures, time complexity analysis, algorithm design, and PyTorch deep learning pipelines.",
    highlights: [
      "Curriculum on algorithmic problem solving and clean modular Python design",
      "Production machine learning workshops: CNN transfer learning & inference",
      "Team code reviews, automated unit testing, and Git version control",
    ],
    period: "2023 – Present",
    subfooter: "CIRTEC CLUB // ENPC",
  },
  card4: {
    category: "Technical Stack",
    badge: "Categorized",
    title: "Engineering Tooling & Frameworks",
    subfooterLabel: "Full-Stack • AI • Offline Systems",
    subfooterStatus: "Production Tested",
  },
};

export const QUICK_TERMINAL_COMMANDS = [
  { cmd: "about", label: "about" },
  { cmd: "projects", label: "projects" },
  { cmd: "experience", label: "experience" },
  { cmd: "skills", label: "skills" },
  { cmd: "github", label: "github" },
  { cmd: "cv", label: "cv" },
];

export const TERMINAL_BOOT_LOGS = [
  "PROFILE: Ahmed Oualid Bahri loaded.",
  "SPECIALIZATION: AI Engineering | Data Science | Offline Systems.",
  "STATUS: All systems nominal. Type 'help' or click any quick command below.",
];
