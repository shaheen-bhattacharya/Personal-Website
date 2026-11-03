export const siteConfig = {
  name: "Shaheen Bhattacharya",
  title: "Software Engineer & AI/ML Researcher",
  description: "Portfolio website of Shaheen Bhattacharya",
  accentColor: "#1d4ed8",
  social: {
    email: "shaheen.bhattacharya1773@gmail.com",
    linkedin: "https://www.linkedin.com/in/shaheen-bhattacharya-416b94365",
    github: "https://github.com/shaheen-bhattacharya",
  },
  aboutMe:
    "I’m a student at the University of Maryland and am looking for positions in software development and the AI space. As a Computer Science major, I am intrigued by the prospect of AI and its potential in making everyday tools smarter, more accessible, and more impactful. I’ve built projects using Python, Java, JavaScript, and React, and I enjoy tackling complex problems through code.",
  skills: ["Python", "Java", "C/C++", "SQL", "HTML/CSS/JS", "PyTorch", "TensorFlow", "Git", "REST APIs", "Office 365", "Google Suite"],
  projects: [
    {
      name: "Ember",
      description:
        "Built a dynamically typed programming language in C++17 featuring a lexer, single-pass Pratt-parser compiler, stack-based bytecode virtual machine, compiler design, effecient I/O, profiling, and precise mark-sweep garbage collection. Benchmarked the VM at approximately 200M bytecode dispatches/second, achieving up to 2.3× faster execution than CPython on compute-heavy workloads. Designed the runtime around performance-critical execution paths, memory management, and low-level execution primitives as a foundation for future baseline and optimizing JIT compilation.",
      link: "https://github.com/shaheen-bhattacharya/Ember",
      skills: ["C++17", "Virtual Machine", "Compiler Design", "Memory Management"],
    },
    {
      name: "Focus Tracker",
      description:
        "Built a productivity-focused browser extension using React, Node.js, and NoSQL to block 1000+ distracting websites while synchronizing user preferences across devices. Developed scalable Express.js REST APIs and containerized backend microservices with Docker, enabling real-time usage analytics and cross-device synchronization",
      link: "https://github.com/shaheen-bhattacharya/FocusExtention",
      skills: ["Full Stack Development", "FlaskAPI", "React", "UI/UX", "Python"],
    },
    
  ],
  experience: [
  {
    company: "WhatNot",
    title: "Software Engineering Intern",
    dateRange: "May 2026 - Aug 2026",
    bullets: [
      "Shipped 25+ production pull requests using Git, developing Python, C++, and Django backend services for video frame analysis, integrating Stripe chargeback data with Gemini API for automated video analysis.",
      "Designed high-throughput Dagster pipelines with Kafka event streaming and Redis/Memcached caching, processing 500+ hours of livestream and transaction data using AWS and PostgreSQL, with WebSockets supporting 500K+ concurrent users and Kubernetes orchestration.",
      "Built high-performance C++ microservices communicating through gRPC, enabling low-latency user-to-seller messaging and real-time livestream transactions.",
      "Developed real-time fraud detection infrastructure using parallel agents and behavioral risk models, leveraging A/B testing to reduce fraudulent livestream viewer impressions from 13% to 9.72%."
    ],
  },
  {
    company: "Children's National Hospital",
    title: "Machine Learning Engineering Intern",
    dateRange: "Feb 2026 - May 2026",
    bullets: [
      "Built native Android/iOS interfaces using Kotlin and ExecuTorch for GPU-accelerated PyTorch video inference, leveraging Meta SlowFast and YOLOv10 to reduce manual video analysis time from 6 minutes to 45 seconds.",
      "Developed Python and asynchronous Node.js microservices for real-time video analytics, processing 200+ videos using MySQL and Azure while optimizing GPU/TPU inference pipelines.",
      "Containerized GPU-enabled services with Docker and automated validation using Pytest, improving deployment reliability and debugging across Linux environments."
    ],
  },
  {
    company: "Northrop Grumman",
    title: "Software Engineering Intern",
    dateRange: "Sep 2025 - Dec 2025",
    bullets: [
      "Developed multithreaded C++ modules for prototype augmented-reality glasses, processing 5,000+ sensor measurements per second for real-time object detection.",
      "Built and unit tested distributed backend services using Java, Spring Boot, and Hibernate, supporting 8 parallel predictive simulation workloads across different file systems.",
      "Improved Git-based continuous integration reliability using GitHub Actions, resolving 4 flaky tests through targeted refactoring and improving automated build and deployment stability on embedded systems."
      ],
    },
  ],
  education: [
    {
      school: "University of Maryland",
      degree: "B.S. Computer Science & Mathematics",
      dateRange: "2028",
      achievements: [
        "Presidential Scholarship",
        "Computer Science Courses: Object-Oriented Programming I&II (Java), Intro to Computer Systems (C), Discrete Structures",
        "Mathematics Courses: Advanced Calculus II, Applied Probability and Statistics, Calculus I–III"
      ],
    },
    {
      school: "Princeton University",
      degree: "Mathematics",
      dateRange: "2024 - 2025",
      achievements: [
        "Relevant Coursework: Real Analysis, Linear Algebra (Honors)",
      ],
    },
  ],
};
