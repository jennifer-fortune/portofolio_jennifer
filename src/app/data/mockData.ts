export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  demoUrl: string;
  githubUrl: string;
}

export interface Skill {
  name: string;
  level: string;
  percentage: number;
}

export interface SkillGroup {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
}

export interface Testimony {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  stars: number;
  quote: string;
}

// 1. Projects Data
const projects: Project[] = [
  {
    id: 1,
    title: "Project Backend",
    category: "Web Development",
    description:
      "Backend project yang saya buat menggunakan Node.js dan Express.js, dengan database MySQL. Proyek ini mencakup fitur-fitur seperti autentikasi pengguna, manajemen data, dan integrasi API.",
    tech: ["Express.js", "MySQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/jennifer-fortune/portofolio",
  },
];

// 2. Skills Data
const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    icon: "🌐",
    skills: [
      {
        name: "HTML5 / CSS3",
        level: "Advanced",
        percentage: 90,
      },
      {
        name: "JavaScript (ES6+)",
        level: "Advanced",
        percentage: 95,
      },
      {
        name: "React.js",
        level: "Intermediate",
        percentage: 85,
      },
      {
        name: "Next.js (App Router)",
        level: "Intermediate",
        percentage: 80,
      },
      {
        name: "Tailwind CSS",
        level: "Intermediate",
        percentage: 80,
      },
    ],
  },
  {
    title: "Backend & Database",
    icon: "⚙️",
    skills: [
      {
        name: "Node.js",
        level: "Advanced",
        percentage: 90,
      },
      {
        name: "Express.js",
        level: "Intermediate",
        percentage: 89,
      },
      {
        name: "MySQL",
        level: "Advanced",
        percentage: 90,
      },
      {
        name: "RESTful API Development",
        level: "Intermediate",
        percentage: 80,
      },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "🛠️",
    skills: [
      {
        name: "Git & GitHub",
        level: "Advanced",
        percentage: 90,
      },
      {
        name: "Figma (UI/UX)",
        level: "Advanced",
        percentage: 95,
      },
      {
        name: "Postman",
        level: "Advanced",
        percentage: 90,
      },
      {
        name: "VS Code",
        level: "Advanced",
        percentage: 95,
      },
    ],
  },
];

// 3. Certificate Data
const certificates: Certificate[] = [
  {
    id: 1,
    title: "National Finalist at FIKSI 2025",
    issuer: "Kementrian Pendidikan Dasar dan Menengah Republik Indonesia",
    date: "Oktober 2025",
    credentialId: "30446/PPN/DIKMEN/2025",
    verificationUrl:
      "https://www.linkedin.com/in/jennifer-fortune-filemon/",
  },
  {
    id: 2,
    title: "Certified Digital Officer with AI",
    issuer: "PT Telkom Prima Cipta",
    date: "December 2025",
    credentialId: "D2500762",
    verificationUrl:
      "https://www.linkedin.com/in/jennifer-fortune-filemon/",
  },
  {
    id: 3,
    title: "Belajar AI Dasar",
    issuer: "Dicoding Indonesia",
    date: "December 2025",
    credentialId: "DICODING-6RPNG5J48Z2M",
    verificationUrl:
      "https://www.dicoding.com/certificates/6RPNG5J48Z2M",
  },
  {
    id: 4,
    title: "Introduction to  Financial Literacy",
    issuer: "Dicoding Indonesia",
    date: "December 2025",
    credentialId: "DICODING-53XEK7GJKXRN",
    verificationUrl:
      "https://www.dicoding.com/certificates/53XEK7GJKXRN",
  },
];

// 4. Testimony Data
const testimony: Testimony[] = [
  {
    id: 1,
    name: "Pak Farid",
    role: "Kepala Prodi Jurusan RPL",
    company: "SMK Telkom Makassar",
    avatar: "👨‍🏫",
    stars: 5,
    quote:
      "Jennifer adalah seorang pelajar yang sangat berdedikasi dan memiliki kemampuan teknis yang luar biasa. Dia selalu bersemangat untuk belajar hal-hal baru dan mampu menyelesaikan proyek-proyeknya dengan sangat baik.",
  },
  {
    id: 2,
    name: "Kaysia",
    role: "Teman",
    company: "XII RPL 2",
    avatar: "👩‍💻",
    stars: 4,
    quote:
      "Jennifer adalah teman yang sangat membantu dan selalu siap untuk berkolaborasi. Dia memiliki kemampuan teknis yang baik dan selalu berusaha untuk meningkatkan dirinya.",
  },
  {
    id: 3,
    name: "Alif",
    role: "Guru Produktif Web & Mobile",
    company: "SMK Telkom Makassar",
    avatar: "👨‍🏫",
    stars: 5,
    quote:
      "Pemahaman Jennifer terhadap konsep pemrograman sangat baik. Dia selalu siap untuk membantu teman-temannya dan memiliki kemampuan untuk menyelesaikan masalah dengan kreatif.",
  },
];

// Simulasi delay loading
const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Get Projects
export async function getProjects(): Promise<Project[]> {
  await delay(1200);
  return projects;
}

// Get Skills
export async function getSkills(): Promise<SkillGroup[]> {
  await delay(1000);
  return skillGroups;
}

// Get Certificates
export async function getCertificates(): Promise<Certificate[]> {
  await delay(1200);
  return certificates;
}

// Get Testimony
export async function getTestimony(): Promise<Testimony[]> {
  await delay(800);
  return testimony;
}