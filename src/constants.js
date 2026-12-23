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

    degree: "BISE Gujranwala — ICS (Intermediate in Computer Science)",
  },

  {
Use code with caution.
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
// PROJECTS
// =====================================================
export const projects = [
{
id: 0,
title: "FetalMetrics-AI — Automated Fetal Head Biometry & Reliability System",
description:
"End-to-end medical AI platform built on 999 annotated ultrasound images, achieving 95.45% Dice and 92.04% IoU on validation. Engineered a dual-model reliability screening framework achieving 2.27 mm MAE on accepted holdout predictions (reducing measurement error by 46.82%) integrated into a full-stack DICOM ultrasound analysis interface.",
image: healthcareAiLogo,
tags: [
"Python",
"PyTorch",
"OpenCV",
"FastAPI",
"Next.js",
"SQLite",
"Medical Computer Vision",
"Deep Learning",
],
github: "https://github.com/145zameerhassanshah",
webapp: "",
},
{
id: 1,
title: "DocForge AI — Enterprise Document Intelligence & RAG Engine",
description:
"Structure-aware document ingestion and Retrieval-Augmented Generation (RAG) knowledge engine featuring OCR parsing, metadata-preserving chunking across 631 retrieval units (168 sections), and semantic vector search benchmarked using recall@10 and query latency.",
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
title: "Ordexo (OrderSuite) — Enterprise Resource Planning (ERP) System",
description:
"Modular full-stack ERP platform automating end-to-end order lifecycle management, real-time warehouse inventory tracking, automated invoicing, purchasing, and multi-tier Role-Based Access Control (RBAC) through centralized operational dashboards.",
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
title: "Tahzeel Services — UAE Bilingual Government & Corporate Portal",
description:
"Live English/Arabic Dubai multi-service commercial platform spanning 13 core government and corporate divisions (50+ services, including Amer, Tasheel/MOHRE, DED Business Setup, PRO, and Notary). Engineered dynamic service landing pages, lead-routing workflows, and a centralized back-office admin panel.",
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
title: "EzeCare — AI-Assisted Healthcare Queue & Appointment System",
description:
"Full-stack healthcare management platform with dedicated patient, doctor, and admin portals. Includes live queue management, appointment scheduling, follow-up tracking, AI-assisted symptom intake, and intelligent doctor routing.",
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
title: "SpellBee — Dynamic Competition & Assessment Platform",
description:
"Full-stack competition and online assessment platform featuring multi-tier role-based dashboards (admins, coordinators, judges, and participants), automated round progression, timed test attempts, real-time scoring, and centralized administrative controls.",
image: competitionLogo,
tags: [
"MongoDB",
"Express.js",
"React",
"Node.js",
"MERN Stack",
"Laravel",
"REST APIs",
"RBAC",
],
github: "https://github.com/145zameerhassanshah/spell-be-competiton",
webapp: "https://spell.asmmr.org/",
},
{
id: 6,
title: "Healthcare Readmission Risk Prediction Pipeline",
description:
"End-to-end clinical machine learning pipeline analyzing 101,766 hospital encounters (50 clinical features) from the Diabetes 130-US Hospitals dataset to predict 30-day early readmission. Includes stratified splitting, ColumnTransformer preprocessing, model benchmarking (0.6595 ROC-AUC), SQLite analytics, and Joblib persistence.",
image: healthcareAiLogo,
tags: [
"Python",
"Scikit-learn",
"Pandas",
"NumPy",
"SQLite",
"REST APIs",
"Joblib",
],
github: "https://github.com/145zameerhassanshah/Healthcare-AI-System",
webapp: "",
},
{
id: 7,
title: "CarTradez — Commercial Digital Vehicle Marketplace (Zambia)",
description:
"Full-stack online vehicle marketplace enabling buyers and sellers to list, filter, compare specifications, and manage enquiries across new and used vehicles.",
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
title: "GInvoice — Centralized Billing & Invoicing Platform",
description:
"Automated invoicing and accounts-receivable platform managing client ledgers, tax and discount rules, partial payments, overdue tracking, and real-time financial reporting.",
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
title: "MHOW — House of Wisdom Community & Donation Platform",
description:
"Digital platform engineered to manage events, online donation workflows, volunteer registration, email notifications, and dynamic content administration.",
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
title: "Constructive Solutions — Construction & Project Management Portal",
description:
"Modern corporate web platform showcasing construction engineering services, project portfolios, client testimonials, and project inquiry workflows.",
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
title: "TSMS — Enterprise IT Solutions Portal",
description:
"Full-stack corporate portal designed to showcase custom software services, digital solutions, client case studies, and lead generation workflows.",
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
