export const PROFILE = {
  name: 'Arjun N',
  headline:
    'Senior Analyst @ Accenture',
  subHeadline: 'AI Application Engineer | SAP BTP Developer | Generative AI Developer',
  location: 'Chennai, Tamil Nadu, India',
  photo: '${import.meta.env.BASE_URL}assets/your-photo.jpg',
  email: 'arjun.n.social.media@gmail.com',
  linkedin: 'https://www.linkedin.com/in/n-arjun/',
  github: 'https://github.com/iam-arjunn',
  portfolioUrl: 'https://arjun-n.netlify.app/',
  instagram: 'https://www.instagram.com/',
  about:
    'I build enterprise cloud applications and agentic AI solutions that solve real operational bottlenecks. Currently working as a Packaged App Development Senior Analyst at Accenture, I specialize in designing and extending scalable enterprise applications on SAP Business Technology Platform (SAP BTP) alongside modern Generative AI workflows. Over the past two years across Accenture and Deloitte, I have delivered full-stack enterprise solutions, SAP integrations, and AI-driven automations.',
};

// No descriptions or tags in Experience (clean timeline view with logo slots)
export const EXPERIENCE = [
  {
    company: 'Accenture',
    logo: '${import.meta.env.BASE_URL}assets/accenture.png', // Add your accenture-logo.png to public${import.meta.env.BASE_URL}assets/
    location: 'Chennai, Tamil Nadu, India · Hybrid',
    duration: 'Oct 2026 - Present',
    roles: [
      {
        title: 'Packaged App Development Senior Analyst',
        type: 'Full-time',
        period: 'Oct 2026 - Present',
      },
    ],
  },
  {
    company: 'Deloitte',
    logo: '${import.meta.env.BASE_URL}assets/deloitte.png',
    location: 'Coimbatore, Tamil Nadu, India · On-site',
    duration: '2 yrs 3 mos',
    roles: [
      {
        title: 'Analyst',
        type: 'Full-time',
        period: 'Jan 2025 - Sep 2026 · 1 yr 9 mos',
      },
      {
        title: 'Intern',
        type: 'Internship',
        period: 'Jul 2024 - Jan 2025 · 7 mos',
      },
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'PSG College of Technology',
    logo: '${import.meta.env.BASE_URL}assets/psg-college-logo.jpg',
    location: 'Coimbatore, Tamil Nadu, India',
    degree: 'Bachelor of Engineering – BE, Production',
    period: '2020 – 2024',
    grade: 'CGPA: 9.30',
  },
];

// Certifications with photo support (place badge/certificate images in public${import.meta.env.BASE_URL}assets/)
export const CERTIFICATIONS = [
  {
    title: 'SAP Certified – Joule Studio Developer',
    issuer: 'SAP',
    date: 'Nov 2026',
    image: '${import.meta.env.BASE_URL}assets/cert-joule.jpg',
    credentialUrl: 'https://www.credly.com/badges/53697ba4-f363-4fff-8efd-da7e176577d3/public_url',
  },
  {
    title: 'SAP Certified – Back-End Developer – SAP Cloud Application Programming Model',
    issuer: 'SAP',
    date: 'Jul 2026',
    image: '${import.meta.env.BASE_URL}assets/cert-cap.jpg',
    credentialUrl: 'https://www.credly.com/badges/a2af913e-3f61-477a-bf0b-c5423cd973bd/public_url',
  },
  {
    title: 'SAP Certified – SAP Generative AI Developer',
    issuer: 'SAP',
    date: 'May 2026',
    image: '${import.meta.env.BASE_URL}assets/cert-genai.jpg',
    credentialUrl: 'https://www.credly.com/badges/820e61e8-e1e0-4716-b238-75d9b7e2af35/public_url',
  },
  {
    title: 'Google Certified Partner Specialist – Gemini Enterprise Agent Development',
    issuer: 'Google',
    date: '2026',
    image: '${import.meta.env.BASE_URL}assets/cert-gemini.jpg',
    credentialUrl: 'https://www.credly.com/badges/b0bc86b9-200b-4049-b190-02ccc2143bfb/public_url',
  },
];

// Skills: card front shows logo + name, hover flips/overlays the related certification + "Show Credential" button
export const SKILLS = [
  {
    name: 'SAP BTP',
    logo: '${import.meta.env.BASE_URL}assets/sap.png',
    certification: 'SAP BTP Training – From Basics to Advanced [Hands-on]',
    credentialUrl: 'https://www.udemy.com/certificate/UC-435b65b0-c8f8-4f38-a85b-be2db32372f3/',
  },
  {
    name: 'Artificial Intelligence',
    logo: '${import.meta.env.BASE_URL}assets/ai.png',
    certification: 'Introduction to Artificial Neural Network and Deep Learning',
    credentialUrl: 'https://www.udemy.com/certificate/UC-b9692f36-9123-410a-9bf3-7c9d765c6a41/',
  },
  {
    name: 'Python',
    logo: '${import.meta.env.BASE_URL}assets/python.png',
    certification: 'Object Oriented Programming using Python + Pycharm Hands-on',
    credentialUrl: 'https://www.udemy.com/certificate/UC-d0f8d80a-d73d-43eb-b762-a7c3930f855a/',
  },
  {
    name: 'JavaScript',
    logo: '${import.meta.env.BASE_URL}assets/javascript.png',
    certification: 'Object-Oriented Programming in JavaScript',
    credentialUrl: 'https://www.udemy.com/certificate/UC-1e130944-1653-4ce7-963a-631e3bb96c6d/',
  },
  {
    name: 'FastAPI',
    logo: '${import.meta.env.BASE_URL}assets/fastapi.png',
    certification: 'Understanding APIs and RESTful APIs Crash Course',
    credentialUrl: 'https://www.udemy.com/certificate/UC-889bc7e2-603b-4025-9382-1f69b2488ac4/',
  },
  {
    name: 'SAP UI5',
    logo: '${import.meta.env.BASE_URL}assets/sap-ui5.png',
    certification: 'Developing SAP UI5 apps using Fiori Elements (WebIDE & SBAS)',
    credentialUrl: 'https://www.udemy.com/certificate/UC-1b092038-bafb-4f1d-ad6b-9e7a86251864/',
  },
  {
    name: 'SAP Build Process Automation',
    logo: '${import.meta.env.BASE_URL}assets/sap.png',
    certification: 'Learn SAP BTP Workflow with SAP Build Apps [Hands-On]',
    credentialUrl: 'https://www.udemy.com/certificate/UC-de9d8d3b-105f-45ba-bb19-d26e0c7d54e3/',
  },
  {
    name: 'Java',
    logo: '${import.meta.env.BASE_URL}assets/java.png',
    certification: 'Java Basics',
    credentialUrl: 'https://www.hackerrank.com/certificates/fed25eb376c6',
  },
  {
    name: 'SQL',
    logo: '${import.meta.env.BASE_URL}assets/sql.png',
    certification: 'SQL Programming Basics',
    credentialUrl: 'https://www.udemy.com/certificate/UC-fde3c8a0-16e9-45c4-8ade-f014007363ea/',
  },
  {
    name: 'DevOps',
    logo: '${import.meta.env.BASE_URL}assets/devops.png',
    certification: 'DevOps, CI/CD(Continuous Integration/Delivery) for Beginners',
    credentialUrl: 'https://www.udemy.com/certificate/UC-407db0d9-03d3-4599-931c-7c4ba416dbed/',
  }
];

// Flexible Awards: supports 1 photo (centered) or up to 4 photos (2x2 grid) per award card
// Removed "AI Expert" and "Special Contribution" awards as requested
export const AWARDS = [
  {
    title: 'Proficiency Award',
    issuer: 'Issued by the Department of Production Engineering',
    description:
      'Honored for academic performance, securing 2nd place in the 4th semester, 3rd place in the 5th semester, and 1st place in the 6th and 7th semesters.',
    images: [
      '${import.meta.env.BASE_URL}assets/psg-award-1.png',
      '${import.meta.env.BASE_URL}assets/psg-award-2.png',
      '${import.meta.env.BASE_URL}assets/psg-award-3.png',
      '${import.meta.env.BASE_URL}assets/psg-award-4.png',
    ],
  },
  {
    title: 'Live the Dot - Commitment to Talent',
    issuer: 'Issued by Deloitte · Sept 2025',
    description:
      'Awarded in recognition of outstanding contribution and demonstrating the value of Commitment to Talent.',
    images: [
      '${import.meta.env.BASE_URL}assets/dot-of-frame.jpg', // Single photo example — add your image in public${import.meta.env.BASE_URL}assets/
    ],
  },
  {
    title: 'Rising Star Award – T&T',
    issuer: 'Issued by Deloitte · June 2026',
    description:
      'Awarded in recognition of outstanding performance and exceptional contributions during my initial tenure at Deloitte. Recognized for demonstrating strong ownership, high-quality delivery, and a commitment to excellence.',
    images: [
      '${import.meta.env.BASE_URL}assets/rising-star.jpg', // Single photo example — add your image in public${import.meta.env.BASE_URL}assets/
    ],
  },
];
