export type Role = {
  company: string;
  /** Shown on the right of the row on hover; no card without it. */
  logo?: string;
  team: string;
  title: string;
  start: string;
  end: string;
  tech: string[];
  bullets: string[];
};

// Text from resume_fft.pdf with typos fixed.
export const roles: Role[] = [
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Software Quality & Process Engineering",
    title: "Senior IT Service Management Process Manager",
    start: "11.2023",
    end: "07.2026",
    tech: ["ServiceNow", "ITSM", "CMDB", "AKS", "Rancher", "WebSphere", "IBM DB2", "Icinga", "Azure DevOps", "GitLab", "Terraform", "ITIL4"],
    bullets: [
      "Governed enterprise-wide IT Service Management processes for globally distributed, business-critical Product Data Management (PDM) services.",
      "Led 24×7 Major Incident Management as Manager on Duty (MoD), coordinating Development, Cloud, Infrastructure, Product and vendor teams during high-priority disruptions.",
      "Standardized Incident, Change, Problem and Request Management across multiple products and support organizations.",
      "Designed and maintained ITSM workflows, approval processes, assignment models and operational procedures aligned with ITIL4.",
      "Used CMDB relationships for impact analysis and risk evaluation to raise Change Management quality.",
      "Built executive KPI reporting, governance metrics and service health dashboards.",
      "Led Root Cause Analysis after major production incidents and drove long-term corrective actions.",
      "Aligned ServiceNow processes with Kubernetes-based cloud operations together with architecture, platform engineering and DevOps teams.",
    ],
  },
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Software Quality & Process Engineering",
    title: "IT Service Management Process Manager",
    start: "04.2023",
    end: "11.2023",
    tech: ["ServiceNow", "ITSM", "Azure DevOps", "GitLab", "ITIL4"],
    bullets: [
      "Standardized enterprise ITSM processes through ServiceNow configuration and workflow optimization.",
      "Designed and documented global ITIL4 operational standards for Product Data Management services.",
      "Configured approval workflows, assignment structures and service procedures; maintained groups, roles and organizational data.",
      "Led the Target Operating Model implementation for Product Data Management services.",
      "Coordinated external support partners and internal technical teams for high-quality service delivery.",
    ],
  },
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Global Tech-Hub",
    title: "IT Service Management Specialist",
    start: "11.2021",
    end: "04.2023",
    tech: ["ServiceNow", "OpenText SMAX", "Atlassian", "ITIL4"],
    bullets: [
      "Supported enterprise ServiceNow platform operations for global business applications.",
      "Implemented and improved ITSM processes aligned with ITIL4.",
      "Optimized Incident, Change and Request Management workflows with cross-functional teams.",
      "Contributed to service automation and workflow optimization across support organizations.",
    ],
  },
  {
    company: "ING",
    logo: "/assets/logos/ing.svg",
    team: "IT Change & Problem Management",
    title: "IT Change and Problem Analyst",
    start: "09.2018",
    end: "11.2021",
    tech: ["ServiceNow", "Change Management", "IRM", "CMDB", "JavaScript", "Azure DevOps", "SOX", "COBIT"],
    bullets: [
      "Configured and customized ServiceNow ITSM and Integrated Risk Management (IRM) modules for enterprise IT governance.",
      "Designed Change, Problem, Demand and Request workflows; customized forms and UI with JavaScript.",
      "Led Change Advisory Board (CAB) meetings and managed Release and Freeze Calendars.",
      "Supported internal and external SOX and COBIT audits.",
      "Built reports and dashboards on ServiceNow data for management visibility.",
      "Consulted development teams on ServiceNow and Azure DevOps usage.",
    ],
  },
  {
    company: "LeasePlan · Gtech · Cimri.com · Garanti BBVA Technology",
    team: "Internships",
    title: "Software, BI and QA internships",
    // exact dates not in the CV; without a start, only `end` is shown
    start: "",
    end: "Early career",
    tech: ["C#", "ASP.NET", "Business Intelligence", "QA", "Agile"],
    bullets: [
      "Internships and early roles during university introduced me to software development, business intelligence, enterprise applications, quality assurance and Agile ways of working.",
    ],
  },
];
