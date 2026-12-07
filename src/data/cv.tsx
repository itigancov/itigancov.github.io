import { IconTelegram } from "@/components/icons/IconTelegram";
import { Github, Linkedin } from "lucide-react";

export const CV_DATA = {
  photoLink: "/photo.webp",
  name: "Igor Tigancov",
  role: "Senior Frontend Engineer",
  location: "Tbilisi, Georgia",
  description:
    "Senior Frontend Engineer focused on architecture, scalable systems, and engineering quality, with prior Tech Lead experience.",
  /** One summary on screen and in both PDFs. */
  summary: [
    "I work where UI meets architecture: from complex interfaces to internal libraries and monorepos. The goal is always the same — make systems simpler, faster, and easier to work with over time.",
    "I go deep into details. Clean abstractions, consistency, and developer experience matter to me as much as the end-user experience. With a background in UI/UX design, I care about how systems work and how they feel.",
    "I've led a frontend team, but I'm most effective hands-on, where I shape architecture and engineering quality directly."
  ],
  /** Served from the site root; generated at build by scripts/build-pdfs.mjs. */
  pdf: {
    short: "/igor-tigancov-cv.pdf",
    detailed: "/igor-tigancov-cv-detailed.pdf"
  },
  contact: {
    email: "itigancov@gmail.com",
    social: [
      {
        name: "Telegram",
        url: "https://t.me/itigancov",
        icon: IconTelegram
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/igortigancov/",
        icon: Linkedin
      },
      {
        name: "GitHub",
        url: "https://github.com/iTigancov",
        icon: Github
      }
    ]
  },
  work: [
    {
      title: "Senior Frontend Developer",
      company: "Coherent Solutions",
      link: "https://www.coherentsolutions.com/",
      time: "2024 - Present",
      description:
        "Building the restaurant-admin web platform of a large-scale food delivery service. Product details are under NDA.",
      stack: ["TypeScript", "JavaScript", "React", "Redux", "Jest"],
      print: {
        responsibilities: {
          title: "Responsibilities",
          content: [
            "Build new features and improve the admin interface for usability and performance.",
            "Make architectural decisions that keep the frontend codebase scalable and maintainable.",
            "Write and maintain unit, hermetic integration, and end-to-end tests.",
            "Work with backend engineers and product managers to ship features end to end.",
            "Review code and mentor junior developers.",
            "Improve developer experience: find performance bottlenecks, refactor legacy code, and speed up CI/CD."
          ]
        }
      }
    },
    {
      title: "Lead Frontend Developer",
      company: "DAAC Digital",
      link: "https://daacdigital.com",
      time: "2023 - 2024",
      description:
        "Led the frontend team: code reviews, estimates, architecture decisions with the backend team, and new products built from scratch.",
      stack: ["TypeScript", "React", "Next.js", "Zustand", "Tailwind CSS"],
      product: {
        title: "Doctrina eLearning platform",
        link: "https://doc.daacdigital.com/doctrina-auth/login"
      },
      print: {
        responsibilities: {
          title: "Responsibilities",
          content: [
            "Led the frontend team: delegated tasks, mentored junior developers, and kept the workflow running.",
            "Reviewed code to keep quality and standards consistent.",
            "Estimated iterations by scope, complexity, and resources.",
            "Made architectural decisions with the backend team to keep frontend and backend integration seamless.",
            "Built projects from scratch across several domains with TypeScript, React, Next.js, and Redux, using strapi.io and Spring Authorization Server as an OAuth2 provider."
          ]
        }
      }
    },
    {
      title: "Software Engineer",
      company: "Wiley",
      link: "https://www.wiley.com",
      time: "2021 - 2023",
      description:
        "Built React interfaces for Wiley's author-services platform in a Scrum team: new user flows, tests, UI documentation, and legacy cleanup.",
      highlights: [
        "Raised unit-test coverage from 60% to 85%.",
        "Introduced Storybook as the team's UI documentation."
      ],
      stack: ["JavaScript", "React", "Webpack", "Redux-Saga", "SASS"],
      product: {
        title: "Wiley Research Exchange (ReX)",
        link: "https://authorservices.wiley.com/"
      },
      print: {
        responsibilities: {
          title: "Responsibilities",
          content: [
            "Built new interfaces with React (classes and hooks), Redux-Saga, Node.js, SASS, and Webpack.",
            "Wrote unit tests with Jest and Enzyme.",
            "Wrote and maintained UI documentation in Storybook.",
            "Worked in a Scrum team with frontend and backend developers, QA engineers, and analysts.",
            "Reviewed code and improved existing products."
          ]
        },
        achievements: {
          title: "Achievements",
          content: [
            "Raised unit-test coverage from 60% to 85%, making releases more reliable and strengthening the CI/CD pipeline.",
            "Introduced Storybook, which made UI development faster and collaboration easier.",
            "Helped build a new user flow that exchanges data in real time with ScholarOne, PHENOM, and partner web applications.",
            "Removed all legacy code modules, shrinking the codebase and improving maintainability and performance."
          ]
        }
      }
    },
    {
      title: "Frontend Developer → Lead Specialist, Web Development & Design",
      company: "Rendez-Vous",
      link: "https://www.rendez-vous.ru",
      time: "2019 - 2021",
      /** Earlier role: one line on screen. */
      compact: true,
      description:
        "Built a design system from scratch, rebuilt the internal learning platform on it and moved it to React.",
      stack: ["JavaScript", "React", "Webpack", "Redux", "SASS"],
      product: {
        title: "Rendez-Vous eLearning platform",
        link: "https://do.rendez-vous.ru"
      },
      print: {
        responsibilities: {
          title: "Responsibilities",
          content: [
            "Designed and built clean, responsive interfaces.",
            "Built new projects with HTML5, CSS, Sass, Bootstrap, JavaScript, jQuery, and SQL.",
            "Brought React into new and existing projects.",
            "Maintained, optimized, and improved existing products."
          ]
        },
        achievements: {
          title: "Achievements",
          content: [
            "Built a design system from scratch and rebuilt the company's internal learning site on it.",
            "Moved the learning site from Bootstrap and jQuery to React.",
            "Built Manager's Tablet, a web app where managers plan upcoming sessions in real time, take notes, and follow their team's progress.",
            "Built Learning Calendar, a web app that tracks training enrollment in real time and prevents overbooked groups."
          ]
        }
      }
    },
    {
      title: "Web Developer",
      company: "RetroRadiator",
      link: "https://retroradiator.ru",
      time: "2017 - 2019",
      compact: true,
      description:
        "Built a new online store on 1C-Bitrix that tripled the inquiry conversion rate; ran the company sites, plugins, and SEO.",
      stack: ["JavaScript", "jQuery", "PHP", "Bootstrap"],
      print: {
        responsibilities: {
          title: "Responsibilities",
          content: [
            "Administered 1C-Bitrix sites and their templates.",
            "Built new company websites on 1C-Bitrix.",
            "Set up and integrated third-party plugins.",
            "Handled SEO and on-site optimization."
          ]
        },
        achievements: {
          title: "Achievements",
          content: [
            "Built a new online store.",
            "Tripled the online store's inquiry conversion rate.",
            "Standardized and automated how content is added to the site."
          ]
        }
      }
    }
  ],
  education: {
    title: "Moscow Technical School of Space Instrument Engineering",
    institution: "N.E. Bauman Moscow State Technical University",
    time: "2009 - 2013",
    field: "Automatic Control Systems, Technician"
  },
  skills: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Redux",
    "Zustand",
    "Tailwind CSS"
  ],
  testing: ["Jest", "Playwright", "Storybook"],
  tools: ["VS Code", "Vim", "Git", "Node.js", "Vite", "Webpack", "Figma"],
  sideProjects: [
    {
      title: "SpeedLink",
      link: "https://itigancov.github.io/speedlink/",
      description:
        "Chrome extension: hold Alt and press a key to open or switch to that key's page. Published on the Chrome Web Store.",
      stack: ["TypeScript", "React", "WXT", "Tailwind CSS", "Playwright"]
    },
    {
      title: "Pith",
      link: "https://itigancov.github.io/pith-site/",
      description:
        "Live-Markdown note editor for macOS: a global hotkey panel with a note stack, search and trash.",
      stack: ["Swift", "AppKit", "TextKit 2"]
    },
    {
      title: "Phosglow",
      link: "https://github.com/itigancov/phosglow",
      description:
        "Green phosphor CRT theme for terminals and AI coding tools, with an optional CRT shader for Ghostty.",
      stack: ["GLSL", "Shell"]
    }
  ]
};
