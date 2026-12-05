import uidesign from "@/public/uidesign.webp";
import makanyuk from "@/public/makanyuk.png";
import quranapp from "@/public/quranapp.png";
import otherproject from "@/public/otherproject.png";
import supercampkedokteran from "@/public/supercampkedokteran.png";
import radianedu from "@/public/radianedu.png";
import newsradianpr from "@/public/newsradianpr.png";
import jobradian from "@/public/jobradianpr.png";
import educheckradian from "@/public/educheckradian.png";
import privatbahasa from "@/public/privatbahasa.png";
import invoiceradian from "@/public/invoiceradian.png";

export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Experience", hash: "#experience" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Contact", hash: "#contact" },
] as const;

export const educationData = [
  {
    degree: "Master of Information Technology (M.Eng.)",
    institution: "Universitas Gadjah Mada",
    location: "Sleman, D.I. Yogyakarta",
    date: "Aug 2024 – Oct 2026",
    detailLabel: "Master’s thesis",
    detail:
      "MTSU: A Multi-Task Learning Approach Based on Swin-UNETR for Automated Lung Cancer Volume Measurement.",
  },
  {
    degree: "Bachelor of Information Technology (S.Kom.)",
    institution: "Universitas Muhammadiyah Yogyakarta",
    location: "Bantul, D.I. Yogyakarta",
    date: "Sep 2019 – Jul 2023",
    detailLabel: "Undergraduate thesis",
    detail:
      "Website-Based Official Travel Order System (E-SPPD) Using Laravel and Vue.js.",
  },
] as const;

export const workExperienceData = [
  {
    role: "Freelance Assistant AI Researcher",
    organization: "Freelance",
    location: "Research collaboration",
    date: "Oct 2026 – Present",
    current: true,
    description:
      "Contribute to Computer Vision research for medical image processing, implement and evaluate Vision Transformer-based Deep Learning models, and analyze experimental results using relevant evaluation metrics.",
    tags: ["Computer Vision", "PyTorch", "MONAI", "Vision Transformer"],
  },
  {
    role: "Web Developer · Contract",
    organization: "Radian Edu Solution",
    location: "Sleman, D.I. Yogyakarta",
    date: "Sep 2023 – Aug 2024",
    current: false,
    description:
      "Improved website SEO performance and search rankings, developed an invoice management application, built Career and Blog & News features, and maintained web systems using Monolith architecture, RESTful APIs, and WordPress.",
    tags: ["Laravel", "Vue.js", "RESTful API", "WordPress", "SEO"],
  },
  {
    role: "Web Developer Intern",
    organization: "PT Global Intermedia Nusantara",
    location: "Yogyakarta",
    date: "May 2022 – Aug 2022",
    current: false,
    description:
      "Developed RESTful APIs using Laravel and PostgreSQL, deployed applications to Linux servers, and contributed to website, mobile application, and KIOSK interface design.",
    tags: ["Laravel", "PostgreSQL", "Linux", "UI Design"],
  },
] as const;

export const publicationData = {
  title:
    "Integrated 3D Lung Cancer Analysis with Evaluation of ViT-Based Architectures for Segmentation",
  conference:
    "Proceedings of the 5th International Conference on Intelligent Cybernetics Technology & Applications (ICICyTA 2025).",
  date: "Presented 17–19 Dec 2025 · Published 2026",
  publisher: "IEEE Xplore Digital Library",
  doi: "10.1109/ICICyTA68677.2025.11362640",
} as const;

export const projectsData = [
  {
    title: "Invoice & Receipt Radian",
    description:
      "A web platform for managing finance and generating invoices and receipts for customers.",
    tags: ["Laravel", "Tailwind CSS", "Figma"],
    url: "https://invoice.radianpriority.com/",
    imageUrl: invoiceradian,
    category: "Web Development",
    featured: true,
  },
  {
    title: "Educheck Radian",
    description:
      "A learning progress platform that helps students monitor their academic development and review progress over time.",
    tags: ["Laravel", "Tailwind CSS", "JavaScript", "Figma"],
    url: "https://educheck.radianpriority.com/",
    imageUrl: educheckradian,
    category: "Web Development",
    featured: true,
  },
  {
    title: "Makan Yuk Website",
    description:
      "A restaurant dine-in web application that uses a local API to manage orders and reservations.",
    tags: ["Vue.js", "Vite", "Bootstrap", "API"],
    url: "https://github.com/ffadelm/MakanYuk",
    imageUrl: makanyuk,
    category: "Web Development",
    featured: true,
  },
  {
    title: "Al-Qur'an Web",
    description:
      "A web app for accessing Qur'an verses and translations through a simple, user-friendly reading experience.",
    tags: ["Vue.js", "Vite", "Bootstrap", "Public API"],
    url: "https://al-qurans.netlify.app/",
    imageUrl: quranapp,
    category: "Web Development",
    featured: true,
  },
  {
    title: "Radian Priority News",
    description:
      "A collaborative project where I contributed to news features, from dashboard management to public news presentation.",
    tags: ["Laravel", "Tailwind CSS", "JavaScript"],
    url: "https://radianpriority.com/news",
    imageUrl: newsradianpr,
    category: "Web Development",
    featured: true,
  },
  {
    title: "UI Design",
    description:
      "A collection of interface concepts for mobile applications and websites. More design work is available on Instagram.",
    tags: ["Figma", "Canva", "Adobe XD"],
    url: "https://www.instagram.com/ffadelm_/",
    imageUrl: uidesign,
    category: "UI/UX Design",
    featured: true,
  },
  {
    title: "Job Portal Radian",
    description:
      "A recruitment platform designed to support job applications and career opportunities for employers and candidates.",
    tags: ["Laravel", "Tailwind CSS", "JavaScript", "Figma"],
    url: "https://radianpriority.com/karir",
    imageUrl: jobradian,
    category: "Web Development",
    featured: false,
  },
  {
    title: "Radian Edu Website",
    description:
      "A collaborative website project where I contributed to SEO optimization and ongoing website maintenance.",
    tags: ["WordPress", "Elementor", "SEO", "LiteSpeed"],
    url: "https://radianedu.com/",
    imageUrl: radianedu,
    category: "Web Development",
    featured: false,
  },
  {
    title: "Supercamp Kedokteran",
    description:
      "A collaborative education website project focused on SEO optimization and website maintenance.",
    tags: ["WordPress", "Elementor", "Google Tag Manager", "LiteSpeed"],
    url: "https://supercampkedokteran.com/",
    imageUrl: supercampkedokteran,
    category: "Web Development",
    featured: false,
  },
  {
    title: "Private Bahasa by Radian",
    description:
      "A promotional website for language tutoring services, helping visitors explore learning programs and courses.",
    tags: ["WordPress", "Elementor", "Swiper", "Figma"],
    url: "https://privatbahasa.radianpriority.com/",
    imageUrl: privatbahasa,
    category: "Web Development",
    featured: false,
  },
  {
    title: "Other Projects",
    description:
      "Explore additional experiments and projects in my GitHub repositories, covering different tools and technologies.",
    tags: ["Laravel", "Vue.js", "Tailwind CSS", "Other tools"],
    url: "https://github.com/ffadelm",
    imageUrl: otherproject,
    category: "Other",
    featured: false,
  },
] as const;

export const skillGroups = [
  {
    category: "Software Development",
    description: "Building and maintaining web applications and services.",
    skills: ["Laravel", "Vue.js", "RESTful API", "Web Development", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Artificial Intelligence",
    description: "Developing and evaluating deep learning and computer vision models.",
    skills: ["TensorFlow", "PyTorch", "Transformers", "MONAI", "Computer Vision", "Image Processing", "Deep Learning"],
  },
  {
    category: "Data & Database",
    description: "Working with data analysis and relational database systems.",
    skills: ["MySQL", "PostgreSQL", "Data Analytics"],
  },
  {
    category: "UI/UX Design",
    description: "Designing interfaces and user experiences.",
    skills: ["Figma"],
  },
] as const;
