import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  NEXUSEDU,
  Craftelio,
  threejs,
  Modischool,
  CHARUSAT,
  
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Education",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
  title: "10th Standard",
  companyName: "Your School Name",
  icon: Modischool, 
  iconBg: "#383E56",
  date: "2016 - 2017",
  points: [
    "Completed 10th grade with Science and Mathematics as core subjects.",
    "Built a strong foundation in logical reasoning, problem-solving, and analytical thinking.",
  ],
},
{
  title: "12th Science",
  companyName: "Your Higher Secondary School Name",
  icon: Modischool, 
  iconBg: "#E6DEDD",
  date: "2018 - 2019",
  points: [
    "Completed 12th grade with a focus on Physics, Chemistry, and Mathematics (PCM).",
    "Developed interest in technology, programming, and engineering concepts.",
  ],
},
{
  title: "Bachelor of Technology in Computer Engineering",
  companyName: "Charotar University of Science and Technology",
  icon: CHARUSAT, 
  iconBg: "#383E56",
  date: "2019 - 2023",
  points: [
    "Studied core subjects including Data Structures, Algorithms, DBMS, Operating Systems, and Computer Networks.",
    "Built projects using web technologies such as React, Node.js, and MongoDB.",
    "Participated in hackathons and coding competitions to enhance practical knowledge.",
    "Worked on academic and personal projects involving full-stack development.",
  ],
},

];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I truly appriciate the dedication of work and hardwork done by him during his internship",
    name: "Masum Patel",
    designation: "CEO",
    company: "Agevole Innovation",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like he does.",
    name: "Sagar",
    designation: "CEO",
    company: "Bariny Beams",
    
  },
];

const projects: TProject[] = [
  {
    name: "Craftelio",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: ".NET",
        color: "blue-text-gradient",
      },
      {
        name: "Mvc Architrcture",
        color: "green-text-gradient",
      },
      {
        name: "Mysql",
        color: "pink-text-gradient",
      },
    ],
    image: Craftelio,
    sourceCodeLink: "https://github.com/Abhayhindocha/Craftelio",
  },
  {
    name: "Nexus Edu (Online Test Portal)",
    description:
      "Web application that enables students to take online tests with automated evaluation, result generation, and an admin panel for managing questions, users, and test schedules.",
      tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "Nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: NEXUSEDU,
    sourceCodeLink: "https://github.com/MeetGangani/KrptoExam",
  },  
];

export { services, technologies, experiences, testimonials, projects };
