import { useEffect, useRef, useState, type ReactNode } from "react";

type Lang = "en" | "th";

const GITHUB_URL = "https://github.com/PoomITD65";
const CONTACT_EMAIL = "pumipath.muangthong@gmail.com";
const PUBLICATION_URL = "https://www.sciencedirect.com/science/article/abs/pii/S2352710225028608";
const AWARD_URL = "https://www.facebook.com/walailak.sciencepark/posts/pfbid0kVKoFc7LXJwmGz6eGPqepzAuUQdcbEKR1zhRLtA33TUuxrUGECHWnVyQP5c42JNdl";

const T = {
  en: {
    nav: { experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", sports: "Sports", contact: "Contact" },
    award1Name: "First Runner-up, Regional Level (2026)",
    award1Program: "Frontier Technology – AI-Accelerated Software Development Workshop",
    award1Alt: "Congratulatory poster: Progressive Network Consult wins First Runner-up, Regional Level, in Frontier Technology AI 2026",
    menu: "Menu",
    contactBtn: "Contact",
    firstName: "Pumipath",
    lastName: "Muangthong",
    heroTitle: "Junior Software Developer",
    heroBio: "I build full-stack web applications with Angular and Go, including real-time BLE asset tracking and document management systems. For my senior project, I applied machine learning to forecast indoor PM0.1 levels, and co-authored the resulting research in the Journal of Building Engineering.",
    seeProjects: "See My Work",
    getInTouch: "Get In Touch",
    downloadResume: "Download Résumé",
    heroLocation: "Nakhon Si Thammarat, Thailand",
    factLanguages: "Languages",
    factLangItems: ["Thai (Native)", "English (Intermediate)"],
    factSoftSkills: "Soft Skills",
    factSoftItems: ["Teamwork", "Time Management", "Adaptability", "Curiosity"],
    skillsTitle: "Skills",
    frontend: "Frontend",
    backend: "Backend",
    mobileIot: "Mobile & IoT",
    dataML: "Data & ML",
    dbTools: "Databases & Tools",
    projectsTitle: "Selected Projects & Research",
    published: "Published",
    readArticle: "Read the article",
    viewAnnouncement: "View announcement",
    close: "Close",
    proj1Title: "Ultrafine Particles (PM0.1) Prediction",
    proj1Time: "2024 – 2025",
    proj1Pub: { journal: "Journal of Building Engineering (Scopus Q1, 99th Percentile)", badge: "Scopus Q1" },
    proj1Bullets: [
      "Co-authored: \"Ultrafine particle concentration modeling from incense burning: An interpretable machine learning approach using ambient indoor conditions\"",
      "Built predictive ML models in Python (Scikit-learn, Pandas) using environmental sensor data to forecast indoor PM0.1 levels",
      "Simulated shrines: collected dust, temperature, wind speed, humidity",
      "Designed a realtime web dashboard",
    ],
    proj2Title: "SpendLog – Cost Management App",
    proj2Time: "2024",
    proj2Bullets: [
      "Flutter app with full Firebase stack — Auth, Firestore, and Storage",
      "Tracks income, expenses, and savings with a real-time pie chart dashboard",
      "Cloud Pocket system: set savings goals, track progress, and transfer between pockets",
      "12 screens with full CRUD, profile photo upload, and cross-platform support (Android, iOS, Web)",
    ],
    proj3Title: "Panic Disorder Risk Prediction",
    proj3Time: "2023",
    proj3Bullets: [
      "Explored ML approaches to estimate panic-disorder risk",
      "Prepared datasets and evaluation pipeline",
    ],
    proj4Title: "Lottery Result Management (NoSQL Web App)",
    proj4Time: "2023",
    proj4Bullets: [
      "HTML/CSS/JS frontend with NoSQL backend",
      "CRUD flows for tickets and results",
    ],
    proj5Title: "Look It Share – Item Exchange Platform",
    proj5Time: "2020 – 2022",
    proj5Bullets: [
      "Vocational certificate final project",
      "Web-based item exchange platform built with PHP, MySQL, and Bootstrap",
    ],
    expTitle: "Work Experience",
    exp1Role: "Programmer",
    exp1Time: "Dec 2025 – Present",
    exp1Projects: [
      {
        name: "SmartAsset — BLE Asset Tracking & Inventory",
        bullets: [
          "Built a full-stack inventory and asset management system",
          "Real-time asset location tracking with BLE beacons and ESP32 gateways over WebSockets",
          "Role-based access control, configurable two-step approvals, CSV bulk imports",
        ],
        tags: ["Angular", "Go (Gin)", "PostgreSQL", "WebSocket", "BLE", "ESP32"],
        shots: [
          { file: "smartasset-login.jpg", thumb: "smartasset-login-thumb.jpg", alt: "SmartAsset sign-in page" },
          { file: "smartasset-dashboard.jpg", thumb: "smartasset-dashboard-thumb.jpg", alt: "SmartAsset dashboard with asset status and live BLE detections" },
          { file: "smartasset-asset-detail.jpg", thumb: "smartasset-asset-detail-thumb.jpg", alt: "Asset detail showing location history across gateways" },
          { file: "smartasset-tracking.jpg", thumb: "smartasset-tracking-thumb.jpg", alt: "SmartAsset tracking history with live asset status and last-seen location" },
          { file: "smartasset-gateways.jpg", thumb: "smartasset-gateways-thumb.jpg", alt: "ESP32 gateway list with online and offline status" },
          { file: "smartasset-approval.jpg", thumb: "smartasset-approval-thumb.jpg", alt: "Configuring the two-step approval workflow" },
        ],
      },
      {
        name: "Document Management System (DMS)",
        bullets: [
          "Engineered a full-stack document platform for schools",
          "Hierarchical folder trees, version control, full-text search",
          "JWT authentication, audit logging, standalone OCR scanning agent",
        ],
        tags: ["Angular", "Go (Fiber)", "MySQL", "JWT", "Python", "Tesseract"],
        shots: [
          { file: "dms-home.jpg", thumb: "dms-home-thumb.jpg", alt: "DMS home page" },
          { file: "dms-login.jpg", thumb: "dms-login.jpg", alt: "DMS sign-in page" },
          { file: "dms-dashboard.jpg", thumb: "dms-dashboard-thumb.jpg", alt: "DMS dashboard with storage and document statistics" },
          { file: "dms-ai-ocr.jpg", thumb: "dms-ai-ocr-thumb.jpg", alt: "AI-assisted OCR splitting a multi-student PDF into separate documents" },
          { file: "dms-version-history.jpg", thumb: "dms-version-history-thumb.jpg", alt: "Document version history and new version upload" },
          { file: "dms-alumni-portal.jpg", thumb: "dms-alumni-portal-thumb.jpg", alt: "Alumni self-service portal for document requests" },
        ],
      },
    ],
    exp2Role: "Co-operative Student",
    exp2Time: "Apr 2025 – Nov 2025",
    exp2Bullets: [
      "Independently built and delivered an end-to-end mobile application project using Flutter, managing the full lifecycle from requirement scoping and UI/UX design to API integration and testing",
      "Conducted regular technical consultations with senior developers to refine code architecture and apply best practices",
      "Prepared, cleaned, and validated CSV datasets to support internal data workflows and system testing",
    ],
    exp3Company: "S.P.A Computer Co., Ltd.",
    exp3Role: "Vocational Intern",
    exp3Time: "Nov 2021 – Mar 2022",
    exp3Bullets: [
      "Performed computer hardware repair, custom PC assembly, and troubleshooting for customers",
      "Assisted with retail sales, customer service, and store inventory management",
    ],
    eduTitle: "Education",
    edu1School: "Walailak University",
    edu1Program: "B.Sc., Information Technology & Digital Innovation (Specialization in Information Technology)",
    edu1Years: "2022 – 2025",
    edu2School: "Nakhon Si Thammarat Vocational College",
    edu2Program: "Cert. Voc. Ed., Information Technology",
    edu2Years: "2020 – 2022",
    sportsTitle: "Sports",
    highlights: "Highlights",
    highlightItems: ["Thailand National Games #49 — Trang Games", "Chanthaburi Games (National Games #49)", "Thailand National Youth Games #38 — Nakhon Sawan"],
    medals: "Medals",
    medalItems: ["🥈 Silver — Team (Men)", "🥉 Bronze — Pair Mixed"],
    achievements: "Achievements",
    achievementItems: [
      "Thailand National Youth Games #36 (Surat Thani Games) — Men's Team",
      "Thailand National Youth Games #37 (Phatthalung Games) — Men's Team (Competed after Southern Regional qualification)",
      "Thailand National Youth Games #38 (Nakhon Sawan Games) — Men's Team (Competed after Southern Regional qualification)",
      "Thailand National Games #48 (Phuket Games) — Men's Team (Not qualified Southern Regional Tournament)",
      "Thailand National Games #49 (Trang Games) — Mixed Pair (Not qualified via Southern Regional Tournament)",
      "Thailand National Games #49 (Trang Games) — Men's Team (Qualified via Southern Regional Tournament)",
      "Thailand National Games #49 (Chanthaburi Games) — Men's Team (Competed after Southern Regional qualification)",
    ],
    showSports: "View sports history",
    hideSports: "Hide",
    contactTitle: "Contact",
    contactEmail: "Email",
    contactPhone: "Phone",
    contactGitHub: "GitHub",
    contactLocation: "Location",
    contactLocationValue: "Mueang, Nakhon Si Thammarat, Thailand",
    footerCopy: `© ${new Date().getFullYear()} Pumipath Muangthong. All rights reserved.`,
    backToTop: "Back to top ↑",
  },
  th: {
    nav: { experience: "ประสบการณ์", projects: "ผลงาน", skills: "ทักษะ", education: "การศึกษา", sports: "กีฬา", contact: "ติดต่อ" },
    award1Name: "รองชนะเลิศอันดับ 1 ระดับภูมิภาค (2569)",
    award1Program: "Frontier Technology – AI-Accelerated Software Development Workshop",
    award1Alt: "โปสเตอร์แสดงความยินดี บริษัท Progressive Network Consult ได้รับรางวัลรองชนะเลิศอันดับ 1 ระดับภูมิภาค โครงการ Frontier Technology AI 2569",
    menu: "เมนู",
    contactBtn: "ติดต่อ",
    firstName: "ภูมิพัฒน์",
    lastName: "ม่วงทอง",
    heroTitle: "นักพัฒนาซอฟต์แวร์ระดับต้น",
    heroBio: "พัฒนาเว็บแอปพลิเคชันแบบ Full-stack ด้วย Angular และ Go ทั้งระบบติดตามทรัพย์สินแบบเรียลไทม์ด้วย BLE และระบบจัดการเอกสาร โครงงานจบการศึกษาประยุกต์ใช้ Machine Learning พยากรณ์ระดับ PM0.1 ภายในอาคาร และได้ร่วมเขียนบทความวิจัยตีพิมพ์ใน Journal of Building Engineering",
    seeProjects: "ดูผลงาน",
    getInTouch: "ติดต่อ",
    downloadResume: "ดาวน์โหลดประวัติย่อ",
    heroLocation: "นครศรีธรรมราช, ประเทศไทย",
    factLanguages: "ภาษา",
    factLangItems: ["ไทย (ภาษาแม่)", "อังกฤษ (ระดับกลาง)"],
    factSoftSkills: "ทักษะทั่วไป",
    factSoftItems: ["การทำงานเป็นทีม", "การบริหารเวลา", "การปรับตัว", "ความใฝ่รู้"],
    skillsTitle: "ทักษะ",
    frontend: "Frontend",
    backend: "Backend",
    mobileIot: "Mobile & IoT",
    dataML: "Data & ML",
    dbTools: "ฐานข้อมูลและเครื่องมือ",
    projectsTitle: "โปรเจกต์และงานวิจัยที่คัดสรร",
    published: "ตีพิมพ์แล้ว",
    readArticle: "อ่านบทความ",
    viewAnnouncement: "ดูประกาศรางวัล",
    close: "ปิด",
    proj1Title: "การพยากรณ์อนุภาคขนาดเล็กมาก (PM0.1)",
    proj1Time: "2567 – 2568",
    proj1Pub: { journal: "Journal of Building Engineering (Scopus Q1, 99th Percentile)", badge: "Scopus Q1" },
    proj1Bullets: [
      "ร่วมเขียนบทความวิจัย: \"การสร้างแบบจำลองความเข้มข้นของอนุภาคขนาดเล็กมากจากการเผาธูป โดยใช้แนวทาง Machine Learning ที่ตีความได้ภายใต้สภาวะอากาศภายในอาคาร\"",
      "พัฒนาโมเดล ML ด้วย Python (Scikit-learn, Pandas) จากข้อมูลเซนเซอร์สิ่งแวดล้อม เพื่อพยากรณ์ระดับ PM0.1 ภายในอาคาร",
      "จำลองสภาพแวดล้อมศาลเจ้า พร้อมเก็บข้อมูลฝุ่น อุณหภูมิ ความเร็วลม และความชื้น",
      "ออกแบบและพัฒนา Dashboard แสดงผลข้อมูลแบบเรียลไทม์",
    ],
    proj2Title: "SpendLog – แอปพลิเคชันจัดการค่าใช้จ่าย",
    proj2Time: "2567",
    proj2Bullets: [
      "แอปพลิเคชัน Flutter เชื่อมต่อ Firebase ครบชุด — Auth, Firestore และ Storage",
      "บันทึกรายรับ รายจ่าย และการออม พร้อม Dashboard แผนภูมิวงกลมแบบเรียลไทม์",
      "ระบบ Cloud Pocket — ตั้งเป้าหมายการออม ติดตามความคืบหน้า และโอนเงินระหว่าง Pocket",
      "12 หน้าจอ ครอบคลุม CRUD เต็มรูปแบบ อัปโหลดรูปโปรไฟล์ รองรับ Android, iOS และ Web",
    ],
    proj3Title: "การพยากรณ์ความเสี่ยงโรคตื่นตระหนก (Panic Disorder)",
    proj3Time: "2566",
    proj3Bullets: [
      "ศึกษาและทดสอบแนวทาง ML ในการประเมินความเสี่ยงโรคตื่นตระหนก",
      "จัดเตรียมชุดข้อมูลและกระบวนการประเมินผลโมเดล",
    ],
    proj4Title: "ระบบจัดการผลสลากกินแบ่ง (NoSQL Web App)",
    proj4Time: "2566",
    proj4Bullets: [
      "พัฒนา Frontend ด้วย HTML/CSS/JS เชื่อมต่อกับ NoSQL",
      "ระบบ CRUD สำหรับจัดการสลากและผลรางวัล",
    ],
    proj5Title: "Look It Share – แพลตฟอร์มแลกเปลี่ยนสิ่งของ",
    proj5Time: "2563 – 2565",
    proj5Bullets: [
      "โครงงานจบระดับ ปวช.",
      "เว็บแพลตฟอร์มแลกเปลี่ยนสิ่งของ พัฒนาด้วย PHP, MySQL และ Bootstrap",
    ],
    expTitle: "ประสบการณ์การทำงาน",
    exp1Role: "โปรแกรมเมอร์",
    exp1Time: "ธ.ค. 2568 – ปัจจุบัน",
    exp1Projects: [
      {
        name: "SmartAsset — ระบบติดตามทรัพย์สินด้วย BLE และจัดการคลัง",
        bullets: [
          "พัฒนาระบบจัดการคลังและทรัพย์สินแบบ Full-stack",
          "ติดตามตำแหน่งทรัพย์สินแบบเรียลไทม์ด้วย BLE beacon และ ESP32 gateway ผ่าน WebSocket",
          "กำหนดสิทธิ์ตามบทบาท ขั้นตอนอนุมัติ 2 ระดับที่ตั้งค่าได้ และนำเข้าข้อมูลด้วย CSV",
        ],
        tags: ["Angular", "Go (Gin)", "PostgreSQL", "WebSocket", "BLE", "ESP32"],
        shots: [
          { file: "smartasset-login.jpg", thumb: "smartasset-login-thumb.jpg", alt: "หน้าเข้าสู่ระบบของ SmartAsset" },
          { file: "smartasset-dashboard.jpg", thumb: "smartasset-dashboard-thumb.jpg", alt: "ภาพรวมสถานะพัสดุและการตรวจจับสัญญาณ BLE แบบเรียลไทม์" },
          { file: "smartasset-asset-detail.jpg", thumb: "smartasset-asset-detail-thumb.jpg", alt: "รายละเอียดพัสดุพร้อมประวัติตำแหน่งตามตัวรับสัญญาณ" },
          { file: "smartasset-tracking.jpg", thumb: "smartasset-tracking-thumb.jpg", alt: "ประวัติการตรวจพบพัสดุ พร้อมสถานะและตำแหน่งล่าสุด" },
          { file: "smartasset-gateways.jpg", thumb: "smartasset-gateways-thumb.jpg", alt: "รายการ Gateway ESP32 พร้อมสถานะออนไลน์/ออฟไลน์" },
          { file: "smartasset-approval.jpg", thumb: "smartasset-approval-thumb.jpg", alt: "ตั้งค่าการอนุมัติแบบ 2 ขั้น" },
        ],
      },
      {
        name: "ระบบจัดการเอกสาร (DMS)",
        bullets: [
          "พัฒนาแพลตฟอร์มเอกสารสำหรับโรงเรียนแบบ Full-stack",
          "โฟลเดอร์แบบลำดับชั้น ควบคุมเวอร์ชัน และค้นหาข้อความเต็ม (Full-text search)",
          "ยืนยันตัวตนด้วย JWT บันทึกการใช้งาน (Audit log) และโปรแกรมสแกน OCR แยกต่างหาก",
        ],
        tags: ["Angular", "Go (Fiber)", "MySQL", "JWT", "Python", "Tesseract"],
        shots: [
          { file: "dms-home.jpg", thumb: "dms-home-thumb.jpg", alt: "หน้าแรกของระบบจัดการเอกสาร" },
          { file: "dms-login.jpg", thumb: "dms-login.jpg", alt: "หน้าเข้าสู่ระบบของระบบจัดการเอกสาร" },
          { file: "dms-dashboard.jpg", thumb: "dms-dashboard-thumb.jpg", alt: "Dashboard ภาพรวมการจัดเก็บเอกสาร" },
          { file: "dms-ai-ocr.jpg", thumb: "dms-ai-ocr-thumb.jpg", alt: "แบ่งเอกสารหลายคนในไฟล์ PDF เดียวด้วย AI OCR" },
          { file: "dms-version-history.jpg", thumb: "dms-version-history-thumb.jpg", alt: "ประวัติเวอร์ชันและการอัปโหลดเวอร์ชันใหม่ของเอกสาร" },
          { file: "dms-alumni-portal.jpg", thumb: "dms-alumni-portal-thumb.jpg", alt: "พอร์ทัลยื่นคำร้องขอเอกสารสำหรับศิษย์เก่า" },
        ],
      },
    ],
    exp2Role: "นักศึกษาสหกิจศึกษา",
    exp2Time: "เม.ย. 2568 – พ.ย. 2568",
    exp2Bullets: [
      "พัฒนาและส่งมอบโปรเจกต์แอปพลิเคชันมือถือด้วย Flutter ด้วยตนเองแบบครบวงจร ตั้งแต่กำหนดขอบเขตความต้องการ ออกแบบ UI/UX ไปจนถึงเชื่อมต่อ API และทดสอบ",
      "ปรึกษาด้านเทคนิคกับนักพัฒนาอาวุโสอย่างสม่ำเสมอ เพื่อปรับปรุงสถาปัตยกรรมโค้ดและใช้แนวปฏิบัติที่ดี",
      "จัดเตรียม ทำความสะอาด และตรวจสอบชุดข้อมูล CSV เพื่อรองรับงานข้อมูลภายในและการทดสอบระบบ",
    ],
    exp3Company: "บริษัท เอส พี เอ คอมพิวเตอร์ จำกัด",
    exp3Role: "นักศึกษาฝึกงาน",
    exp3Time: "พ.ย. 2564 – มี.ค. 2565",
    exp3Bullets: [
      "ซ่อมฮาร์ดแวร์คอมพิวเตอร์ ประกอบคอมพิวเตอร์ตามสั่ง และแก้ไขปัญหาให้ลูกค้า",
      "ช่วยงานขายหน้าร้าน บริการลูกค้า และจัดการคลังสินค้า",
    ],
    eduTitle: "การศึกษา",
    edu1School: "มหาวิทยาลัยวลัยลักษณ์",
    edu1Program: "วท.บ. เทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัล (วิชาเอกเทคโนโลยีสารสนเทศ)",
    edu1Years: "2565 – 2568",
    edu2School: "วิทยาลัยอาชีวศึกษานครศรีธรรมราช",
    edu2Program: "ปวช. เทคโนโลยีสารสนเทศ",
    edu2Years: "2563 – 2565",
    sportsTitle: "กีฬา",
    highlights: "รายการแข่งขันเด่น",
    highlightItems: ["กีฬาแห่งชาติ ครั้งที่ 49 — ตรังเกมส์", "กีฬาแห่งชาติ ครั้งที่ 49 — จันทบุรีเกมส์", "กีฬาเยาวชนแห่งชาติ ครั้งที่ 38 — นครสวรรค์"],
    medals: "เหรียญรางวัล",
    medalItems: ["🥈 เหรียญเงิน — ทีมชาย", "🥉 เหรียญทองแดง — คู่ผสม"],
    achievements: "ประวัติการแข่งขัน",
    achievementItems: [
      "กีฬาเยาวชนแห่งชาติ ครั้งที่ 36 (สุราษฎร์ธานีเกมส์) — ทีมชาย",
      "กีฬาเยาวชนแห่งชาติ ครั้งที่ 37 (พัทลุงเกมส์) — ทีมชาย (ผ่านการคัดเลือกภาคใต้)",
      "กีฬาเยาวชนแห่งชาติ ครั้งที่ 38 (นครสวรรค์เกมส์) — ทีมชาย (ผ่านการคัดเลือกภาคใต้)",
      "กีฬาแห่งชาติ ครั้งที่ 48 (ภูเก็ตเกมส์) — ทีมชาย (ไม่ผ่านการคัดเลือกภาคใต้)",
      "กีฬาแห่งชาติ ครั้งที่ 49 (ตรังเกมส์) — คู่ผสม (ไม่ผ่านการคัดเลือกภาคใต้)",
      "กีฬาแห่งชาติ ครั้งที่ 49 (ตรังเกมส์) — ทีมชาย (ผ่านการคัดเลือกภาคใต้)",
      "กีฬาแห่งชาติ ครั้งที่ 49 (จันทบุรีเกมส์) — ทีมชาย (ผ่านการคัดเลือกภาคใต้)",
    ],
    showSports: "ดูประวัติการแข่งขันกีฬา",
    hideSports: "ซ่อน",
    contactTitle: "ติดต่อ",
    contactEmail: "อีเมล",
    contactPhone: "โทรศัพท์",
    contactGitHub: "GitHub",
    contactLocation: "ที่อยู่",
    contactLocationValue: "อำเภอเมือง จังหวัดนครศรีธรรมราช",
    footerCopy: `© ${new Date().getFullYear()} ภูมิพัฒน์ ม่วงทอง · สงวนลิขสิทธิ์`,
    backToTop: "กลับสู่ด้านบน ↑",
  },
} as const;

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [sportsOpen, setSportsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState<{ src: string; alt: string } | null>(null);
  const tr = T[lang];

  const nav = [
    { id: "experience", label: tr.nav.experience },
    { id: "projects", label: tr.nav.projects },
    { id: "skills", label: tr.nav.skills },
    { id: "education", label: tr.nav.education },
    { id: "sports", label: tr.nav.sports },
    { id: "contact", label: tr.nav.contact },
  ];

  const onNavClick = (id: string) => {
    setMenuOpen(false);
    if (id === "sports") setSportsOpen(true);
  };

  const ghostOnPlum = "inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold hover:bg-white/10";

  return (
    <div lang={lang} className="min-h-screen bg-white font-sans text-ink selection:bg-accent selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <a href="#home" className="font-bold text-sm sm:text-base uppercase">{tr.firstName} {tr.lastName}</a>
          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => onNavClick(s.id)} className="text-sm text-ink/70 hover:text-accent">
                {s.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "th" : "en")}
              className="flex items-center rounded-lg border border-line p-0.5"
              aria-label="Toggle language"
            >
              {(["en", "th"] as const).map((l) => (
                <span key={l} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${lang === l ? "bg-plum text-white" : "text-ink/50"}`}>
                  {l.toUpperCase()}
                </span>
              ))}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={tr.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </div>
        <nav id="mobile-menu" hidden={!menuOpen} className="lg:hidden border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-2 flex flex-col">
            {nav.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => onNavClick(s.id)} className="py-2.5 text-sm hover:text-accent">
                {s.label}
              </a>
            ))}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="py-2.5 text-sm hover:text-accent">GitHub</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="on-plum bg-plum text-white scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h1 className={`font-bold ${lang === "th" ? "text-4xl/[1.4] sm:text-5xl/[1.4] lg:text-6xl/[1.4]" : "text-4xl/[1.1] sm:text-5xl/[1.1] lg:text-6xl/[1.1] tracking-tight"}`}>
              {tr.firstName} <br />{tr.lastName}
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-lilac">{tr.heroTitle}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-white/85">{tr.heroBio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#experience" className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-plum hover:bg-lilac">{tr.seeProjects}</a>
              <a href={`${import.meta.env.BASE_URL}Resume_Pumipath%20Muangthong.pdf`} className={ghostOnPlum}>{tr.downloadResume}</a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={ghostOnPlum}>
                <GitHubIcon className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
          <figure className="order-1 md:order-2 justify-self-start md:justify-self-end w-36 md:w-72">
            <img src={`${import.meta.env.BASE_URL}poom.png`} alt={`${tr.firstName} ${tr.lastName}`} className="w-36 h-36 md:w-72 md:h-72 rounded-2xl object-cover ring-1 ring-white/25" />
            <figcaption className="mt-3 text-center text-sm text-white/65">{tr.heroLocation}</figcaption>
          </figure>
        </div>
      </section>

      {/* Experience */}
      <Section id="experience" title={tr.expTitle}>
        <ol className="ml-1.5 border-l-2 border-line space-y-12">
          <TimelineItem current company="Progressive Network Consult Co., Ltd." role={tr.exp1Role} time={tr.exp1Time}>
            <div className="mt-6 grid md:grid-cols-2 gap-8">
              {tr.exp1Projects.map((p) => (
                <div key={p.name} className="flex flex-col border-t-2 border-accent pt-4">
                  <h4 className="font-semibold leading-snug">{p.name}</h4>
                  <BulletList items={p.bullets} />
                  <p className="pt-4 text-sm font-medium text-accent">{p.tags.join(", ")}</p>
                  {p.shots.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {p.shots.map((shot) => (
                        <button key={shot.file} type="button" onClick={() => setPreview({ src: `${import.meta.env.BASE_URL}${shot.file}`, alt: shot.alt })} className="cursor-zoom-in">
                          <img src={`${import.meta.env.BASE_URL}${shot.thumb}`} alt={shot.alt} loading="lazy" className="aspect-[2/1] w-full rounded-lg border border-line object-cover hover:border-accent" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
              <button type="button" onClick={() => setPreview({ src: `${import.meta.env.BASE_URL}award-frontier-ai-2569.jpg`, alt: tr.award1Alt })} className="shrink-0 self-start sm:self-auto cursor-zoom-in">
                <img src={`${import.meta.env.BASE_URL}award-frontier-ai-2569.jpg`} alt={tr.award1Alt} width={1600} height={900} loading="lazy" className="h-auto w-48 rounded-lg border border-line hover:border-accent" />
              </button>
              <div>
                <h4 className="font-semibold"><span aria-hidden="true">🏆 </span>{tr.award1Name}</h4>
                <p className="mt-1 text-sm text-ink/70">{tr.award1Program}</p>
                <a href={AWARD_URL} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-plum">
                  {tr.viewAnnouncement}
                </a>
              </div>
            </div>
          </TimelineItem>
          <TimelineItem company="Progressive Network Consult Co., Ltd." role={tr.exp2Role} time={tr.exp2Time}>
            <BulletList items={tr.exp2Bullets} />
          </TimelineItem>
          <TimelineItem company={tr.exp3Company} role={tr.exp3Role} time={tr.exp3Time}>
            <BulletList items={tr.exp3Bullets} />
          </TimelineItem>
        </ol>
      </Section>

      {/* Projects */}
      <Section id="projects" title={tr.projectsTitle} tinted>
        <div className="grid md:grid-cols-2 gap-8">
          <FeaturedProject
            title={tr.proj1Title}
            time={tr.proj1Time}
            note={`${tr.published}: ${tr.proj1Pub.journal}`}
            link={{ href: PUBLICATION_URL, label: tr.readArticle }}
            image={`${import.meta.env.BASE_URL}publication-pm01.jpg`}
            bullets={tr.proj1Bullets}
          />
          <FeaturedProject title={tr.proj2Title} time={tr.proj2Time} image={`${import.meta.env.BASE_URL}spendlog.png`} bullets={tr.proj2Bullets} />
        </div>
        <div className="mt-12 divide-y divide-line border-y border-line">
          <ProjectRow title={tr.proj3Title} time={tr.proj3Time} bullets={tr.proj3Bullets} />
          <ProjectRow title={tr.proj4Title} time={tr.proj4Time} bullets={tr.proj4Bullets} />
          <ProjectRow title={tr.proj5Title} time={tr.proj5Time} bullets={tr.proj5Bullets} />
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title={tr.skillsTitle}>
        <dl className="divide-y divide-line border-b border-line">
          <SkillRow label={tr.frontend} items={["Angular", "TypeScript"]} />
          <SkillRow label={tr.backend} items={["Go", "Gin", "Fiber", "PHP", "REST API", "WebSocket"]} />
          <SkillRow label={tr.mobileIot} items={["Flutter (Dart)", "BLE Beacons", "ESP32"]} />
          <SkillRow label={tr.dataML} items={["Python", "Scikit-learn", "Pandas", "NumPy"]} />
          <SkillRow label={tr.dbTools} items={["PostgreSQL", "MySQL", "SQL", "Git", "Sourcetree"]} />
          <SkillRow label={tr.factLanguages} items={tr.factLangItems} />
          <SkillRow label={tr.factSoftSkills} items={tr.factSoftItems} />
        </dl>
      </Section>

      {/* Education */}
      <Section id="education" title={tr.eduTitle} tinted>
        <div className="divide-y divide-line">
          <EduRow school={tr.edu1School} program={tr.edu1Program} years={tr.edu1Years} gpa="2.94" />
          <EduRow school={tr.edu2School} program={tr.edu2Program} years={tr.edu2Years} gpa="3.45" />
        </div>
      </Section>

      {/* Sports */}
      <Section id="sports" title={tr.sportsTitle}>
        <button
          type="button"
          onClick={() => setSportsOpen(!sportsOpen)}
          aria-expanded={sportsOpen}
          aria-controls="sports-details"
          className="rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent hover:bg-mist"
        >
          {sportsOpen ? tr.hideSports : tr.showSports}
        </button>
        <div id="sports-details" hidden={!sportsOpen}>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold">{tr.highlights}</h3>
              <BulletList items={tr.highlightItems} />
            </div>
            <div>
              <h3 className="font-semibold">{tr.medals}</h3>
              <ul className="mt-3 space-y-1.5 text-ink/80">
                {tr.medalItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <h3 className="mt-8 font-semibold">{tr.achievements}</h3>
          <BulletList items={tr.achievementItems} />
        </div>
      </Section>

      {/* Contact + footer */}
      <footer className="on-plum bg-plum text-white">
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16 scroll-mt-16">
          <h2 className="text-2xl font-semibold">{tr.contactTitle}</h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-5 inline-block break-all text-xl sm:text-3xl md:text-4xl font-semibold text-lilac hover:text-white">
            {CONTACT_EMAIL}
          </a>
          <dl className="mt-10 grid sm:grid-cols-3 gap-6">
            <ContactItem label={tr.contactPhone} value="066 012 0690" href="tel:+66660120690" />
            <ContactItem label={tr.contactGitHub} value={GITHUB_URL.replace("https://", "")} href={GITHUB_URL} />
            <ContactItem label={tr.contactLocation} value={tr.contactLocationValue} />
          </dl>
        </section>
        <div className="border-t border-white/15">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-white/60 flex flex-wrap items-center justify-between gap-2">
            <p>{tr.footerCopy}</p>
            <a href="#home" className="hover:text-white">{tr.backToTop}</a>
          </div>
        </div>
      </footer>

      <Lightbox image={preview} closeLabel={tr.close} onClose={() => setPreview(null)} />
    </div>
  );
}

// Native modal dialog: Esc, focus trapping and focus return come from the browser.
function Lightbox({ image, closeLabel, onClose }: { image: { src: string; alt: string } | null; closeLabel: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (image) ref.current?.showModal();
  }, [image]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      aria-label={image?.alt}
      className="on-plum m-auto max-w-[96vw] bg-transparent p-0 backdrop:bg-ink/85"
    >
      {image && (
        <div className="flex flex-col items-end gap-3">
          <button type="button" onClick={() => ref.current?.close()} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-lilac">
            {closeLabel}
          </button>
          <img src={image.src} alt={image.alt} className="max-h-[80vh] max-w-full rounded-lg" />
        </div>
      )}
    </dialog>
  );
}

function Section({ id, title, tinted, children }: { id: string; title: string; tinted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 ${tinted ? "bg-mist" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16 grid lg:grid-cols-[13rem_1fr] gap-8 lg:gap-12">
        <h2 className="text-2xl font-semibold leading-snug lg:sticky lg:top-24 lg:self-start">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 max-w-3xl space-y-1.5 list-disc pl-5 text-[0.95rem] leading-relaxed text-ink/80 marker:text-accent">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function TimelineItem({ company, role, time, current, children }: { company: string; role: string; time: string; current?: boolean; children: ReactNode }) {
  return (
    <li className="relative pl-6 sm:pl-8">
      <span className={`absolute -left-[8px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent ${current ? "bg-accent" : "bg-white"}`} aria-hidden="true" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-semibold">{role}</h3>
        <span className="text-sm text-ink/60">{time}</span>
      </div>
      <p className="text-ink/70">{company}</p>
      {children}
    </li>
  );
}

function FeaturedProject({ title, time, bullets, note, link, image }: {
  title: string;
  time: string;
  bullets: readonly string[];
  note?: string;
  link?: { href: string; label: string };
  image: string;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-white">
      <img src={image} alt={title} className="aspect-[3/2] w-full object-cover" />
      <div className="p-6">
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
        <p className="text-sm text-ink/60">{time}</p>
        {note && <p className="mt-3 text-sm font-medium text-accent">{note}</p>}
        <BulletList items={bullets} />
        {link && (
          <a href={link.href} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-lg border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-mist">
            {link.label}
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectRow({ title, time, bullets }: { title: string; time: string; bullets: readonly string[] }) {
  return (
    <article className="py-6 grid md:grid-cols-[16rem_1fr] gap-x-8">
      <div>
        <h3 className="font-semibold leading-snug">{title}</h3>
        <p className="text-sm text-ink/60">{time}</p>
      </div>
      <BulletList items={bullets} />
    </article>
  );
}

function SkillRow({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="py-4 first:pt-0 grid sm:grid-cols-[12rem_1fr] gap-x-6 gap-y-1">
      <dt className="text-ink/60">{label}</dt>
      <dd className="font-medium">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </dd>
    </div>
  );
}

function EduRow({ school, program, years, gpa }: { school: string; program: string; years: string; gpa: string }) {
  return (
    <div className="py-6 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-lg font-semibold">{school}</h3>
        <span className="text-sm text-ink/60">{years}</span>
      </div>
      <p className="text-ink/80">{program}</p>
      <p className="mt-1 text-sm text-ink/60">GPA {gpa}</p>
    </div>
  );
}

function ContactItem({ label, value, href }: { label: string; value: string; href?: string }) {
  const external = href?.startsWith("http");
  return (
    <div className="border-t border-white/25 pt-3">
      <dt className="text-sm text-white/60">{label}</dt>
      <dd className="mt-1 break-words font-medium">
        {href ? (
          <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="hover:text-lilac">{value}</a>
        ) : value}
      </dd>
    </div>
  );
}

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.486 2 12.021c0 4.427 2.865 8.18 6.839 9.504.5.094.683-.218.683-.485 0-.24-.009-.876-.014-1.72-2.782.606-3.369-1.343-3.369-1.343-.455-1.158-1.11-1.468-1.11-1.468-.908-.622.069-.61.069-.61 1.004.071 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.833.091-.648.35-1.089.636-1.34-2.221-.253-4.555-1.114-4.555-4.957 0-1.095.39-1.99 1.03-2.692-.104-.253-.447-1.272.098-2.65 0 0 .84-.27 2.75 1.028A9.533 9.533 0 0 1 12 6.844c.85.004 1.704.115 2.502.337 1.908-1.298 2.747-1.028 2.747-1.028.547 1.378.204 2.397.1 2.65.64.702 1.028 1.597 1.028 2.692 0 3.853-2.337 4.701-4.565 4.949.36.311.68.923.68 1.86 0 1.342-.012 2.424-.012 2.754 0 .269.18.584.69.484A10.02 10.02 0 0 0 22 12.021C22 6.486 17.523 2 12 2Z" />
    </svg>
  );
}
