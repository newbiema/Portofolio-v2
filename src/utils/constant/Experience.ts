interface IExperience {
  title: string
  company: string
  type: string
  description: string
  date: string
  url?: string
}

export const experience: IExperience[] = [
  {
    title: 'Part-Time Coding Teacher',
    company: 'Timedoor Academy Kota Pasuruan',
    type: 'Work',
    description:
      'Teaching programming fundamentals to students through interactive and project-based learning. Guiding students in using coding platforms such as Scratch and Code.org while developing their logical thinking and problem-solving skills.',
    date: 'September 2026 - Present',
    url: 'https://timedooracademy.com/',
  },
  {
    title: 'Freelance Web Developer',
    company: 'LombokWeb.site',
    type: 'Freelance',
    description:
      'Developing responsive websites and landing pages for small businesses, organizations, and individual clients. Handling the development process from UI design and implementation to revisions and deployment using modern web technologies.',
    date: 'December 2025 - Present',
    url: 'https://lombokweb.site/',
  },
  {
    title: 'Full-Stack Developer Intern',
    company: 'Klinik Widyagama Husada',
    type: 'Internship',
    description:
      'Contributed to the development of a web-based system to support clinic operations and services. Implemented front-end and back-end features, collaborated on application testing, and performed troubleshooting and improvements.',
    date: 'November 2025 - January 2026',
  },
  {
    title: 'Website Development Intern',
    company: 'Sukma Tailor',
    type: 'Internship',
    description:
      'Designed and developed a responsive landing page using Tailwind CSS to showcase business services. Worked on website navigation, content structure, and user-friendly interfaces to support online inquiries and orders.',
    date: '2025',
  },
]
