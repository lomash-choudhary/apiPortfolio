// server.js
import express from "express"
const app = express();
const PORT = 4000;

const resumeData = {
  name: "Lomash Choudhary",
  location: "Ghaziabad, Uttar Pradesh, India",
  contact: {
    phone: "+91-7505179010",
    email: "lomashchoudhary9812@gmail.com",
    linkedin: "https://www.linkedin.com/in/lomash-choudhary/",
    github: "https://github.com/lomash-choudhary"
  },
  internship: [
    {
      company: "CareSetu",
      role: "MERN Stack Intern",
      location: "IIT Kharagpur, West Bengal",
      duration: "Jan 2025 – May 2025",
      achievements: [
        "Built and documented a scalable RESTful backend using Node.js, Express, MongoDB, and Postman",
        "Integrated Cloudinary for image uploads, reducing load time by 40%",
        "Designed core APIs for send, cancel, accept requests",
        "Deployed on Azure with 99.9% uptime",
        "Engineered modular architecture with clean controllers, routes, and middleware"
      ]
    }
  ],
  projects: [
    {
      title: "Second Brain",
      tech: [
        "TypeScript",
        "Node.js",
        "React.js",
        "Express.js",
        "Docker",
        "GitHub Actions",
        "Cloudinary"
      ],
      date: "June 2025",
      highlights: [
        "Full-stack app to store and organize personal links",
        "Custom CI/CD pipeline with GitHub Actions, Docker, and Nginx on Azure VM",
        "Cloudinary integration & role-based access controls"
      ],
      links: {
        live: "https://second-brain.lomashchoudhary.me/",
        github: "https://github.com/lomash-choudhary/Second-Brain-FE"
      }
    },
    {
      title: "Image Enhancer Using AI",
      tech: ["React.js", "Node.js", "Tailwind CSS", "AI"],
      date: "April 2025",
      highlights: [
        "AI-powered image enhancement tool",
        "Upload → Process by AI → Download high-quality output"
      ],
      links: {
        live: "https://aienhancer.lomashchoudhary.me/",
        github: "https://github.com/lomash-choudhary/ai-image-enhancer"
      }
    },
    {
      title: "Hackathon Website",
      tech: [
        "JavaScript",
        "Next.js 14",
        "Framer Motion",
        "Tailwind CSS",
        "Firebase",
        "AI"
      ],
      date: "April 2025",
      highlights: [
        "Animated landing page with AI chatbot",
        "Real-time RSVP management with Firebase"
      ],
      links: {
        live: "https://www.intelliamiet.in/trikon2025/onepage"
      }
    },
    {
      title: "Dance Academy Website",
      tech: ["JavaScript", "Next.js 15", "Tailwind CSS", "Framer Motion"],
      date: "Feb 2025",
      highlights: [
        "Responsive, SEO-optimized site with Google Sheets contact form",
        "Framer Motion animations & location map"
      ],
      links: {
        live: "https://www.kalavatika.space/",
        github: "https://github.com/lomash-choudhary/dance-academy"
      }
    }
  ],
  skills: {
    languages: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL"],
    developerTools: [
      "VS Code",
      "GitHub",
      "Git",
      "AWS",
      "Digital Ocean",
      "Linux"
    ],
    frameworks: [
      "React.js",
      "Zustand",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "Docker"
    ]
  },
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Network Security",
    "Database Management System (DBMS)",
    "Artificial Intelligence",
    "Machine Learning",
    "OOPS Concept",
    "Web Development"
  ],
  extracurricular: [
    {
      achievement: "1st Place — Bharat Shiksha Expo Hackathon 2025",
      role: "Backend & AI Developer — Team HYPERLOOP",
      highlights: [
        "AI multilingual calling agent for farmers with disease detection & treatment advice",
        "AI + IoT + blockchain-powered Decision Support System with FetchAI & NPK sensors"
      ]
    }
  ],
  certifications: [
    "Programming in Java – NPTEL",
    "AI-ML Workshop – Google for Developers & EduSkills"
  ],
  education: [
    {
      institution: "Meerut Institute Of Engineering and Technology",
      degree: "B.Tech Specialization in AI & ML",
      cgpa: 8.55,
      duration: "Aug 2023 – Present",
      location: "Meerut, India"
    }
  ]
};

// JSON API (machine-readable)
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(resumeData, null, 2));
});

// HTML view (human-readable with clickable links)
app.get("/resume/html", (req, res) => {
  const clickableJson = JSON.stringify(resumeData, null, 2)
    .replace(/(https?:\/\/[^\s"]+)/g, '<a href="$1" target="_blank">$1</a>');

  res.send(`
    <html>
      <head>
        <title>${resumeData.name} - Resume API</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
          pre { background: #fff; padding: 15px; border-radius: 8px; overflow-x: auto; }
          a { color: #007bff; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <h1>${resumeData.name} - Resume</h1>
        <pre>${clickableJson}</pre>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`✅ Resume API running:
  JSON: http://localhost:${PORT}/resume
  HTML: http://localhost:${PORT}/resume/html`);
});
