import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Ritwik", // [cite: 1]
  lastName: "Konwar", // [cite: 1]
  name: `Ritwik Konwar`, // [cite: 1]
  role: "Backend Developer",
  avatar: "/images/avatar.jpeg",
  email: "ritwikkonwar.99@gmail.com", // 
  location: "Asia/Kolkata", // Based on Guwahati, Assam 
  languages: ["English", "Hindi", "French","Assamese"], // Please verify and update these languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Tech Updates</>,
  description: <>A newsletter on backend development, Java, Python, and system design.</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/rickknwr", // Please update this link
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ritwik-konwar-0b95a5364/", // Please update this link
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`, // 
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Backend Developer Portfolio`,
  description: `Portfolio website showcasing my work in backend development, Java, and Python.`,
  headline: <>Engineering efficient and scalable backend systems</>,
  featured: {
    display: false, // Can be enabled when you have a featured project
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Featured Project</strong>
      </Row>
    ),
    href: "/work/featured-project-link",
  },
  subline: (
    <>
      I'm Ritwik, a Backend Developer specializing in Java and Python, building robust, data-driven applications and solving complex problems with clean code.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`, // [cite: 1]
  description: `Meet ${person.name}, a ${person.role} from Guwahati, India, specializing in backend systems.`, // [cite: 1, 4]
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // Enable this if you use a scheduling link like cal.com
    link: "https://cal.com/your-username",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Ritwik is a Bhubaneswar-based B.Tech student  with a strong passion for backend development. His focus is on transforming complex requirements into efficient, scalable, and maintainable server-side solutions using Java and Python. His work explores data management, system automation, and the intersection of hardware and software.
      </>
    ),
  },
  work: {
    display: true,
    title: "Projects & Experience",
    experiences: [
      {
        company: "Arduino Project Expo",
        timeframe: "2024", // 
        role: "Project Lead & Developer",
        achievements: [
          <>
            Engineered an automated RFID-based attendance system using Arduino to streamline data collection and management.
          </>,
          <>
            Implemented real-time data logging to an Excel spreadsheet via serial communication, enhancing data accuracy and record-keeping.
          </>,
        ],
        images: [],
      },
      {
        company: "GenZ EducateWing", // 
        timeframe: "2024", // 
        role: "Web Development Intern", // 
        achievements: [
          <>
            Completed an AICTE-approved internship, gaining hands-on experience in both foundational and advanced web development principles.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Kalinga Institute of Industrial Technology", // 
        description: <>Pursuing a Bachelor of Technology (B.Tech). (2023-2027) </>,
      },
      {
        name: "Sai RNS, Guwahati", // 
        description: <>Completed Higher Secondary Education (XI-XII). (2021-2023) </>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Backend Development",
        description: (
          <>Proficient in building server-side logic and APIs using core Java and Python.</> // 
        ),
        tags: [
          {
            name: "Java",
            icon: "java", // Assuming you have a 'java' icon
          },
          {
            name: "Python",
            icon: "python", // Assuming you have a 'python' icon
          },
        ],
        images: [],
      },
      {
        title: "IoT & Data Management",
        description: (
          <>Experience with microcontroller programming (Arduino) and implementing real-time data logging systems for hardware-based projects.</> // [cite: 21, 29]
        ),
        tags: [
          {
            name: "Arduino",
            icon: "microchip", // Assuming a generic icon
          },
          {
            name: "Data Logging",
            icon: "database", // Assuming a generic icon
          },
        ],
        images: [],
      },  
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about backend engineering & tech",
  description: `Read my thoughts and tutorials on Java, Python, and system design.`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`, // [cite: 1]
  description: `A collection of backend and full-stack projects by ${person.name}.`, // [cite: 1]
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`, // [cite: 1]
  description: `A photo collection by ${person.name}.`, // [cite: 1]
  images: [], // Please add your own images here
};

export { person, social, newsletter, home, about, blog, work, gallery };