// =====================================================
// Skills Section Logos
// =====================================================

import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";

import mysqlLogo from "./assets/tech_logo/mysql.png";
import laravellogo from "./assets/tech_logo/laravellogo.png";
import phplogo from "./assets/tech_logo/phplogo.png";
import nodeLogo from "./assets/tech_logo/node.png";
import expressLogo from "./assets/tech_logo/express.png";
import nextLogo from "./assets/tech_logo/next.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";

import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";

// AI & Data Science
import numpyLogo from "./assets/tech_logo/numpy.png";
import pandasLogo from "./assets/tech_logo/pandas.png";
import matplotlibLogo from "./assets/tech_logo/matplotlib.png";
import seabornLogo from "./assets/tech_logo/seaborn.png";
import sklearnLogo from "./assets/tech_logo/sklearn.png";
import tensorflowLogo from "./assets/tech_logo/tensorflow.png";
import pytorchLogo from "./assets/tech_logo/pytorch.png";
import opencvLogo from "./assets/tech_logo/opencv.png";
import jupyterLogo from "./assets/tech_logo/jupyter.png";

import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";

// =====================================================
// Experience Section Logos
// =====================================================

import bracketsLogo from "./assets/company_logo/brackets_logo.jpeg";
import gbaLogo from "./assets/company_logo/gba_logo.png";
import asLogo from "./assets/company_logo/aimget_logo.jpg";
import stLogo from "./assets/company_logo/sizdom_logo.jpg";

// =====================================================
// Education Section Logos
// =====================================================

import puLogo from "./assets/education_logo/pu_logo.jpg";
import gdcLogo from "./assets/education_logo/gdc_logo.jpg";
import ghsLogo from "./assets/education_logo/ghs_logo.jpg";

// =====================================================
// Project Section Logos
// =====================================================

import healthcareQmsLogo from "./assets/work_logo/ezcare-logo.png";
import healthcareAiLogo from "./assets/work_logo/healthcare_ai.png";
import competitionLogo from "./assets/work_logo/competition_logo.jpeg";
import orderManagementLogo from "./assets/work_logo/order_management_logo.png";
import inventoryLogo from "./assets/work_logo/inventory_logo.png";

import mhowLogo from "./assets/work_logo/mhow_logo.jpg";
import tsmsLogo from "./assets/work_logo/tsms_logo.jpg";
import tahzeelLogo from "./assets/work_logo/tahzeel_logo.jpg";
import Safe_CapitalLogo from "./assets/work_logo/trading.jpg";
import carTradezLogo from "./assets/work_logo/cartradez.jpeg";
import ginvoiceLogo from "./assets/work_logo/ginvoice.jpg";
import constructiveSolutionsLogo from "./assets/work_logo/constructive_solutions.png";

// =====================================================
// SKILLS
// =====================================================

export const SkillsInfo = [
  {
    title: "AI, Computer Vision & RAG",
    skills: [
      { name: "Python", logo: pythonLogo },
      { name: "PyTorch", logo: pytorchLogo },
      { name: "TensorFlow", logo: tensorflowLogo },
      { name: "OpenCV", logo: opencvLogo },
      { name: "Scikit-learn", logo: sklearnLogo },
      { name: "RAG & Vector Search", logo: pythonLogo },
      { name: "FAISS & ChromaDB", logo: pythonLogo },
      { name: "Pydantic", logo: pythonLogo },
      { name: "NumPy", logo: numpyLogo },
      { name: "Pandas", logo: pandasLogo },
    ],
  },

  {
    title: "Frontend",
    skills: [
      { name: "React JS", logo: reactjsLogo },
      { name: "Next JS", logo: nextLogo },
      { name: "TypeScript", logo: javascriptLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "HTML5", logo: htmlLogo },
      { name: "CSS3", logo: cssLogo },
    ],
  },

  {
    title: "Backend & Databases",
    skills: [
      { name: "Laravel", logo: laravellogo },
      { name: "PHP", logo: phplogo },
      { name: "Node JS", logo: nodeLogo },
      { name: "Express JS", logo: expressLogo },
      { name: "NestJS", logo: nodeLogo },
      { name: "FastAPI", logo: pythonLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
    ],
  },

  {
    title: "Languages",
    skills: [
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: javascriptLogo },
      { name: "PHP", logo: phplogo },
      { name: "SQL", logo: mysqlLogo },
      { name: "C++", logo: cppLogo },
      { name: "Java", logo: javaLogo },
      { name: "C", logo: cLogo },
    ],
  },

  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker", logo: githubLogo },
      { name: "Linux VPS", logo: vscodeLogo },
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Jupyter", logo: jupyterLogo },
    ],
  },
];

// =====================================================
// EXPERIENCE
// =====================================================

export const experiences = [
  {
    id: 0,
    img: gbaLogo,
    role: "Full-Stack Software Engineer — Technical Ownership",
    company: "Ghani Branding Agency",
    date: "October 2025 - Present",

    desc: "Lead end-to-end full-stack development of scalable web and business applications using Laravel, PHP, TypeScript, Next.js, and the MERN stack (MongoDB, Express.js, React, Node.js) alongside relational SQL databases and RESTful APIs. Own production deployment, server security, debugging, and CI/CD workflows across Docker Compose, Linux VPS, SSH, Git/GitHub, cPanel, and Vercel.",

    skills: [
      "Laravel",
      "PHP",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Docker",
      "Linux VPS",
      "REST APIs",
    ],
  },

  {
    id: 1,
    img: bracketsLogo,
    role: "Applied AI & Machine Learning Engineer",
    company: "Brackets Pvt. Ltd. — CMITP Batch 2",
    date: "July 14, 2026 - December 11, 2026",

    desc: "Engineered end-to-end Machine Learning and Computer Vision pipelines (Python, PyTorch, OpenCV, Scikit-learn) covering data preprocessing, model training, evaluation, and REST API integration. Built production Generative AI and Retrieval-Augmented Generation (RAG) workflows featuring dense embeddings, vector retrieval (FAISS, ChromaDB), Pydantic structured-output validation, exponential backoff, and checkpoint recovery.",

    skills: [
      "Python",
      "PyTorch",
      "OpenCV",
      "Scikit-learn",
      "RAG",
      "FAISS",
      "ChromaDB",
      "Pydantic",
      "LLM Engineering",
      "FastAPI",
      "SQL",
      "Git",
    ],
  },

  {
    id: 2,
    img: asLogo,
    role: "Full-Stack Software Developer",
    company: "Aimget Solution",
    date: "June 2023 - September 2025",

    desc: "Built and maintained multi-module full-stack enterprise platforms supporting immigration, legal, and corporate administrative operations using modular MVC architecture and RESTful APIs. Designed normalized relational database schemas, role-based access control portals (RBAC), automated case tracking, and management reporting dashboards.",

    skills: [
      "Laravel",
      "PHP",
      "React",
      "JavaScript",
      "MySQL",
      "MVC Architecture",
      "RBAC",
      "REST APIs",
      "Bootstrap",
    ],
  },

  {
    id: 3,
    img: stLogo,
    role: "Software Developer",
    company: "Sizdom Technology",
    date: "February 2023 - May 2023",

    desc: "Developed responsive web interfaces and client-specific backend features while contributing to relational database schema design, form validation, and backend API integration.",

    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "MySQL",
      "Bootstrap",
      "Figma",
    ],
  },
];

// =====================================================
// EDUCATION
// =====================================================

export const education = [
  {
    id: 0,
    img: puLogo,
    school:
      "Govt Islamia Graduate College, Gujranwala (Affiliated with University of the Punjab, Lahore)",
    date: "October 2020 - November 2024",
    grade: "3.10 CGPA",

    desc: "Completed Bachelor of Science in Information Technology (BSIT) with a focus on Artificial Intelligence, Data Structures & Algorithms, Database Management Systems, and Full-Stack Software Engineering. Developed BeautyProfessional, a full-stack database-driven service marketplace, as my final year thesis project.",

    degree: "Bachelor of Science in Information Technology (BSIT)",
  },

  {
    id: 1,
    img: gdcLogo,
    school: "Govt Degree College Qila Didar Singh, Gujranwala",
    date: "September 2018 - May 2020",
    grade: "A",

    desc: "Completed Intermediate in Computer Science (ICS) under BISE Gujranwala, building strong analytical foundations in Mathematics, Physics, and Computer Programming.",

Use code with caution.
degree: "BISE Gujranwala — ICS (Intermediate in Computer Science)",
},
{
id: 2,
img: ghsLogo,
school: "Govt High School No. 2, Qila Didar Singh, Gujranwala",
date: "April 2016 - March 2018",
grade: "A+",
desc: "Completed Secondary School Certificate (Matriculation) in Science subjects under BISE Gujranwala.",
degree: "BISE Gujranwala — Matriculation (Science)",
},
];
// =====================================================
// PROJECTS (Full Case-Study Format)
// =====================================================
export const projects = [
{
id: 0,
timeline: "Nov – Dec 2026",
title: "FetalMetrics-AI",
subtitle: "Automated Fetal Head Biometry & Measurement Reliability System",
description:
"End-to-end medical computer vision and clinical decision-support platform trained on 999 annotated ultrasound images, achieving 95.45% Dice and 92.04% IoU on validation with automated dual-model reliability screening.",
features: [
"Audited 999 annotated ultrasound images to establish leak-free development and independent holdout partitions",
"Trained U-Net segmentation models paired with contour extraction and geometric ellipse fitting for automated head biometry",
"Engineered a dual-model reliability screening framework achieving 2.27 mm MAE on accepted predictions (-46.82% measurement error)",
"Integrated DICOM image processing, automated biometry calculation, and patient tracking into a FastAPI + Next.js web interface",
],
image: healthcareAiLogo,
tags: [
"Python",
"PyTorch",
"OpenCV",
"FastAPI",
"Next.js",
"SQLite",
"Medical Computer Vision",
],
github: "https://github.com/145zameerhassanshah",
webapp: "",
},
{
id: 1,
timeline: "Oct – Dec 2026",
title: "DocForge AI",
subtitle: "Structure-Aware Document Intelligence & RAG Knowledge Engine",
description:
"Enterprise document ingestion and Retrieval-Augmented Generation (RAG) knowledge engine engineered for high-precision semantic retrieval and structured question answering over complex technical and clinical PDFs.",
features: [
"Built multi-format document ingestion with OCR parsing and structure-aware chunking preserving document section hierarchy",
"Indexed 631 retrieval units across 168 structured sections with rich source metadata preservation",
"Benchmarked dense vector search across FAISS and ChromaDB using standardized recall@10 and retrieval latency metrics",
"Enforced deterministic structured-output validation using Pydantic schemas for reliable downstream application integration",
],
image: healthcareAiLogo,
tags: [
"Python",
"FastAPI",
"OCR",
"FAISS",
"ChromaDB",
"Pydantic",
"RAG",
"Embeddings",
],
github: "https://github.com/145zameerhassanshah",
webapp: "",
},
{
id: 2,
timeline: "2026",
title: "Ordexo (OrderSuite) ERP",
subtitle: "Multi-Module Enterprise Resource Planning & Inventory Platform",
description:
"Modular full-stack ERP platform automating end-to-end order lifecycle management, real-time warehouse stock synchronization, automated invoicing, purchasing, and multi-tier role permissions.",
features: [
"Architected end-to-end sales order processing, purchase order tracking, and real-time warehouse inventory synchronization",
"Built automated invoicing, tax/discount calculation, and customer billing ledger workflows without data drift",
"Implemented granular Role-Based Access Control (RBAC) for administrators, warehouse managers, and sales teams",
"Delivered executive operational dashboards monitoring daily fulfillment status, low-stock alerts, and revenue analytics",
],
image: orderManagementLogo,
tags: [
"Next.js",
"NestJS",
"TypeScript",
"MongoDB",
"REST APIs",
"RBAC",
"ERP Architecture",
],
github: "https://github.com/145zameerhassanshah",
webapp: "https://weorder.wcipk.com/",
},
{
id: 3,
timeline: "2025 – 2026",
title: "Tahzeel Services (UAE)",
subtitle: "Bilingual Government & Corporate Services Commercial Portal",
description:
"Live English/Arabic Dubai multi-service commercial platform spanning 13 core government and corporate divisions (50+ services, including Amer, Tasheel/MOHRE, DED Business Setup, PRO, and Dubai Notary).",
features: [
"Engineered dynamic bilingual (English/Arabic) service landing pages across 13 regulatory and corporate service divisions",
"Built a centralized back-office admin panel managing 50+ services, FAQs, blog articles, testimonials, and regional content",
"Implemented validation-hardened application forms and automated client inquiry/lead routing workflows",
"Deployed and maintained live production infrastructure supporting active Dubai commercial operations",
],
image: tahzeelLogo,
tags: [
"Laravel",
"PHP",
"MySQL",
"JavaScript",
"Bilingual (EN/AR)",
"REST APIs",
"Admin Panel",
],
github: "https://github.com/145zameerhassanshah/Tahzeel",
webapp: "tahzeel.ae",
},
{
id: 4,
timeline: "2026",
title: "EzeCare AI",
subtitle: "AI-Assisted Healthcare Queue & Appointment Management System",
description:
"Full-stack clinic operations platform combining real-time patient queue management and dedicated role-based portals with conversational AI symptom intake and intelligent doctor routing.",
features: [
"Built dedicated portals for patients, doctors, and clinic administrators with JWT role-based authentication",
"Engineered live appointment scheduling, token queue tracking, medical records, and automated follow-up workflows",
"Integrated OpenAI-assisted symptom assessment to streamline conversational patient intake and specialist routing",
"Designed modular NestJS REST APIs with MongoDB persistence for clinical scheduling and visit history",
],
image: healthcareQmsLogo,
tags: [
"TypeScript",
"NestJS",
"Node.js",
"MongoDB",
"OpenAI API",
"JWT",
"REST APIs",
],
github: "https://github.com/145zameerhassanshah",
webapp: "",
},
{
id: 5,
timeline: "2025 – 2026",
title: "SpellBee Platform",
subtitle: "Dynamic Multi-Role Competition & Online Assessment System",
description:
"Full-stack competition and online testing platform featuring separate role-based dashboards for administrators, coordinators, judges, and participants.",
features: [
"Engineered multi-tier role-based dashboards controlling competition creation, round levels, schedules, and time limits",
"Built timed online assessment flows with automated attempt tracking, evaluation logic, and instant scoring",
"Implemented participant registration, round progression workflows, and real-time performance leaderboards",
"Delivered centralized administrative reporting for monitoring attempts, evaluating submissions, and managing results",
],
image: competitionLogo,
tags: [
"MongoDB",
"Express.js",
"React",
"Node.js",
"MERN Stack",
"Laravel",
"RBAC",
],
github: "https://github.com/145zameerhassanshah/spell-be-competiton",
webapp: "https://spell.asmmr.org/",
},
{
id: 6,
timeline: "2026",
title: "Healthcare Readmission Risk ML",
subtitle: "Clinical Predictive Analytics on 101,766 Hospital Encounters",
description:
"End-to-end clinical machine learning and SQL analytics pipeline predicting 30-day early hospital readmission from the Diabetes 130-US Hospitals dataset (50 clinical features).",
features: [
"Performed data profiling, missing-value auditing, and stratified train/test splitting across 101,766 hospital encounters",
"Built reusable Scikit-learn ColumnTransformer preprocessing pipelines and benchmarked classifiers (0.6595 ROC-AUC)",
"Integrated a relational SQLite healthcare database with analytical SQL queries and Joblib pipeline persistence",
"Developed a modular Python REST API client with retry logic, timeout handling, and structured error management",
],
image: healthcareAiLogo,
tags: [
"Python",
"Scikit-learn",
"Pandas",
"NumPy",
"SQLite",
"Joblib",
"REST APIs",
],
github: "https://github.com/145zameerhassanshah/Healthcare-AI-System",
webapp: "",
},
{
id: 7,
timeline: "2025",
title: "CarTradez",
subtitle: "Commercial Digital Vehicle Marketplace (Zambia)",
description:
"Full-stack automotive marketplace enabling dealers and private buyers to list, filter, compare specifications, and connect across new and used vehicles.",
features: [
"Built dynamic vehicle listing management with multi-image galleries and detailed technical specifications",
"Implemented multi-criteria search filtering and side-by-side vehicle comparison tools",
"Engineered buyer–seller inquiry workflows and responsive browsing across mobile and desktop",
],
image: carTradezLogo,
tags: [
"MongoDB",
"Express.js",
"React",
"Node.js",
"Next.js",
"TypeScript",
"Tailwind CSS",
],
github: "https://github.com/145zameerhassanshah",
webapp: "https://cartradez.com/",
},
{
id: 8,
timeline: "2025",
title: "GInvoice Admin",
subtitle: "Centralized Billing, Invoicing & Financial Reporting System",
description:
"Automated invoicing and accounts-receivable platform built to replace manual spreadsheet accounting with real-time client ledgers and cash-flow analytics.",
features: [
"Engineered automated invoice generation with configurable tax, discount, and partial-payment rules",
"Built client ledger tracking, overdue payment alerts, and role-based staff access controls",
"Created real-time financial summary dashboards and exportable revenue reports",
],
image: ginvoiceLogo,
tags: [
"Laravel",
"PHP",
"MySQL",
"JavaScript",
"Bootstrap",
"Admin Panel",
],
github: "https://github.com/145zameerhassanshah",
webapp: "https://ginvoice.ghani.co/",
},
{
id: 9,
timeline: "2024 – 2025",
title: "MHOW Platform",
subtitle: "Community Outreach, Events & Online Donation Portal",
description:
"Digital community platform engineered to coordinate charitable campaigns, online donations, volunteer registrations, and dynamic event publishing.",
features: [
"Built online donation collection flows, campaign tracking, and automated email confirmations",
"Developed volunteer registration management and dynamic event/news content administration",
"Designed a responsive frontend paired with a secure Laravel administrative dashboard",
],
image: mhowLogo,
tags: [
"Laravel",
"PHP",
"MySQL",
"JavaScript",
"Bootstrap",
],
github: "https://github.com/145zameerhassanshah/mhow",
webapp: "https://mhow.org/",
},
{
id: 10,
timeline: "2024",
title: "Constructive Solutions",
subtitle: "Enterprise Construction & Project Showcase Portal",
description:
"Corporate engineering and construction platform showcasing project portfolios, service capabilities, client testimonials, and project consultation inquiries.",
features: [
"Developed modular service pages and interactive project portfolio showcases",
"Integrated client inquiry routing and dynamic backend content management",
],
image: constructiveSolutionsLogo,
tags: [
"Next.js",
"React",
"Laravel",
"PHP",
"JavaScript",
"Bootstrap",
],
github: "https://github.com/145zameerhassanshah",
webapp: "https://www.constructivesolutions.io/",
},
{
id: 11,
timeline: "2024",
title: "TSMS",
subtitle: "Enterprise IT Solutions & Software Services Portal",
description:
"Full-stack corporate website showcasing custom software engineering services, digital transformation offerings, case studies, and client lead capture.",
features: [
"Built dynamic service catalogs, case-study showcases, and client testimonial management",
"Implemented responsive UI components and lead-generation inquiry forms",
],
image: tsmsLogo,
tags: [
"Laravel",
"PHP",
"JavaScript",
"MySQL",
"Bootstrap",
],
github: "https://github.com/145zameerhassanshah/tsms",
webapp: "https://tsms.ae/",
},
];
