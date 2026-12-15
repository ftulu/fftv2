export type Role = {
  company: string;
  /** Shown on the right of the row on hover; no card without it. */
  logo?: string;
  team?: string;
  title: string;
  start: string;
  end: string;
  tech: string[];
  /** Empty: the row does not open. */
  bullets: string[];
};

// Same text as the CV PDF, except the internships row.
export const roles: Role[] = [
  {
    company: "Intertech",
    logo: "/assets/logos/intertech.svg",
    title: "IT Process Design and Management Expert II",
    start: "11.2026",
    end: "Present",
    tech: [],
    bullets: [],
  },
  {
    company: "Republic of Turkey Ministry of Justice",
    logo: "/assets/logos/adalet-bakanligi.svg",
    team: "Independent Work",
    title: "Information Technology Expert",
    start: "10.2026",
    end: "Present",
    tech: [],
    bullets: ["Providing independent expert testimony and technical analysis for complex legal disputes."],
  },
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Software Quality & Process Engineering",
    title: "Senior IT Service Management Process Manager",
    start: "11.2023",
    end: "07.2026",
    tech: ["ServiceNow", "ITSM", "CMDB", "KPI Dashboards", "AKS", "Rancher", "IBM WebSphere", "Icinga", "Grafana", "Azure DevOps", "GitLab", "Terraform", "ITIL 4", "Major Incident Management", "RCA"],
    bullets: [
      "Led around 20 major incidents as 24×7 Manager on Duty (MoD), coordinating Development, Cloud, Infrastructure, Product and Vendor teams through high-priority service disruptions.",
      "Governed enterprise-wide IT Service Management processes for 5+ globally distributed, business-critical Product Data Management (PDM) services.",
      "Standardized Incident, Change, Problem and Request Management across multiple products and 5+ support organizations, strengthening enterprise IT governance.",
      "Led Root Cause Analysis (RCA) after major production incidents and coordinated long-term corrective actions to prevent recurrence.",
      "Designed, optimized and maintained ITSM workflows, approval processes, assignment models and operational procedures in line with ITIL 4 best practices.",
      "Developed executive KPI reports, governance metrics and service health dashboards for management and stakeholders.",
      "Assessed change impact and risk through CMDB relationships, improving Change Management quality and operational decision-making.",
      "Kept technical and business stakeholders aligned during critical incidents and service recovery through clear cross-functional communication.",
      "Defined governance standards, operational documentation and process improvements for consistent service and platform quality.",
      "Aligned ServiceNow processes with operational execution in Kubernetes-based enterprise cloud environments.",
      "Partnered with global architecture, platform engineering and DevOps teams to raise operational stability and service maturity.",
      "Identified automation opportunities and eliminated operational inefficiencies as part of continuous process optimization.",
    ],
  },
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Software Quality & Process Engineering",
    title: "IT Service Management Process Manager",
    start: "04.2023",
    end: "11.2023",
    tech: ["ServiceNow", "ITSM", "Workflow Configuration", "Azure DevOps", "GitLab", "ITIL 4", "Target Operating Model", "Vendor Coordination", "Process Standardization"],
    bullets: [
      "Led Target Operating Model (TOM) implementation initiatives for Product Data Management services.",
      "Designed and documented global ITIL 4 operational standards for Product Data Management services.",
      "Standardized enterprise ITSM processes through ServiceNow platform configuration and workflow optimization.",
      "Implemented governance models that made Incident, Change, Problem and Request Management more consistent.",
      "Configured approval workflows, assignment structures and service procedures in ServiceNow.",
      "Administered organizational structures, user groups, roles and operational configurations on the ServiceNow platform.",
      "Coordinated 5+ external support partners and internal technical teams to ensure high-quality service delivery.",
      "Improved operational efficiency with Development, Infrastructure and Product teams through process standardization.",
    ],
  },
  {
    company: "Mercedes-Benz AG",
    logo: "/assets/logos/mercedes-benz.svg",
    team: "Global Tech-Hub",
    title: "IT Service Management Specialist",
    start: "11.2021",
    end: "04.2023",
    tech: ["ServiceNow", "OpenText SMAX", "Jira", "Confluence", "ITIL 4", "Service Automation", "Operational Excellence"],
    bullets: [
      "Optimized Incident, Change and Request Management workflows with cross-functional teams.",
      "Helped implement and continuously improve ITSM processes aligned with ITIL 4.",
      "Configured the ServiceNow platform and enhanced operational processes.",
      "Delivered service automation and workflow improvements across multiple support organizations.",
      "Supported enterprise ServiceNow platform operations for global business applications.",
      "Strengthened operational excellence and service quality through governance initiatives.",
    ],
  },
  {
    company: "ING",
    logo: "/assets/logos/ing.svg",
    team: "IT Change & Problem Management",
    title: "IT Change and Problem Analyst",
    start: "09.2018",
    end: "11.2021",
    tech: ["ServiceNow", "ITSM", "Change Management", "Problem Management", "CMDB", "IRM", "JavaScript", "HTML", "CSS", "Azure DevOps", "CAB", "ITGC", "SOX", "COBIT 2019", "ITIL v3"],
    bullets: [
      "Led Change Advisory Board (CAB) meetings, reviewing 100+ production changes a month, coordinating technical stakeholders and ensuring governance compliance.",
      "Configured and customized ServiceNow ITSM and Integrated Risk Management (IRM) modules to support enterprise IT governance.",
      "Designed and optimized Change, Problem, Demand and Request workflows, improving process efficiency and governance compliance.",
      "Implemented approval workflows, assignment rules, notification mechanisms and process automation for enterprise Change Management.",
      "Customized ServiceNow forms, workflows and user interface components using platform configuration and JavaScript.",
      "Managed enterprise Release and Freeze Calendars, minimizing production risk during critical business periods.",
      "Supported annual internal and external IT governance audits, including SOX and COBIT compliance activities.",
      "Built operational reports and dashboards on ServiceNow data relationships, improving management visibility and decision-making.",
      "Analysed business requirements with development teams and translated them into scalable ServiceNow solutions.",
      "Advised development teams on using ServiceNow and Azure DevOps.",
      "Delivered workflow improvements, platform enhancements and user adoption initiatives across multiple IT departments.",
      "Identified operational bottlenecks and recommended automation opportunities as part of continuous service improvement.",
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
