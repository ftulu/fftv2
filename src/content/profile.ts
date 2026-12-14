export const profile = {
  name: "Fethi Fırat Tülü",
  shortName: "FFT",
  title: "Senior IT Service Management Professional",
  location: "Istanbul, Türkiye",
  timeZone: "Europe/Istanbul",
  email: "fftulu@gmail.com",
  siteUrl: "https://fftulu-digital.vercel.app",
  cvPdf: "/assets/resume_fft.pdf",
  cvDownloadName: "Fethi-Firat-Tulu-CV.pdf",
  portrait: "/assets/images/fft_pic.jpg",
  summary:
    "I design, govern and run IT Service Management for business-critical services. Eight years across Mercedes-Benz and ING in ServiceNow, ITIL4, Major Incident, Change and Problem Management.",
  description:
    "Fethi Fırat Tülü is a Senior IT Service Management professional with enterprise experience at Mercedes-Benz and ING in ServiceNow, ITIL4, Major Incident, Change and Problem Management.",
  education: {
    school: "Yıldız Technical University",
    url: "https://www.yildiz.edu.tr/en",
    degree: "B.Eng., Mathematical Engineering",
    year: "2020",
  },
};

export const kpis = [
  { value: 8, suffix: "+", label: "years in enterprise IT" },
  { value: 2, suffix: "", label: "global orgs · Mercedes-Benz, ING" },
  { value: 24, suffix: "×7", label: "Major Incident Manager on Duty" },
  { value: 4, suffix: "", label: "certifications" },
];

export const certifications = [
  "ITIL4 Managing Professional · CDS",
  "ITIL4 Foundation",
  "IIBA · CBAP",
  "ISTQB Foundation Level",
];

export const languages = [
  { name: "English", level: "C1" },
  { name: "German", level: "A2" },
  { name: "Turkish", level: "Native" },
];

export type Social = { label: string; href: string; icon: string };

export const socials: Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fftulu/", icon: "/assets/icons/linkedin.svg" },
  { label: "Email", href: "mailto:fftulu@gmail.com", icon: "/assets/icons/mail.svg" },
  { label: "X (Twitter)", href: "https://twitter.com/fftulu", icon: "/assets/icons/twitter.svg" },
  { label: "Instagram", href: "https://www.instagram.com/fftulu/", icon: "/assets/icons/instagram.svg" },
  { label: "Facebook", href: "https://www.facebook.com/fftulu/", icon: "/assets/icons/facebook.svg" },
  { label: "Steam", href: "https://steamcommunity.com/id/fftulu", icon: "/assets/icons/steam.svg" },
];

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Toolkit" },
  { id: "about", label: "About" },
  { id: "reading", label: "Reading & Watching" },
  { id: "off-shift", label: "Off-shift" },
  { id: "activity", label: "Activity" },
] as const;

export const toolkit: { key: string; values: string[] }[] = [
  { key: "itsm", values: ["ServiceNow (ITSM, CMDB, IRM)", "Smax", "CISM"] },
  { key: "frameworks", values: ["ITIL4", "SOX", "COBIT"] },
  { key: "devops", values: ["Azure DevOps", "GitLab", "Terraform", "Atlassian"] },
  { key: "platform", values: ["AKS", "Rancher", "WebSphere", "IBM DB2", "Icinga"] },
  { key: "code", values: ["JavaScript", "HTML", "CSS", "C#", "ASP.NET"] },
  { key: "analysis", values: ["KPI/SLA dashboards", "RCA", "Weka"] },
  { key: "languages", values: languages.map((l) => `${l.name} ${l.level}`) },
];
