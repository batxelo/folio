"use client"

import { SocialMediaCard, NavLink } from '@/app/ui';
import { navlinkProps, socialMediaProps } from '@/app/types';
import githubLogo from "@/public/github.svg"
import kaggleLogo from "@/public/kaggle.svg"
import mailLogo from "@/public/mail.svg"
import { useEffect, useState } from 'react';


const Sidebar = () => {
    const githubPath = "https://github.com/mbstxs"
    const kagglePath = "https://www.kaggle.com/mbstxs"
    const email = "mailto:" + "spinets.adjunct03@icloud.com"


    const [active, setActive] = useState("");





    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        if (id) {
                            setActive("#" + id);
                        }
                    }
                });
            },
            {
                rootMargin: "-40% 0px -40% 0px", // triggers near middle
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();


    }, []);


    const navlinkList: navlinkProps[] = [
        { path: '#about', title: 'about', },
        { path: '#experience', title: 'Experience', },
        { path: '#projects', title: 'Projects', }
    ];

    const reachMeList: socialMediaProps[] = [
        {
            path: githubPath,
            src: githubLogo,
            alt: 'github logo',
            title: 'Github',
            ariaLabel: 'Gihub (opens in a new tab)'
        },
        {
            path: kagglePath,
            src: kaggleLogo,
            alt: 'kaggle logo',
            title: 'Kaggle',
            ariaLabel: 'Kaggle (opens in a new tab)',
        },
        {
            title: 'Email',
            path: email,
            src: mailLogo,
            alt: 'Email',
            ariaLabel: 'Email',
        }
    ]

    return (
        < header className='lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:flex-col lg:py-24 lg:w-[48%] lg:justify-between' >
            <div>
                <h1 className='text-4xl font-bold sm:text-5xl'>Marcelo Bastos</h1>
                <h2 className='mt-3 text-lg font-medium sm:text-xl'>Software Developer & Data Scientist</h2>

                <p className='mt-4 max-w-xs'>Sometimes I code, sometimes I look for a needle in a field of haystacks.</p>
                <nav className='nav hidden lg:block'>
                    <ul className='mt-16 w-max'>
                        {navlinkList.map((item: navlinkProps) => {
                            return (<NavLink key={item.title} path={item.path} title={item.title} activePath={active} setActive={setActive} />)
                        })}
                    </ul>
                </nav>
            </div>
            <ul className='ml-1 mt-8 items-center flex'
                aria-label='Social Media'>
                {reachMeList.map((item: socialMediaProps) => {
                    return (<SocialMediaCard key={item.path} path={item.path} src={item.src} alt={item.alt} title={item.title} ariaLabel={item.ariaLabel} />)
                })}
            </ul>
        </header >

    )
}

export default Sidebar;