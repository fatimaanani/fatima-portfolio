
import { SITE_URL } from "@/lib/site";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profile`,
    url: `${SITE_URL}/`,
    name: "Fatima Anani | Software Engineer & Full-Stack Developer",

    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Fatima Anani",
      givenName: "Fatima",
      familyName: "Anani",
      url: `${SITE_URL}/`,
      jobTitle: [
        "Software Engineer",
        "Full-Stack Developer",
      ],

      description:
        "Software engineer, full-stack developer and freelance web developer based in Lebanon. Computer Science graduate from Lebanese International University (LIU), working across web development, mobile applications, applied AI, NLP, and interface design.",

      homeLocation: {
        "@type": "Place",
        name: "Beirut, Lebanon",
      },

      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Lebanese International University",
        alternateName: "LIU",
        url: "https://liu.edu.lb/",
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
