export const portfolio = {
  name: "Amal Mehabin P",
  subtitle: "AI & Data Science · CUSAT",
  email: "mehbinamal6@gmail.com",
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
      "Amal Mehabin P — Integrated MSc student in AI & Data Science at CUSAT. I build agents, retrieval systems and language tools.",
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
    { value: "9.23", label: "CGPA", detail: "Integrated MSc" },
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
        "An attendance management system for students and faculty, with Supabase integration.",
      tags: ["React", "Node.js", "Tailwind CSS", "Supabase"],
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
        "A confessions site for CUSAT students to share feelings anonymously, with shareable cards and a polished interface.",
      tags: ["Vite", "React", "TypeScript", "Tailwind CSS"],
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
        "A platform for booking a barber appointment.",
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
  ],
  about: {
    title: "A bit about me",
    paragraphs: [
      "I’m drawn to the back-end work behind useful products: making services dependable, data accessible and systems easy to extend.",
      "Outside coding, I contribute to open-source projects and enjoy helping others learn through technology.",
    ],
  },
  experience: {
    title: "Experience & leadership",
    entries: [
      {
        title: "NSS Leader",
        organization: "GHSS Kunnakkavu",
        period: "2020–2022",
        description:
          "Led social outreach initiatives, including campus clean-up drives, awareness campaigns and community service programmes.",
        skills: ["Leadership", "Community outreach", "Team management"],
      },
      {
        title: "Co-lead, TinkerHub DCS",
        organization: "Cochin University of Science and Technology",
        period: "2024–2025",
        description:
          "Organised technical workshops, hackathons and mentorship sessions to support peer learning and grow the tech community.",
        skills: [
          "Event planning",
          "Community engagement",
          "Leadership",
          "Tech education",
        ],
      },
      {
        title: "Organizer, Make-A-Ton 7.0",
        organization: "CITTIC CUSAT",
        period: "2024",
        description:
          "Worked on sponsorship and curation for Kerala’s largest hackathon, coordinating with sponsors, mentors and judges.",
        skills: [
          "Sponsorship management",
          "Event coordination",
          "Team collaboration",
          "Networking",
        ],
      },
      {
        title: "Intern",
        organization: "LeaLabs Technologies",
        period: "May–July 2025",
        description:
          "Built RAG workflows with AutoGen, integrated large language models for automated data workflows, and developed supporting applications.",
        skills: [
          "AutoGen",
          "LLMs",
          "RAG systems",
          "Django",
          "Flutter",
          "Python",
        ],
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
        period: "2020–2021",
        description:
          "Studied biology science with a focus on physics, chemistry and biology.",
        achievements: ["98% marks", "Quiz competition participant"],
      },
    ],
  },
  achievements: {
    title: "Achievements",
    entries: [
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
        name: "Frontend",
        items: [
          "HTML/CSS",
          "JavaScript",
          "React",
          "Bootstrap",
          "Tailwind CSS",
          "UI/UX design",
          "Responsive design",
        ],
      },
      {
        name: "Backend",
        items: [
          "Python",
          "Node.js",
          "Express",
          "PostgreSQL",
          "MongoDB",
          "RESTful APIs",
          "SQL basics",
          "Firebase",
          "Supabase",
        ],
      },
      {
        name: "Tools & technologies",
        items: [
          "Git",
          "GitHub",
          "VS Code",
          "Figma",
          "Terminal",
          "NPM",
          "Agile/Scrum",
          "Docker",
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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/amal-mehabin-p" },
    { label: "GitHub", href: "https://github.com/mehbinamal" },
    { label: "Instagram", href: "https://www.instagram.com/amal_mehabin/" },
  ],
};
