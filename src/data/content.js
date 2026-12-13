// ---- Swap these in seconds ----
export const HERO_AVATAR_URL = 'https://api.dicebear.com/9.x/notionists-neutral/svg?seed=Dhruv&backgroundColor=121714';
export const PORTRAIT_PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80';

export const EMAIL = 'dharuvbhola@gmail.com';
export const LINKS = {
  github: 'https://github.com/Dhruv-Bhola',
  linkedin: 'https://linkedin.com/in/dhruvbhola',
};

export const NAV = [
  { label: 'Selected work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials' },
];

export const FILTERS = ['All work', 'Geospatial AI', 'Applied AI', 'Full-stack systems', 'Data & Vision'];

// `schematic` maps to a component in components/schematics (to build).
export const PROJECTS = [
  {
    id: 1, category: 'Geospatial AI', featured: true, schematic: 'canopy',
    caption: 'EARTH → INSIGHT • CANOPY MAPPING • 26.9° N',
    title: 'Forest Tree Canopy Detection',
    summary: 'High-resolution satellite inference for arid-region tree and shrub canopy mapping.',
    stack: ['Python', 'PyTorch', 'DeepForest', 'QGIS'],
    notes: [
      'Fine-tuning the DeepForest object detection model in PyTorch on satellite imagery across 192 tiles in Dhok, Rajasthan during winter internship at NRSC, ISRO.',
      'Optimizing detection sensitivity for both large tree canopies and sparse arid-region shrubs.',
      "Benchmarking model predictions against Brandt et al.'s global tree dataset and SISDP geospatial layers.",
    ],
  },
  {
    id: 2, category: 'Geospatial AI', schematic: 'spectral',
    caption: 'SENTINEL-2 • 6 BANDS × 30 FRAMES',
    title: 'Prithvi-EO-2.0 Crop Segmentation',
    summary: 'Multi-temporal crop classification using a 300M-parameter Earth observation foundation model.',
    stack: ['PyTorch', 'TerraTorch', 'Sentinel-2', 'STAC API'],
    notes: [
      'Fine-tuned the IBM-NASA Prithvi-EO-2.0 (300M) geospatial foundation model at IIST, Thiruvananthapuram.',
      'Built a standardized Sentinel-2 temporal pipeline processing 2,433 PASTIS image sequences (6 spectral bands × 30 temporal frames).',
      'Benchmarked UNet, FCN, and UPerNet decoders across cross-validation folds (45.84% Macro F1 and 32.70% mIoU with UPerNet).',
      'Cross-regional spatial drift validation (67.55% pixel accuracy) across Karnal, Jind, Chhindwara, and Indore via Microsoft Planetary Computer STAC API.',
    ],
  },
  {
    id: 3, category: 'Applied AI', schematic: 'chain',
    caption: 'CHAIN OF CUSTODY • VERIFIED',
    title: 'RAKSHAK DMS',
    summary: 'Tamper-evident digital evidence management pipeline for law enforcement workflows.',
    stack: ['Node.js', 'REST APIs', 'PostgreSQL', 'Information Security'],
    notes: [
      'Selected as Smart India Hackathon (SIH) 2026 Institute Nominee from IIIT Bhopal.',
      'Architected a secure digital evidence intake, hashing, and role-based audit pipeline informed by real field operations at State Crime Records Bureau (SCRB) Bhopal.',
    ],
  },
  {
    id: 4, category: 'Full-stack systems', schematic: 'telemetry',
    caption: 'REAL-TIME TELEMETRY • ADVISORY ENGINE',
    title: 'Kisan Mitra',
    summary: 'Full-stack smart farming decision support platform with real-time weather advisories.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Flask'],
    notes: [
      'Engineered a responsive agricultural advisory platform deployed across Netlify and Railway.',
      'Integrated JWT authentication, Open-Meteo REST/JSON weather APIs, and Python Flask microservices, optimizing payload latency for real-time crop recommendations.',
    ],
  },
  {
    id: 5, category: 'Data & Vision', schematic: 'dual',
    caption: 'R²: 0.61 • VISION + ANALYTICS',
    title: 'SpendIQ & Crop Pest Classifier',
    summary: 'Predictive retail basket analytics and deep learning crop pest classification.',
    stack: ['Scikit-Learn', 'PyTorch', 'Pandas', 'Plotly'],
    notes: [
      'SpendIQ (350+ Kaggle views, 19 forks): 11K+ retail transactions, Scikit-Learn pipelines; Linear Regression (R² 0.61, MAE ₹2,356) beat Decision Tree (0.41) and Random Forest (0.52).',
      'Dangerous Insects Classification (100+ Kaggle views): PyTorch CNN across 420 images (224×224), 0.65 precision on Thrips and Spider Mites.',
    ],
  },
];

export const TOOLKIT = ['PYTHON','PYTORCH','TERRATORCH','SCIKIT-LEARN','C++','SQL','REACT','NODE.JS','POSTGRESQL','MONGODB','QGIS','GIT'];
export const DIVIDER_MARQUEE = ['Engineering with intention','Built for real people','Always learning','Rooted in curiosity'];

export const TIMELINE = [
  { when: 'Dec 2026 – Jan 2027', now: true, role: 'Project Intern – AI/ML', org: 'National Remote Sensing Centre (NRSC), ISRO (Hyderabad)',
    text: 'Designing and developing deep learning object detection pipelines for satellite-based forest tree canopy mapping in arid landscapes.' },
  { when: 'May 2026 – Jul 2026', role: 'Research & Development Intern', org: 'Indian Institute of Space Science and Technology (IIST), Thiruvananthapuram',
    text: 'Fine-tuned the IBM-NASA Prithvi-EO-2.0 (300M) foundation model on multi-temporal Sentinel-2 imagery under Prof. (Dr.) A. M. Ramiya; authored conference research manuscript.' },
  { when: 'Oct 2026 – Present', role: 'Research Lead & General Secretary', org: 'AXIOS Development Club & IEEE CS Student Branch, IIIT Bhopal',
    text: 'Leading technical research initiatives, mentoring peers in DSA & software engineering, and coordinating HackAxios in collaboration with AWS and Devfolio (previously Asst. Research Lead, Nov 2025 – Oct 2026).' },
];

export const CREDENTIALS = [
  ['IIRS, ISRO', 'Remote Sensing & GIS', 'Credential'],
  ['e-Yantra, IIT Bombay', 'Innovation & Entrepreneurship MOOC (68/69 Score)', 'Honors'],
  ['Tata Group (Forage)', 'GenAI Powered Data Analytics Simulation', 'Simulation'],
  ['IndiaAI & FutureSkills Prime', 'AI for All (YUVA)', 'Foundational'],
  ['Spoken Tutorial, IIT Bombay', 'Android App Development using Kotlin', 'Training'],
  ['NPTEL, IIT Kharagpur', 'E-Business (Elite Grade)', 'Elite'],
  ['AWS Cloud & Palo Alto Networks', 'Cloud & Cybersecurity Virtual Internships', 'Virtual Intern'],
];

export const ENDORSEMENTS = [
  { quote: 'I highly recommend Dhruv Bhola for Software Engineering, AI/ML, Data Science, and Research roles. During his internship at IIST, Dhruv successfully completed his assigned research work and developed it to the quality expected for a technical paper submission.',
    name: 'Prof. (Dr.) A. M. Ramiya', role: 'Associate Professor, Dept. of Earth & Space Sciences, IIST' },
  { quote: 'Through the entire period of the internship, Dhruv showed an excellent willingness to learn and was quick to understand new things—right from fine-tuning foundation models for Earth observation to building Sentinel-2 deep learning pipelines.',
    name: 'Nilesh Nandan T S', role: 'PhD Scholar (Geospatial Embeddings & Deep Learning), IIST' },
];
