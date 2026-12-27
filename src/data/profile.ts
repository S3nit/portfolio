export const profile = {
  name: "Senithu Sethmin Warnakulasooriya",
  location: "Peradeniya, Sri Lanka",
  degree: "Electrical and Electronic Engineering",
  school: "University of Peradeniya",
  intro:
    "An electrical and electronic engineering undergraduate exploring the intersection of hardware, software and design.",
  note: "I’m fascinated by how things work, why they work, and what happens when we build them differently.",
  story:
    "I like problems I can hold in my hands. A robot drifting off a line makes me curious about everything from the light hitting its sensors to the few lines of code deciding how fast its wheels should turn. That curiosity led me to study engineering at Peradeniya.",
  beyond:
    "I enjoy graphic design, especially the quiet work of deciding what to leave out. I can spend a surprising amount of time adjusting the space between two letters.",
  portrait: "profile.jpg",
  cv: "cv.pdf",
  email: "",
  social: { GitHub: "", LinkedIn: "", Instagram: "" },
  skills: {
    Programming: "Software development",
    Electronics: "Embedded systems",
    "Artificial intelligence": "On-device models",
    "Engineering tools": "Control systems",
    Design: "Typography and visual identity",
    "Development tools": "GitHub Pages",
  },
  // List newest positions first. Matching organization names share a timeline.
  experience: [
    {
      organization: "IEEE Industry Applications Society (IEEE IAS) Student Chapter, University of Peradeniya",
      title: "Marketing Team Member",
      year: "Dec 2026 – Present",
    },
    {
      organization: "Electrical and Electronic Engineering Society (EEES), University of Peradeniya",
      title: "Design Team Member",
      year: "Jul 2026 – Present",
    },
    {
      organization: "IEEE ComSoc Student Chapter, University of Peradeniya",
      title: "Design Team Member",
      year: "Jul 2026 – Present",
    },
  ] as {
    organization: string;
    year: string;
    title: string;
    description?: string;
  }[],
  curiosities: [
    [
      "How small can a useful AI model be?",
      "I’m interested in what a model can do on a laptop with no network connection.",
    ],
    [
      "What makes a machine feel alive?",
      "A pause, a glance, or a slight delay can change the character of an interaction.",
    ],
    [
      "How does a robot recover from a mistake?",
      "I want to understand what a controller should do the moment its sensors lose the line.",
    ],
  ],
};
export const navigation = {
  "": "Home",
  projects: "Projects",
  blog: "Blogs and Articles",
  about: "About Me",
};
export const giscus = {
  repo: "S3nit/portfolio",
  articles: false,
};
