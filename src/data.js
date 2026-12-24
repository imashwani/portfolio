import {
  CheckmarkIcon,
  DownloadIcon,
  EmailIcon,
  LinkedinIcon,
  CodeIcon,
  DatabaseIcon,
  DocumentIcon
} from './icons';

// Personal Information
export const personalInfo = {
  name: "Ashwani Prasad",
  title: "Backend systems · Bengaluru, India",
  status: "Senior Software Engineer at Quince",
  description: "I build backend systems that have to hold up under real load. Six+ years in: an API gateway at **~15K requests a second**, a real-time UPI fraud pipeline at **2,100 events a second**, and lending and fee platforms serving **10M+ users** at CRED.",
  image: "/me.png",
  email: "ashwani.p30@gmail.com",
  linkedIn: "https://www.linkedin.com/in/ashwani-prasad/",
  resume: "/Ashwani_Prasad_Resume.pdf",
  location: "Bengaluru, India · IST"
};

// Headline numbers
export const stats = [
  { value: "6+ yrs", label: "Backend systems" },
  { value: "15K", label: "Requests/sec on Kong" },
  { value: "4B+", label: "Fee transactions a month" },
  { value: "31%", label: "AWS ECS cost cut" }
];

// Experience Data
export const experiences = [
  {
    id: 1,
    company: "Quince",
    position: "Software Engineer III",
    duration: "Oct 2026 – Present",
    location: "Bengaluru, IN",
    logo: "/quince.png",
    logoStyle: "appicon",
    focus: "Product Catalog",
    description: "Backend engineer on the Product Catalog team, building the services behind Quince's product catalog.",
    metrics: [],
    techStack: [],
    current: true
  },
  {
    id: 2,
    company: "Super.Money",
    companyNote: "(by Flipkart)",
    position: "Software Engineer III",
    duration: "Feb 2025 – Sep 2026",
    location: "Bangalore, IN",
    logo: "/supermoney.png",
    focus: "API Gateway & Data Streaming Platform",
    description: "Introduced and deployed Kong, migrating off a legacy service and scaling to ~15K rps, with auth, security and rate limiting designed as gateway capabilities. Built the login and authentication flows for web onboarding. Engineered the Flink and Feast pipeline for UPI fraud detection at ~2,100 events/sec.",
    metrics: [
      { value: "15K", label: "req/sec" },
      { value: "50K", label: "users onboarded monthly" },
      { value: "2100", label: "events/sec" }
    ],
    techStack: ["Java", "Kong", "Flink", "Feast", "Microservices"]
  },
  {
    id: 3,
    company: "CRED",
    position: "Software Engineer II",
    duration: "Nov 2022 – Jan 2025",
    location: "Bangalore, IN",
    logo: "/cred-icon.png",
    focus: "Bankstack — Digital Banking Platform",
    description: "Built microservices on Bankstack, a digital banking platform serving 10M+ users with credit cards, BNPL and term loans. Designed the multi-tenant fee module processing 4B+ transactions monthly, led async repayment processing with CRON, Databricks and SQS, and took loan against securities from 0 to 1 through create loan, foreclosure and interest accrual. Tuned CPU, memory and JAVA_OPTS across services for a 31% ECS saving.",
    metrics: [
      { value: "10M+", label: "users" },
      { value: "4B+", label: "transactions monthly" },
      { value: "31%", label: "cost saved" }
    ],
    techStack: ["Java", "Google Guice", "gRPC", "AWS SQS", "Databricks", "DynamoDB"]
  },
  {
    id: 4,
    company: "CRED",
    position: "Software Engineer I",
    duration: "Jul 2020 – Nov 2022",
    location: "Bangalore, IN",
    logo: "/cred-icon.png",
    focus: "Core Platform & Credit Card Services",
    description: "Built config-driven API responses with Spring Boot and Velocity serving 23K req/min, migrated SQL to DynamoDB, and shipped the APIs behind unbilled credit card transactions and bank offer flows. Load tested services with Locust at 10K req/sec and tuned downstream timeouts on critical paths.",
    metrics: [
      { value: "23K", label: "req/min" },
      { value: "10K", label: "req/sec load tested" },
      { value: "6M+", label: "users on bank offers" }
    ],
    techStack: ["Spring Boot", "DynamoDB", "Velocity", "Locust", "MySQL"]
  },
  {
    id: 5,
    company: "CRED",
    position: "SDE Intern",
    duration: "Jan 2020 – Jul 2020",
    location: "Bangalore, IN",
    logo: "/cred-icon.png",
    focus: "Backend Development",
    description: "Worked with the backend team on Spring Boot, implementing circuit breakers with resilience4j to stop downstream outages from cascading.",
    metrics: [],
    techStack: ["Java", "Spring Boot", "resilience4j"]
  }
];

// Skills Data
export const skills = [
  {
    id: 1,
    category: "Languages & frameworks",
    icon: CodeIcon,
    items: ["Java", "Spring Boot", "Google Guice", "C++", "Python", "Flink", "gRPC"]
  },
  {
    id: 2,
    category: "Data & infrastructure",
    icon: DatabaseIcon,
    items: ["MySQL", "DynamoDB", "Kafka", "AWS SQS", "AWS S3", "Feast", "Databricks"]
  },
  {
    id: 3,
    category: "Architecture",
    icon: DocumentIcon,
    items: ["Microservices", "API design", "Reliability", "Fault tolerance", "Performance tuning", "Load testing"]
  }
];

// Education Data
export const education = {
  institution: "Govind Ballabh Pant Engineering College",
  degree: "B.Tech, Computer Science",
  duration: "2016 – 2020 · New Delhi, India",
  gpa: "CGPA 7.4 / 10"
};

// Icon Components (for easy access in components)
export const icons = {
  checkmark: CheckmarkIcon,
  download: DownloadIcon,
  email: EmailIcon,
  linkedin: LinkedinIcon,
  code: CodeIcon,
  database: DatabaseIcon,
  document: DocumentIcon
};
