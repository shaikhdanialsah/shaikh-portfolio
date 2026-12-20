import { SiJavascript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { FaPython } from "react-icons/fa";
import { BiLogoFlask } from "react-icons/bi";
import { FaJava } from "react-icons/fa";

const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: '#main',
  title: 'shaikhdanial_',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'Shaikh Danial',
  highlights: [
    'Software engineer at Penril Datability',
    'Works in mobile and web development (React and React Native)',
    'Studied Information Technology',
  ],
  resume: 'https://drive.google.com/file/d/1JB1EGES05aQA1-rZEY_-a873_OhJZKoc/view',
  social: {
    linkedin: 'https://www.linkedin.com/in/shaikh-danial-shaikh-abdul-halim/',
    github: 'https://github.com/shaikhdanialsah',
  },
  contact:'https://wa.me/+60193409508'
}

const experience = [
  // experience can be added or removed
  // if there are no entries, Experience section won't show up
  // logo is optional - a path/URL to an image, otherwise the company initial is shown
  {
    role: 'Software Engineer',
    company: 'Penril Datability',
    start: 'July 2025',
    end: 'Present',
    highlights: [
      'Integrated eKYC into the MYA app for Al Rajhi Bank - mobile development',
      'Worked on the Credit Card Preferences module for Al Rajhi Bank - mobile development',
      'Worked on POC for monitoring system with Prometheus - web development',
    ],
    logo: '',
  },
  {
    role: 'Software Engineer Intern',
    company: 'Penril Datability',
    start: 'March 2025',
    end: 'June 2025',
    highlights: ['Contributed to the internal HRM system at Penril Datability - web development.'],
    logo: '',
  }
]

const education = [
  { program: 'Bachelor of Information Technology ', institution: 'Universiti Teknologi MARA Cawangan Perlis', period: '2022 - 2025', cgpa: '3.89' },
  { program: 'Foundation in Science ', institution: 'Universiti Teknologi MARA Dengkil', period: '2020 - 2021', cgpa: '3.44' }
]

const projects = [
  {
    name: 'AniRec+',
    description:
      'This is a platform to get anime recommendation and visualize anime data',
    stack: ['React', 'Flask', 'Data Visualization', 'Restful-API'],
    sourceCode: 'https://github.com/shaikhdanialsah/Anirec-Frontend',
    category: 'Final Year Project',
    livePreview: 'https://anirec.vercel.app/',
  },
  {
    name: 'MyTNB',
    description:
      'This mobile app project aims to help users to estimate their electricity bill based on current electricity rates.',
    stack: ['Java'],
    category: 'University Project',
    sourceCode: 'https://github.com/shaikhdanialsah/myTNB',
  },
  {
    name: 'Shoppink',
    description:
      'A web application that sells electronic items online',
    stack: ['PHP', 'Javascript', 'HTML'],
    sourceCode: 'https://github.com/shaikhdanialsah',
    category: 'University Project',
  },
]

const skills = [
  
  <span>JavaScript</span>,
  <div style={{fontSize:'30px'}}><SiJavascript /></div>,
  <span>TypeScript</span>,
  <div style={{fontSize:'30px'}}><SiTypescript /></div>,
  <span>React & React Native</span>,
  <div style={{fontSize:'30px'}}><FaReact /></div>,
  <span>Python</span>,
  <div style={{fontSize:'30px'}}><FaPython /></div>,
  <span>Flask</span>,
  <div style={{fontSize:'30px'}}><BiLogoFlask /></div>,
  <span>Java</span>,
  <div style={{fontSize:'30px'}}><FaJava /></div>,
]

const contact = {
  email: 'shaikhdanial02@gmail.com',
}

export { header, about, experience, education, projects, skills, contact }
