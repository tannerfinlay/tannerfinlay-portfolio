export interface Experience {
  name: string;
  position: string;
  dates: { start: string; end?: string };
  description: string;
  stack: string;
}

export const EXPERIENCE: Experience[] = [
  {
    name: "Raytheon",
    position: "Frontend Software Engineer II",
    dates: { start: "Oct 2025" },
    description:
      "Frontend development for internal and customer-facing applications. Work includes shared component libraries, geospatial visualization, AI chat interfaces, accessibility, and application modernization.",
    stack:
      "Angular, TypeScript, RxJS, CesiumJS, Node.js, Express.js, Jest, Docker",
  },
  {
    name: "J.B. Hunt",
    position: "Software Engineer I",
    dates: { start: "Jan 2024", end: "Oct 2025" },
    description:
      "Full stack development for enterprise logistics applications. Work included dashboards and charts, REST microservices, a shared design system, and end-to-end testing.",
    stack: "Angular, TypeScript, NgRx, Java, Spring Boot, MySQL, Cypress",
  },
  {
    name: "J.B. Hunt",
    position: "Software Engineering Intern",
    dates: { start: "May 2023", end: "Jan 2024" },
    description:
      "Frontend development for customer-facing shipping applications, including web forms, bug fixes, and security updates.",
    stack: "Angular, TypeScript",
  },
  {
    name: "Auburn University",
    position: "Undergraduate Research Assistant",
    dates: { start: "Jan 2022", end: "Jan 2023" },
    description:
      "Physics research in Python, including X-ray spectra modeling and analysis of NASA telescope data for signs of exoplanets.",
    stack: "Python, Lightkurve",
  },
];
