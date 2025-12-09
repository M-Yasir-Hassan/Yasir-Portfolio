import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Muhammad Yasir Hassan",
  title: "MERN Stack Developer",
  contact: {
    phone: "+92-324-0859565",
    email: "yasir.hsn890@gmail.com",
    linkedin: "https://linkedin.com/in/yasirhassan28",
    github: "https://github.com/M-Yasir-Hassan",
    location: "Lahore, Punjab, Pakistan"
  },
  education: [
    {
      institution: "University of Engineering and Technology (UET) Lahore",
      degree: "Bachelor of Science in Computer Science",
      location: "Lahore, Punjab, Pakistan",
      date: "August 2025",
      details: [
        "CGPA: 3.05",
        "Relevant Coursework: Data Structures and Algorithms (C++), Probability & Statistics in CS (Python), Introduction to CS (C++), Linear Algebra with Computational Applications (Python)"
      ]
    }
  ],
  skills: [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "C#", "SQL", "HTML5", "CSS3"]
    },
    {
      category: "Technologies",
      skills: ["Node.js", "NestJS", "Express.js", "React.js", "MongoDB", "PostgreSQL", "Docker", "Kubernetes", ".NET Framework"]
    },
    {
      category: "Concepts & Tools",
      skills: ["RESTful APIs", "Microservices", "CI/CD", "Agile", "TypeORM", "Prisma", "Redux", "Bootstrap", "Git"]
    }
  ],
  experience: [
    {
      company: "Xtractsol PVT",
      role: "Junior MERN Stack Developer",
      date: "Dec 2025 – Present",
      location: "Lahore, Punjab",
      description: [
        "Promoted to full-time Junior Backend Developer after completing a high-impact internship.",
        "Own end-to-end backend feature development in NestJS/TypeScript for production applications serving thousands of active users.",
        "Architect RESTful APIs and real-time services, focusing on performance, security, and scalability.",
        "Lead database modeling and query optimization with TypeORM/Prisma and PostgreSQL.",
        "Drive code quality through comprehensive unit/integration testing (Jest) and peer code reviews.",
        "Collaborate closely with frontend and DevOps teams to implement CI/CD pipelines and deploy updates multiple times per week."
      ]
    },
    {
      company: "Xtractsol PVT",
      role: "Backend Developer Intern (Paid)",
      date: "Sep 2025 – Nov 2025",
      location: "Lahore, Punjab",
      description: [
        "Developed and maintained scalable and efficient server-side applications using NestJS and TypeScript.",
        "Collaborated with the development team on database design and management using TypeORM.",
        "Designed and implemented RESTful APIs for various services."
      ]
    },
    {
      company: "Bytewise Limited",
      role: "DevOps Intern",
      date: "May 2024 – Oct 2024",
      location: "Lahore, Punjab, Pakistan",
      description: [
        "Automated and streamlined software development and deployment workflows using industry-standard tools.",
        "Worked with Docker and Kubernetes to containerize applications and manage scalable deployments."
      ]
    }
  ],
  projects: [
    {
      title: "Autoscaling of MicroServices Based Platform – FYP",
      tech: ["MERN Stack", "Redux", "Docker", "Bootstrap", "ML"],
      description: [
        "Built a modern e-commerce web app with user auth, dynamic product listings, and an admin dashboard.",
        "Implemented an ML-based autoscaling model to monitor traffic and dynamically allocate CPU cores to high-load microservices.",
        "Integrated performance optimization, responsive design, and SEO to boost usability and search visibility."
      ]
    },
    {
      title: "Autorizz Car Dealership System",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap"],
      description: [
        "Developed a full-stack car dealership management platform using the MERN stack.",
        "Improved operational workflows and enhanced customer experience through an optimized UI and dynamic listings."
      ]
    },
    {
      title: "AI Web App",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Replicate API"],
      description: [
        "Developed an AI-powered web application integrating multiple models including text-to-image generation, PDF analysis, and chatbot functionalities.",
        "Designed a modular backend using Express.js to manage API requests efficiently and securely."
      ]
    },
    {
      title: "Tech-Share Laptop Management System",
      tech: ["C#", ".NET Framework"],
      description: [
        "Enhanced a desktop-based inventory tracking system tailored for internal laptop allocations.",
        "Collaborated on testing and optimization, increasing system reliability and usability."
      ]
    },
    {
      title: "Student Management System",
      tech: ["C#", ".NET Framework", "SQL"],
      description: [
        "Designed a student record system to automate academic and administrative processes.",
        "Integrated backend logic with a SQL-based database for tracking enrollments and performance."
      ]
    }
  ],
  certifications: [
    {
      issuer: "HackerRank",
      name: "React (Basic) Certificate",
      description: "Demonstrated understanding of React fundamentals for building dynamic user interfaces."
    },
    {
      issuer: "FreeCodeCamp",
      name: "APIs and Microservices Certification",
      description: "Built and deployed backend services using Node.js and Express."
    }
  ]
};