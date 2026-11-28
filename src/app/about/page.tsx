'use client'

import TextSection from '@/components/common/TextSection'
import { twMerge } from 'tailwind-merge'
import { techIcons } from '@/utils/constant/TechIcons'
import { motion } from 'framer-motion'
import Image from 'next/image'
import ExperienceTimeline from '@/components/common/ExperienceTimelime'
import { experience } from '@/utils/constant/Experience'
import { LinkPreview } from '@/components/common/LinkPreview'
import { FaDownload } from 'react-icons/fa'

export default function About() {
  const fadeInAnimationVariants = {
    hidden: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.05 * index,
      },
    }),
  }

  return (
    <section className="text-black-primary">
      <TextSection icon="about" text="More About Me." />
      <div className="mx-auto mb-12 mt-8 flex flex-col items-center justify-center md:gap-10 lg:flex-row">
        <div className="relative aspect-auto h-60 w-60 items-baseline justify-center rounded-3xl border-4 border-black-primary bg-yellow-primary object-cover shadow-image-card shadow-black-primary md:h-96 md:w-1/2 xl:w-96">
          <div className="absolute right-0 flex h-12 w-16 translate-x-8 translate-y-6 items-center justify-center rounded-t-xl rounded-br-xl border-4 border-black-primary bg-orange-primary shadow-image-card shadow-black-primary md:h-16 md:w-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 md:h-12 md:w-12"
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              >
                <path
                  strokeDasharray={48}
                  strokeDashoffset={48}
                  d="M17 9v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z"
                >
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    dur="0.6s"
                    values="48;0"
                  />
                </path>
                <path
                  strokeDasharray={14}
                  strokeDashoffset={14}
                  d="M17 14H20C20.55 14 21 13.55 21 13V10C21 9.45 20.55 9 20 9H17"
                >
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    begin="0.6s"
                    dur="0.2s"
                    values="14;28"
                  />
                </path>
              </g>
              <mask id="lineMdCoffeeLoop0">
                <path
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2}
                  d="M8 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M12 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M16 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4"
                >
                  <animateMotion
                    calcMode="linear"
                    dur="3s"
                    path="M0 0v-8"
                    repeatCount="indefinite"
                  />
                </path>
              </mask>
              <rect
                width={24}
                height={0}
                y={7}
                fill="currentColor"
                mask="url(#lineMdCoffeeLoop0)"
              >
                <animate
                  fill="freeze"
                  attributeName="y"
                  begin="0.8s"
                  dur="0.6s"
                  values="7;2"
                />
                <animate
                  fill="freeze"
                  attributeName="height"
                  begin="0.8s"
                  dur="0.6s"
                  values="0;5"
                />
              </rect>
            </svg>
          </div>
          <Image
            src={'/evan.webp'}
            alt="Picture of the author"
            width={1000}
            height={1000}
            className="aspect-auto h-full w-full rounded-lg object-cover px-8"
          />
        </div>
        <div className="mt-5 flex flex-col items-center gap-5 md:mt-0 md:items-start lg:w-1/2">
          <p className="text-justify text-base text-secondary-text xl:text-lg">
            Hi, I&apos;m <b>Evan Jamaq</b>, an Informatics Engineering graduate
            from <b>Universitas Widyagama Malang</b>.
            <br />
            <br />I have hands-on experience as a{' '}
            <b>Full-Stack Developer Intern</b> at Klinik Widyagama Husada, where
            I contributed to developing and maintaining web-based systems. I
            also work as a <b>Freelance Web Developer</b>, building websites and
            digital solutions for businesses and individuals.
            <br />
            <br />
            Currently, I also work as a <b>Part-Time Coding Teacher</b> at
            Timedoor Academy, where I teach programming fundamentals and help
            students develop logical thinking and problem-solving skills.
            <br />
            <br />I am passionate about{' '}
            <b>software engineering, web development, and IT support</b>. I
            enjoy building responsive web applications, solving technical
            problems, and continuously improving my skills in technologies such
            as <b>PHP, Laravel, JavaScript, React.js, Node.js,</b> and{' '}
            <b>MySQL</b>.
          </p>
          <a
            href="/cv.pdf"
            download="Evan-Jamaq-CV.pdf"
            className="flex w-fit cursor-pointer items-center gap-2 rounded-xl border-2 border-black-primary bg-yellow-primary p-2 text-black-primary shadow-button shadow-black-primary hover:bg-orange-primary md:p-4"
          >
            <FaDownload aria-hidden="true" className="text-base md:text-xl" />
            <span className="text-xs font-semibold sm:text-sm md:text-lg">
              Download CV
            </span>
          </a>
        </div>
      </div>
      <TextSection
        icon="education"
        text="My Experience"
        classNames="mb-10 text-center"
      />
      <div className="mx-auto mb-10 flex grid-cols-9 flex-col p-2 text-blue-50 md:grid">
        {experience.map((data, index: number) => (
          <ExperienceTimeline position={index % 2 == 1} key={index} {...data} />
        ))}
      </div>
      <TextSection
        icon="stack"
        classNames="mt-10 xl:mt-28"
        text="Tech Stack I Use."
      />
      <div className="mt-5 flex flex-wrap justify-center justify-items-center gap-5 xl:gap-10 xl:px-40">
        {/* <TechTabs /> */}
        {techIcons.map((data, index) => {
          const Icons = data.icons
          return (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="animate"
              variants={fadeInAnimationVariants}
              viewport={{ once: true }}
              custom={index}
              className={twMerge(
                `flex h-24 w-24 flex-col items-center justify-center gap-y-2 rounded-2xl border-2 bg-white duration-150 hover:scale-105 hover:border-black-primary hover:shadow-button-card md:h-36 md:w-36 md:p-4`,
              )}
            >
              <Icons
                className={twMerge(`text-4xl text-black-primary md:text-6xl`)}
              />
              <p className="text-base font-bold text-black-primary md:text-xl">
                {data.name}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
