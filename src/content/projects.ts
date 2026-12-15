export type Project = {
  monogram: string;
  /** SVG in public/assets/logos; the monogram shows when there is none. */
  logo?: string;
  company: string;
  title: string;
  role: string;
  tags: string[];
  collab?: string;
  body: string[];
  links?: { label: string; href: string }[];
};

// Newest to oldest. Text from the v1 side-projects page.
export const projects: Project[] = [
  {
    monogram: "MB",
    logo: "/assets/logos/mercedes-benz.svg",
    company: "Mercedes-Benz AG",
    title: "Enterprise Major Incident Management",
    role: "Senior IT Service Management Process Manager",
    tags: ["ServiceNow", "Major Incident Management", "ITIL 4", "RCA", "Stakeholder Management"],
    body: [
      "As a 24×7 Manager on Duty (MoD), I coordinated the resolution of business-critical production incidents across globally distributed Mercedes-Benz applications. I facilitated incident bridges, coordinated cross-functional Development, Cloud, Infrastructure and Product teams, ensured effective stakeholder communication, and contributed to post-incident reviews and continuous service improvements to strengthen operational resilience.",
    ],
  },
  {
    monogram: "MB",
    logo: "/assets/logos/mercedes-benz.svg",
    company: "Mercedes-Benz AG",
    title: "Product Data Management (PDM) Governance",
    role: "Senior IT Service Management Process Manager",
    tags: ["ServiceNow", "ITSM", "Incident", "Change", "Problem", "ITIL 4"],
    body: [
      "Contributed to the governance and continuous improvement of the Product Data Management (PDM) ecosystem by standardizing IT Service Management processes across multiple enterprise applications. Supported the definition of operational procedures, ServiceNow governance activities and cross-functional collaboration to improve service quality, process maturity and operational consistency.",
    ],
  },
  {
    monogram: "MB",
    logo: "/assets/logos/mercedes-benz.svg",
    company: "Mercedes-Benz AG",
    title: "Build-Up of a New ITSM Team for PDM",
    role: "Senior IT Service Management Process Manager",
    collab: "with Mehmet Mert Halepli",
    tags: ["ServiceNow", "ITIL 4", "Major Incident", "Change", "Problem", "Team Build-Up"],
    body: [
      "A dedicated IT Service Management team was established for the Product Data Management (PDM) ecosystem, including some internal applications. I contributed to the design and implementation of the team's operating model, taking an active role in recruitment, onboarding and service readiness. My responsibilities included establishing governance for Major Incident, Incident, Change and Problem Management processes, ensuring consistent service delivery for globally distributed business-critical applications.",
    ],
  },
  {
    monogram: "MB",
    logo: "/assets/logos/mercedes-benz.svg",
    company: "Mercedes-Benz AG",
    title: "New Support Process of Vehicle Booking System",
    role: "Senior IT Service Management Process Manager",
    tags: ["ServiceNow", "Knowledge Management", "SLA", "KPI Reporting", "Workflow Design"],
    body: [
      "Following the migration of the Vehicle Booking System (VBS) to ServiceNow, I contributed to the design and implementation of a new enterprise support model. My responsibilities included defining service structures, designing operational workflows, developing the knowledge base, supporting recruitment and onboarding activities, and building KPI and SLA dashboards for operational reporting. The new support model improved operational visibility and enabled faster response to production issues and new releases.",
    ],
  },
  {
    monogram: "MB",
    logo: "/assets/logos/mercedes-benz.svg",
    company: "Mercedes-Benz AG",
    title: "Legacy Ticketing Tool Migration to ServiceNow",
    role: "IT Service Management Process Manager",
    tags: ["ServiceNow", "Incident Management", "Workflow Design", "L1/L2/L3 Support"],
    body: [
      "I participated in the migration of an in-house legacy ticketing solution to the ServiceNow platform, ensuring a smooth transition for business-critical applications. I contributed to redesigning incident workflows, improving L1, L2 and L3 support processes, and supporting Product Owners in adopting ServiceNow best practices to increase operational efficiency and service quality.",
    ],
  },
  {
    monogram: "IN",
    logo: "/assets/logos/ing.svg",
    company: "ING",
    title: "ServiceNow and Azure DevOps Integration",
    role: "IT Change and Problem Analyst",
    tags: ["ServiceNow", "Azure DevOps", "Demand Management", "Change Management", "KPI/KRI"],
    body: [
      "I contributed to the integration of ServiceNow and Azure DevOps to improve visibility across software delivery and IT Service Management processes. The integration enhanced KPI and KRI reporting while supporting the adoption of Demand Management within the organization. In addition to my Change Management responsibilities, I also acted as the primary contact for Demand Management activities between business and IT teams.",
    ],
  },
  {
    monogram: "IN",
    logo: "/assets/logos/ing.svg",
    company: "ING",
    title: "Change Request Gamification",
    role: "IT Change and Problem Analyst",
    tags: ["ServiceNow", "Change Management", "CAB", "Workflow Customization", "IT Risk"],
    body: [
      "To improve the quality of Change Requests reviewed during Change Advisory Board (CAB) meetings, I designed and implemented a gamification model within the ServiceNow Change Management process. Teams were evaluated using a structured scoring methodology, with monthly performance results shared across the organization. The initiative encouraged healthy competition, increased Change Request quality, strengthened governance and contributed to reducing operational risks in production environments.",
    ],
  },
  {
    monogram: "LP",
    logo: "/assets/logos/leaseplan.svg",
    company: "LeasePlan",
    title: "FleetNet Reporting Enhancement",
    role: "Software Development Intern",
    tags: ["C#", "ASP.NET", "FleetNet ERP", "Agile", "Reporting"],
    body: [
      "During my internship at LeasePlan, I completed my first software development project by implementing a reporting enhancement for FleetNet, the company's internal fleet management platform. This experience introduced me to software analysis, development practices and Agile methodologies, laying the foundation for my career in enterprise information technology.",
    ],
    links: [{ label: "Internship paper (PDF)", href: "/assets/leaseplan_intern.pdf" }],
  },
  {
    monogram: "GB",
    logo: "/assets/logos/garanti-bbva.svg",
    company: "Garanti BBVA Technology",
    title: "SesTek Improvements",
    role: "Intern",
    collab: "with İrem Dombaycı, Kübra Konya, Mert Düzgen and Oğuzhan Uz",
    tags: ["Customer Experience", "Business Analysis", "Presentation"],
    body: [
      "As part of my internship at Garanti BBVA Technology, our team analyzed customer experience and application performance for SesTek, a third-party voice technologies solution. Since direct source code access was not available, we focused on identifying improvement opportunities through user experience analysis and business evaluation. Our recommendations were presented to senior management as part of the internship program.",
    ],
    links: [{ label: "Final presentation (PDF)", href: "/assets/garantibbva_presentation.pdf" }],
  },
  {
    monogram: "YT",
    logo: "/assets/logos/ytu.svg",
    company: "Yıldız Technical University",
    title: "Academic Research",
    role: "Undergraduate Researcher",
    tags: ["Weka", "Data Mining", "Machine Learning", "Statistics"],
    body: [
      "As part of my undergraduate studies in Mathematical Engineering, I completed several research projects focusing on data mining, machine learning and advanced mathematical analysis. One of my primary studies explored the Bike Sharing Dataset using the Weka platform, where I evaluated classification, clustering and regression algorithms by comparing their performance and confusion matrices.",
      "I also conducted academic research on the Laguerre Function and the Lebesgue Integral, exploring their mathematical foundations and theoretical applications.",
    ],
    links: [
      { label: "Data mining paper (PDF)", href: "/assets/Data_Mining.pdf" },
      { label: "Bike Sharing Dataset (UCI)", href: "https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset" },
      { label: "Lebesgue Integral (PDF)", href: "/assets/lebesgue.pdf" },
      { label: "Laguerre Function (PDF)", href: "/assets/laguerre.pdf" },
    ],
  },
];
