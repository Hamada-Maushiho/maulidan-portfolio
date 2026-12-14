export const navigationItems = [
  { id: "about", label: "About", href: "#about" },
  { id: "expertise", label: "Expertise", href: "#expertise" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const mobileTabItems = [
  { id: "top", label: "Home", href: "#top", icon: "home", sections: ["top", "about", "expertise"] },
  { id: "projects", label: "Projects", href: "#projects", icon: "projects", sections: ["projects"] },
  { id: "experience", label: "Career", href: "#experience", icon: "career", sections: ["experience", "education"] },
  { id: "certifications", label: "Certs", href: "#certifications", icon: "certs", sections: ["certifications"] },
  { id: "contact", label: "Contact", href: "#contact", icon: "contact", sections: ["contact"] },
];

export const contactInfo = {
  email: "maulidanqa682@gmail.com",
  github: "https://github.com/Hamada-Maushiho",
  linkedin: "https://www.linkedin.com/in/maulidanqa/",
};

export const skillGroups = [
  {
    number: "01",
    tier: "core",
    title: "Data Analytics",
    description:
      "Transforming raw data into insights through analysis and visualization.",
    skills: ["Python", "SQL", "Microsoft Excel", "Power BI", "R"],
  },
  {
    number: "02",
    tier: "core",
    title: "Database Management",
    description:
      "Designing, organizing, and managing structured relational databases.",
    skills: ["PostgreSQL", "Supabase", "Database Design", "Data Validation"],
  },
  {
    number: "03",
    tier: "core",
    title: "Machine Learning & AI",
    description:
      "Building predictive models and computer vision-based solutions.",
    skills: ["YOLOv8", "Random Forest", "Model Training", "Computer Vision"],
  },
  {
    number: "04",
    tier: "supporting",
    title: "Development",
    description:
      "Working with development tools and building digital applications.",
    skills: ["JavaScript", "GitHub", "Streamlit", "TensorFlow Lite"],
  },
  {
    number: "05",
    tier: "supporting",
    title: "Data Processing",
    description:
      "Preparing, cleaning, transforming, and validating datasets.",
    skills: ["Data Cleaning", "EDA", "Data Transformation", "Data Quality"],
  },
  {
    number: "06",
    tier: "supporting",
    title: "Design & Visualization",
    description:
      "Creating clear visual communication and digital experiences.",
    skills: ["Figma", "Canva", "Data Visualization", "Dashboard Design"],
  },
];
