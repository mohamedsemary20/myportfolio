// Single source of truth for contact points, social profiles, and project
// links. Flip `showPhone` to true if Mohamed ever wants the phone number
// surfaced on the page; it stays private by default per the product brief.
export const SITE_CONFIG = {
  name: "Mohamed Abdelmonem Elsemary",
  shortName: "Mohamed Elsemary",
  firstName: "Mohamed",
  title: "Full-Stack Developer | Generative AI & Agentic AI",
  location: "Tanta, Egypt",
  email: "mohamed.semary.dev@gmail.com",
  phone: "+20 109 848 1700",
  showPhone: false,
  social: {
    linkedin: "https://www.linkedin.com/in/mohamed-abdelmonem-904b19293/",
    github: "https://github.com/mohamedsemary20",
  },
  projects: {
    legalAssistant: {
      repo: "https://github.com/mohamedsemary20/legal-ai",
    },
  },
} as const;
