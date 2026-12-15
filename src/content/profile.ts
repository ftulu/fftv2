export const profile = {
  name: "Fethi Fırat Tülü",
  shortName: "FFT",
  title: "Senior IT Service Management Professional",
  location: "Istanbul, Türkiye",
  timeZone: "Europe/Istanbul",
  email: "fftulu@gmail.com",
  siteUrl: "https://fftulu-digital.vercel.app",
  cvPdf: "/assets/Fethi-Firat-Tulu-CV.pdf",
  cvDownloadName: "Fethi-Firat-Tulu-CV.pdf",
  portrait: "/assets/images/fft_portrait.jpg",
  description:
    "Fethi Fırat Tülü is a Senior IT Service Management professional with enterprise experience at Mercedes-Benz and ING in ServiceNow, ITIL 4, Major Incident, Change and Problem Management.",
  education: {
    school: "Yıldız Technical University",
    url: "https://www.yildiz.edu.tr/en",
    degree: "B.Eng., Mathematical Engineering",
    year: "2020",
  },
};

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
  { id: "reading", label: "Reading & Watching" },
  { id: "off-shift", label: "Off-shift" },
] as const;
