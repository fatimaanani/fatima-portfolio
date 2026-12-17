
import { SITE_URL } from "@/lib/site";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profile`,
    url: `${SITE_URL}/`,
    name: "Fatima Anani | Full-Stack Developer",

    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Fatima Anani",
      url: `${SITE_URL}/`,
      jobTitle: "Full-Stack Developer",

      description:
        "Computer Science graduate and full-stack developer working across web development, mobile applications, applied AI, NLP, and interface design.",

      homeLocation: {
        "@type": "Place",
        name: "Beirut, Lebanon",
      },

      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Lebanese International University",
      },

      sameAs: [
        "https://github.com/fatimaanani",
        "https://www.linkedin.com/in/fatimaanani02/",
      ],

      knowsAbout: [
        "Full-Stack Development",
        "Software Development",
        "Web Development",
        "Mobile Application Development",
        "Artificial Intelligence",
        "Natural Language Processing",
        "Semantic Search",
        "Database Systems",
        "UI/UX Design",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Python",
        "FastAPI",
        "Flutter",
        "Dart",
        "C#",
        ".NET",
        "PostgreSQL",
        "MySQL",
        "Tailwind CSS",
        "GSAP",
      ],

      knowsLanguage: [
        "Arabic",
        "English",
        "French",
        "Japanese",
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
