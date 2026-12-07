import { IconTelegram } from "@/components/icons/IconTelegram";
import { Github, Linkedin } from "lucide-react";

export const CV_DATA = {
  photoLink:
    "https://avatars.githubusercontent.com/u/93081413?s=400&u=035ed2b90f29dc4afc7bfacd5317ff8e969e1aef&v=4",
  name: "Igor Tigancov",
  location: {
    title: "Georgia, Tbilisi",
    link: "https://maps.app.goo.gl/P4zb79Wm83oAuQRm9"
  },
  description:
    "Senior Frontend Engineer focused on architecture, scalable systems, and engineering quality, with prior Tech Lead experience.",
  summary: {
    description: [
      "Focused on building scalable and maintainable frontend systems across complex product environments.",
      "Experienced working with large monorepos, shared libraries, internal tooling, and architecture decisions that improve developer experience and product reliability.",
      "Strong attention to consistency, code quality, and reducing unnecessary complexity across engineering workflows and user interfaces."
    ],
    details: [
      "I'm a Senior Frontend Engineer focused on building scalable, maintainable systems — not just features.",
      "I work across the boundary of UI and architecture: from complex interfaces to internal libraries and monorepo ecosystems. My goal is always the same — to make systems simpler, faster, and easier to work with over time.",
      "I tend to go deep into details. Clean abstractions, consistency, and developer experience matter to me as much as end-user experience. With a background in UI/UX design, I care about both how systems work and how they feel.",
      "Previously worked as a Tech Lead, but I'm most effective in hands-on roles where I can directly influence architecture and engineering quality.",
      "Core stack: React, TypeScript, modern frontend tooling"
    ]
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
        name: "Github",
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
        "Working on a web-based platform for restaurants and restaurant administrators as part of a large-scale food delivery service. Due to NDA restrictions, project details remain confidential.",
      stack: ["Typescript", "JavaScript", "React", "Redux", "Jest"],
      print: {
        responsibilities: {
          title: "My responsibilities:",
          content: [
            "Developing new features and enhancing the admin-facing interface to improve usability, performance, and user satisfaction.",
            "Making architectural decisions to ensure the frontend codebase is scalable, maintainable, and robust.",
            "Writing and maintaining comprehensive test coverage, including unit tests, hermetic integration tests, and end-to-end (E2E) tests, to ensure product reliability.",
            "Collaborating with cross-functional teams—including backend engineers and product managers—to deliver high-quality features efficiently.",
            "Conducting code reviews and mentoring junior developers, promoting clean code principles and engineering best practices.",
            "Contributing to developer experience improvements by identifying performance bottlenecks, refactoring legacy code, and optimizing CI/CD processes."
          ]
        }
      }
    },
    {
      title: "Lead Frontend Developer",
      company: "DAAC Digital",
      link: "https://daacdigital.com",
      time: "2023 - Present",
      description:
        "Lead the team, contribute, conduct code reviews, collaborate with the backend team and implement new technologies.",
      stack: ["Typescript", "React", "Next.js", "Zustand", "TailwindCSS"],
      print: {
        responsibilities: {
          title: "My responsibilities:",
          content: [
            "Active participation in projects as a Senior Frontend Developer, contribute expertise and technical guidance.",
            "Performing code reviews to ensure code quality, adherence to coding standards, and best practices.",
            "Estimating project iterations, considering factors such as scope, complexity, and resources required.",
            "Taking the lead in managing and coordinating the Frontend team, providing mentorship to junior developers, delegating tasks and ensuring efficient workflow.",
            "Developing applications using technologies such as JavaScript/TypeScript, HTML, CSS, SASS, React.js/Next.js, Redux, Webpack, and Git.",
            "Collaborating with the backend team to make architectural decisions and ensure seamless integration between frontend and backend components.",
            "Embracing new technologies and frameworks, utilizing them effectively in projects developed from scratch.",
            "Handling the responsibility of working on diverse projects spanning multiple domains, providing fresh challenges and opportunities for growth.",
            "Utilizing tools and technologies such as strapi.io and Spring Authorization Server as OAuth2 provider to enhance project functionalities and capabilities."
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
        "Built React interfaces, wrote tests, collaborated in Scrum and achieved higher test coverage, efficient Storybook implementation, contributed to a new user flow and removed legacy code to improve project performance.",
      stack: ["JavaScript", "React", "Webpack", "Redux-Saga", "SASS"],
      print: {
        responsibilities: {
          title: "My responsibilities:",
          content: [
            "Developing new interfaces in React stack (Classes / Hooks), Redux-Saga, Node.js, SASS, Webpack, Git.",
            "Writing unit tests (Jest, Enzyme).",
            "Writing and supporting of UI documentation (Storybook).",
            "Team work with frontend and backend developers, testers and analysts on the Scrum methodology.",
            "Conducting code reviews.",
            "Support, optimization and improvement of the company's existing solutions."
          ]
        },
        achievements: {
          title: "My achievements:",
          content: [
            "Increase project unit-test coverage from 60% to 85%, that helped to ensure the quality, reliability of the application and improved CI/CD processes.",
            "Successful implementation of Storybook in a project that leads to improved efficiency, better collaboration, and a higher quality end product.",
            "Participation in the creation of a new flow for users, which automatically allows you to transfer and retrieve information from services, such as ScholarOne and PHENOM, and web applications of partner companies in real time. ",
            "Removing all legacy code modules, that reduced the overall size of the codebase, improved the maintainability, performance, and future-proofing of a project."
          ]
        }
      }
    },
    {
      title:
        "Frontend Developer → Leading specialist in web development and web design",
      company: "Rendez-Vous",
      link: "https://www.rendez-vous.ru",
      time: "2019 - 2021",
      description:
        "Updated UI design, implemented React, and optimized solutions including a design system and a real-time workout tracking app.",
      stack: ["JavaScript", "React", "Webpack", "Redux", "SASS"],
      print: {
        responsibilities: {
          title: "My responsibilities:",
          content: [
            "Designing and developing clean and adaptive interfaces with minimal responsiveness.",
            "Development of new projects in the stack of HTML5, CSS, Sass, Bootstrap, JavaScript, jQuery, xQuery, SQL.",
            "Implementing React into new and existing projects.",
            "Supporting, optimizing and improving the company's existing solutions."
          ]
        },
        achievements: {
          title: "My achievements:",
          content: [
            "Creating a design system from scratch.",
            "Complete revision of the company's internal educational website with the application of the created design system.",
            "Introduction of new technologies into the design of the training site of the company: Bootstrap, jQuery with subsequent implementation of React.",
            "Creation of a web application 'Individual manager's tablet'. The application allows managers to plan upcoming lessons in real time, add notes, and see the progress and effectiveness of their subordinates.",
            "Creating the Learning Calendar web application. This application allows real-time tracking of employee enrollment for training, which avoids overcrowding of training groups."
          ]
        }
      }
    },
    {
      title: "Wev Developer",
      company: "RetroRadiator",
      link: "https://retroradiator.ru",
      time: "2017 - 2019",
      description:
        "Administered and developed website on CMS 1C-Bitrix, implemented plugins and optimized SEO, including creating a successful online store and increasing conversions.",
      stack: ["JavaScript", "jQuery", "PHP", "Bootstrap"],
      print: {
        responsibilities: {
          title: "My responsibilities:",
          content: [
            "Administration of sites based on CMS 1C-Bitrix, work with templates.",
            "Development of new company websites based on CMS 1C-Bitrix.",
            "Setup and implementation of third-party plugins.",
            "SEO promotion and internal optimization of websites."
          ]
        },
        achievements: {
          title: "My achievements:",
          content: [
            "Development of a new online store website.",
            "Increased the conversion rate of the appeals through the online store by 3 times.",
            "Complete overhaul of the filling logic of the site. Standardization and automation of the process of filling the site."
          ]
        }
      }
    }
  ],
  education: {
    title:
      "Moscow Technical School of Space Instrument Engineering N.E. Bauman Moscow State Technical University",
    time: "2009 - 2013",
    field: "Automatic Control Systems, Technician"
  },
  skills: [
    "Typescript",
    "Javascript",
    "React",
    "Next.js",
    "Redux",
    "Zustand",
    "Tailwind CSS"
  ],
  tools: ["VS Code", "Vim", "Git", "Node.js", "Vite", "Webpack", "Figma"],
  projects: [
    {
      title: "SpeedLink",
      link: "https://itigancov.github.io/speedlink/",
      description:
        "Chrome extension: hold Alt and press a key to open or switch to that key's page. Published on the Chrome Web Store.",
      badges: [
        "Side project",
        "TypeScript",
        "React",
        "WXT",
        "Tailwind CSS",
        "Playwright"
      ]
    },
    {
      title: "Pith",
      link: "https://itigancov.github.io/pith-site/",
      description:
        "Live-Markdown note editor for macOS: a global hotkey panel with a note stack, search and trash.",
      badges: ["Side project", "Swift", "AppKit", "TextKit 2"]
    },
    {
      title: "Phosglow",
      link: "https://github.com/itigancov/phosglow",
      description:
        "Green phosphor CRT theme for terminals and AI coding tools, with an optional CRT shader for Ghostty.",
      badges: ["Side project", "GLSL", "Shell", "Design"]
    },
    {
      title: "Doctrina eLearning platform",
      link: "https://doc.daacdigital.com/doctrina-auth/login",
      description: "Internal educational platform for DAAC Digital employees",
      badges: ["Typescript", "React", "Next.js", "Zustand", "Tailwind CSS"]
    },
    {
      title: "Wiley Research Exchange (ReX)",
      link: "https://authorservices.wiley.com/",
      description:
        "Platform that connects researchers, reviewers, and editors to streamline the publication process",
      badges: ["JavaScript", "React", "Webpack", "Redux-Saga", "SASS"]
    },
    {
      title: "Rendez-Vous eLearning platform",
      link: "https://do.rendez-vous.ru",
      description: "Internal educational platform for Rendez-Vous employees",
      badges: ["JavaScript", "React", "Webpack", "Redux", "SASS"]
    },
    {
      title: "RetroRadiator online store",
      link: "https://retroradiator.ru/",
      description: "Online store",
      badges: ["JavaScript", "jQuery", "PHP", "Bootstrap"]
    }
  ]
};
