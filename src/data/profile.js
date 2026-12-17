// Single source of truth for personal details used across the site.

export const profile = {
  name: "Ahmed Fouad",
  role: "AI & Machine Learning Engineer",
  pitch:
    "Forward Deployed Engineer and Senior Computer Science (Intelligent Systems) student building applied AI, multi-agent RAG systems, computer vision pipelines, and containerized production applications.",
  location: "Alexandria, Egypt",
  email: "ahmedmohamedfouad101@gmail.com",
  phone: "+20 155 558 2452",
  // Used for the WhatsApp link — digits only, with country code, no "+" or spaces.
  whatsapp: "201555582452",
  github: "https://github.com/ahmad-fouad1",
  linkedin: "https://www.linkedin.com/in/ahmed-fouad-9490a6291/",
  resumeUrl: `${import.meta.env.BASE_URL}${encodeURIComponent("Ahmed_M_Fouad - Resume.pdf")}`,
  photo: null,
}

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
]
