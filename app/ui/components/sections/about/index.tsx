import { PLink } from '@/app/ui'
import React from 'react'

const AboutSection = () => {
    const employer1 = "Webtech_"
    const employer2 = "Centro Infantil Progredir"
    const orbex = 'ORB3X'
    const employerPath1 = "https://Webtech.ao"
    const employerPath2 = "https://centroprogredir.com"
    const orbexPath = 'https://orb3x.com'

    return (
        <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24 lg:text-lg">
            <p className="mb-6">I&apos;m passionate about building systems and turning ideas into real, working solutions. While my main interests lean toward backend development and data analysis, I enjoy stepping into frontend work when a project calls for it.
                My work often sits at the intersection of design and engineering, where functionality, clarity, and usability come together.
            </p>
            <p className="mb-4">Right now, I&apos;m a Junior Developer at <PLink title={employer1} path={employerPath1} newTab /> and a Data Scientist at <PLink title={employer2} path={employerPath2} newTab />, my day to day tasks involve contributing to the development and maintenance of ongoing projects, as well as, dealing with data - from the database to the model development + studying Computer Engineering at ISPTEC. These roles have given me hands-on experience across different areas and a clearer sense of how real-world systems work.
            </p>
            <p className="mb-4">In my spare time, I&apos;m a Co-Founder of <PLink title={orbex} path={orbexPath} newTab />. If not, I&apos;m usually playing sports, experimenting with side projects, or diving into something new to learn. I like staying curious and exploring anything that helps me grow both as a developer/data scientist and as a person.
            </p>
        </section>
    )
}

export default AboutSection