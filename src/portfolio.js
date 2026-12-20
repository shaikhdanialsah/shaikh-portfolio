import GitHubIcon from '@mui/icons-material/GitHub';

const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: '#main',
  title: 'shaikhdanial_',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'Shaikh Danial',
  highlights: [
    'Studied Information Technology',
    'Software engineer at Penril Datability',
    'Builds web apps with React and Flask',
    'Practical and detail-oriented',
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
    logo: '',
  },
  {
    role: 'Software Engineer Intern',
    company: 'Penril Datability',
    start: 'March 2025',
    end: 'June 2025',
    logo: '',
  }
]

const education = [
  { program: 'Information Technology', institution: '', period: '' },
]

const projects = [
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: 'AniRec+',
    description:
      'This is a platform to get anime recommendation and visualize anime data',
    stack: ['React', 'Flask', 'Data Visualization', 'PostgreSQL', 'Scikit-learn', 'Vercel', 'Restful-API'],
    sourceCode: 'https://github.com/shaikhdanialsah/Anirec-Frontend',
    livePreview: 'https://anirec.vercel.app/',
  },
  {
    name: 'MyTNB',
    description:
      'This mobile app project aims to help users to estimate their electricity bill based on current electricity rates.',
    stack: ['Java'],
    sourceCode: 'https://github.com/shaikhdanialsah/myTNB',
  },
  {
    name: 'Shoppink',
    description:
      'A web application that sells electronic items online',
    stack: ['PHP', 'MySQL', 'Javascript', 'HTML'],
    sourceCode: 'https://github.com/shaikhdanialsah',
    livePreview: 'http://shoppink.infinityfreeapp.com/shoppink/index.php',
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  <span><GitHubIcon style={{fontSize:'30px'}}/></span>,
  <span>JavaScript</span>,
  <span>React</span>,
  <span>Python</span>,
  <span>Flask</span>,
  <span>Java</span>
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'shaikhdanial02@gmail.com',
}

export { header, about, experience, education, projects, skills, contact }
