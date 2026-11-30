export const portfolio = {
  name: "Amal Mehabin P",
  subtitle: "AI & Data Science · CUSAT",
  email: "mehbinamal6@gmail.com",
  phone: "+91 8330801327",
  location: "Malappuram, Kerala, India",
  resumeHref:
    "https://drive.google.com/file/d/1ZCW24X9UBl0CUt0hBU931QLaVngKNOf_/view?usp=sharing",
  navigation: [
    { label: "Work", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Achievements", href: "#achievements" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    availability: "Open to internships",
    titleStart: "I teach machines to ",
    titleEmphasis: "read",
    titleEnd: " & reason.",
    description:
      "Computer Science student specialising in AI & Data Science at CUSAT. I build backend services, full-stack apps and AI-powered systems.",
    linkText: "A few things I’ve built",
    linkHref: "#projects",
  },
  photo: {
    alt: "Amal Mehabin P",
    sticker: "hi, I’m Amal",
    webp: "/amal.webp",
    jpeg: "/amal.jpg",
  },
  stats: [
    { value: "9.15", label: "CGPA", detail: "Integrated MSc" },
    { value: "5+", label: "Hackathons", detail: "Joined & organised" },
  ],
  marquee: {
    label: "Things I like to work on",
    topics: ["RAG", "AutoGen", "Gemma", "NLP", "Next.js", "Optimization"],
  },
  projectsHeading: {
    eyebrow: "Selected work",
    title: "Made with intent.",
  },
  projects: [
    {
      title: "Kurippu — WhatsApp Ordering Assistant",
      category: "AI / ML",
      description:
        "A WhatsApp ordering assistant for small vendors that turns conversational customer messages into structured product orders, with product matching and order-processing workflows.",
      tags: ["Python", "FastAPI", "Gemma 4 4B"],
    },
    {
      title: "BSMamba2 — Band-Split Music Source Separation",
      category: "AI / ML",
      description:
        "A deep-learning vocal separation model for MUSDB18HQ, combining frequency-band representations with bidirectional Mamba2 blocks and source-separation evaluation.",
      tags: ["Python", "PyTorch", "Mamba2", "MUSDB18HQ"],
      href: "https://github.com/Mehbinamal/Mamba_project",
      hrefLabel: "Source code",
    },
    {
      title: "ICU Patient Monitoring Platform",
      category: "Hackathon",
      description:
        "A real-time monitoring system that lets authorised family members view ICU patient vitals remotely, enhancing transparency and reducing anxiety.",
      tags: ["Django", "CSS", "HTML"],
      href: "https://github.com/Thejuskuku/SINOVA",
      hrefLabel: "Source code",
    },
    {
      title: "Lifelink Blood Donation System",
      category: "Web Development",
      description:
        "A platform connecting blood donors and recipients, with donor registration, request tracking and alerts for urgent needs.",
      tags: ["React", "Node.js", "Tailwind CSS", "MongoDB", "Express"],
      href: "https://life-link-blood-donation-system.vercel.app",
      hrefLabel: "Live site",
      repoHref:
        "https://github.com/Mehbinamal/Life-Link-Blood-Donation-System",
    },
    {
      title: "Virtual High-Five Generator",
      category: "Hackathon",
      description:
        "A playful web app for sending virtual high-fives with clickable avatars and sound effects.",
      tags: ["HTML", "CSS", "JavaScript"],
      href: "https://boisterous-tarsier-2548a3.netlify.app/",
      hrefLabel: "Live site",
      repoHref: "https://github.com/Mehbinamal/Virtual-High-Five-Generator",
    },
    {
      title: "My Attendance Pal",
      category: "Web Development",
      description:
        "Attendance-tracking SaaS for students and faculty with automated attendance and bunk calculations, Supabase authentication and database operations, deployed on a custom domain.",
      tags: ["React", "TypeScript", "Supabase"],
      href: "https://my-attendance-pal.vercel.app/",
      hrefLabel: "Live site",
      repoHref: "https://github.com/Mehbinamal/myAttendancePal",
    },
    {
      title: "Task Flow",
      category: "Web Development",
      description:
        "A task management system that lets users create, assign and track tasks.",
      tags: ["React", "Node.js", "Tailwind CSS", "Firebase"],
      href: "https://github.com/Mehbinamal/Task-Flow",
      hrefLabel: "Source code",
    },
    {
      title: "Study Buddy",
      category: "Hackathon",
      description:
        "A student connectivity platform for sharing knowledge and finding study partners.",
      tags: ["React", "Node.js", "Tailwind CSS", "Firebase"],
    },
    {
      title: "Fake News Detector",
      category: "Web Development",
      description:
        "A fake-news classifier using Logistic Regression, Naive Bayes, SGD and SVM with TF-IDF, plus a FastAPI interface for real-time predictions and confidence scores.",
      tags: ["Python", "FastAPI", "scikit-learn", "TF-IDF"],
    },
    {
      title: "Hey Delulu — CUSAT Valentine’s Confessions",
      category: "Web Development",
      description:
        "An anonymous confession platform with moderation, rate limiting, admin controls and Instagram-ready share cards, with over 500 submissions.",
      tags: ["React", "TypeScript", "Firebase", "Firestore"],
      href: "https://hey-delulu.vercel.app/",
      hrefLabel: "Live site",
    },
    {
      title: "CivicLens 🏛️",
      category: "Hackathon",
      description:
        "A civic-tech platform for reporting and managing local issues with AI-powered image analysis, an interactive map and an admin dashboard.",
      tags: ["React", "Leaflet", "Firebase", "Tailwind CSS"],
    },
    {
      title: "CodeTales — GitHub Repository Storyteller",
      category: "Hackathon",
      description:
        "A web app that tells the story of a public GitHub repository by analysing its commit history, contributors and evolution.",
      tags: ["React", "TypeScript", "Vite", "Express.js"],
    },
    {
      title: "Blog App",
      category: "Mobile Apps",
      description:
        "A mobile blog app for creating, reading, updating and deleting blog posts.",
      tags: ["Flutter", "Dart", "Django"],
      href: "https://github.com/Mehbinamal/BLOG-APPLICATION",
      hrefLabel: "Source code",
    },
    {
      title: "Book My Barber",
      category: "Web Development",
      description:
        "A barber appointment booking platform built with AWS authentication, database and hosting services.",
      tags: [
        "React",
        "Node.js",
        "Tailwind CSS",
        "AWS Cognito",
        "AWS DynamoDB",
        "AWS Amplify",
      ],
      href: "https://main.d1oewni5czjv73.amplifyapp.com/",
      hrefLabel: "Live site",
      repoHref: "https://github.com/Mehbinamal/BookMyBarber",
    },
    {
      title: "Voice Call Quality Analysis",
      category: "Data Science",
      description:
        "Analysed over 400,000 telecom records using statistical tests to investigate voice-call quality.",
      tags: ["R", "ANOVA", "Chi-Square", "Data analysis"],
    },
  ],
  about: {
    title: "A bit about me",
    paragraphs: [
      "I’m a Computer Science student specialising in AI and Data Science at CUSAT, with experience building backend services, full-stack applications and AI-powered systems.",
      "I’m interested in Python, JavaScript, REST APIs, databases, machine learning and LLM-based architectures. Outside coding, I contribute to open-source projects and help others learn through technology.",
    ],
  },
  experience: {
    title: "Experience & leadership",
    entries: [
      {
        title: "Main Organizer, MEDHA ’26",
        organization: "CUSAT Techno-Management Fest",
        period: "2026",
        description:
          "Led overall event planning, coordinating the organising team and the execution of CUSAT’s techno-management fest.",
        skills: ["Event planning", "Team coordination", "Event execution"],
      },
      {
        title: "Operations Team Member",
        organization: "IEDC CUSAT",
        period: "2025–present",
        description:
          "Supported club operations and event coordination.",
        skills: [
          "Operations management",
          "Event coordination",
          "Team collaboration",
          "Networking",
        ],
      },
      {
        title: "Software Engineering Intern",
        organization: "LeaLabs Technologies · Kochi, India",
        period: "May–July 2025",
        description:
          "Built RAG systems and AutoGen multi-agent workflows with LLMs, and developed supporting web and mobile interfaces using Django and Flutter.",
        skills: [
          "Python",
          "AutoGen",
          "LLMs",
          "RAG systems",
          "Django",
          "Flutter",
        ],
      },
      {
        title: "Co-Lead, TinkerHub DCS",
        organization: "CUSAT",
        period: "2024–2025",
        description:
          "Organised technical workshops and hackathon activities, introducing students to Git, GitHub and collaborative development workflows.",
        skills: [
          "Workshop facilitation",
          "Hackathons",
          "Git & GitHub",
          "Community leadership",
        ],
      },
      {
        title: "Organizer — Sponsorship & Curation, Make-A-Ton 7.0",
        organization: "CITTIC CUSAT",
        period: "2024",
        description:
          "Coordinated sponsor outreach and communication with mentors and judges for a large-scale student hackathon.",
        skills: [
          "Sponsorship outreach",
          "Event coordination",
          "Mentor & judge liaison",
        ],
      },
      {
        title: "NSS Leader",
        organization: "GHSS Kunnakkavu",
        period: "2020–2022",
        description:
          "Led social outreach initiatives, including campus clean-up drives, awareness campaigns and community service programmes.",
        skills: ["Leadership", "Community outreach", "Team management"],
      },
    ],
  },
  education: {
    title: "Education",
    entries: [
      {
        degree: "Integrated MSc in Computer Science (AI & Data Science)",
        institution: "Cochin University of Science and Technology",
        period: "2023–2028",
        description:
          "A five-year integrated programme focused on computer science, machine learning and data science.",
        achievements: [],
      },
      {
        degree: "Higher Secondary · Biology Science",
        institution: "GHSS Kunnakkavu",
        period: "2020–2022",
        description:
          "Studied biology science with a focus on physics, chemistry and biology.",
        achievements: ["Score: 98%", "Quiz competition participant"],
      },
    ],
  },
  achievements: {
    title: "Achievements",
    entries: [
      {
        placement: "Winner",
        title: "Hacktoberfest 2026 Hackday Kochi",
        detail: "October 2026 · Kurippu — WhatsApp Ordering Assistant",
      },
      {
        placement: "Top 6",
        title: "Tech for Agriculture · Jain University",
        detail:
          "National hackathon · AI-powered agricultural insurance claim resolution platform",
      },
      {
        placement: "2nd Place",
        title: "Hackathon",
        detail: "Event and project details coming soon.",
      },
    ],
  },
  skills: {
    title: "Skills & expertise",
    description: "Technologies and tools I’ve worked with.",
    categories: [
      {
        name: "Languages",
        items: [
          "Python",
          "JavaScript",
          "TypeScript",
          "C++",
          "Dart",
          "R",
        ],
      },
      {
        name: "Frontend",
        items: [
          "HTML/CSS",
          "React",
          "Bootstrap",
          "Tailwind CSS",
          "UI/UX design",
          "Responsive design",
          "Vite",
        ],
      },
      {
        name: "Backend",
        items: [
          "Node.js",
          "Express",
          "Django",
          "FastAPI",
          "REST APIs",
        ],
      },
      {
        name: "Databases",
        items: [
          "PostgreSQL",
          "MongoDB",
          "Firebase Firestore",
          "Supabase",
          "DynamoDB",
        ],
      },
      {
        name: "AI / ML",
        items: [
          "PyTorch",
          "scikit-learn",
          "RAG",
          "LLM integration",
          "Multi-agent systems",
          "AutoGen",
          "ChromaDB",
        ],
      },
      {
        name: "Cloud & tools",
        items: [
          "AWS Cognito",
          "AWS Amplify",
          "Firebase Functions",
          "Docker",
          "Git",
          "GitHub",
          "Postman",
          "Figma",
          "VS Code",
        ],
      },
      {
        name: "Additional tools",
        items: [
          "Terminal",
          "NPM",
          "Agile/Scrum",
        ],
      },
    ],
    stats: [
      { value: "44+", label: "GitHub repositories" },
    ],
  },
  contact: {
    eyebrow: "Have a good problem?",
    titleStart: "Let’s build ",
    titleEmphasis: "something",
    footerLink: "Back to the top ↑",
  },
  socialLinks: [
    {
      label: "LinkedIn",
      symbol: "in",
      href: "https://www.linkedin.com/in/amal-mehabin-p",
    },
    {
      label: "GitHub",
      symbol: "GH",
      href: "https://github.com/mehbinamal",
    },
    {
      label: "Instagram",
      symbol: "◎",
      href: "https://www.instagram.com/amal_mehabin/",
    },
  ],
};
