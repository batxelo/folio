"use client";

import { ReachMeCard, NavLink } from '@/app/ui';
import { navlinkProps, reachMeProps } from '@/app/types';
import { usePathname } from 'next/navigation';
import githubLogo from "@/public/github.svg"


const Sidebar = () => {
    const pathname = usePathname()

    const navlinkList: navlinkProps[] = [
        { path: '', title: 'about', isActive: pathname === '/' ? true : false },
        { path: '', title: 'Experience', isActive: false },
        { path: '', title: 'Projects', isActive: false }
    ];

    const reachMeList: reachMeProps[] = [
        {
            path: 'https://github.com/mbstxs',
            src: githubLogo,
            alt: 'github logo',
            title: 'Github',
            ariaLabel: 'Gihub (opens in a new tab)'
        }
    ]

    return (
        <header className='flex flex-col sticky py-24 justify-between'>
            <div>
                <h1 className='text-4xl font-bold'>Marcelo Bastos</h1>
                <h2 className='mt-3 text-lg font-medium'>Software Developer & Data Scientist</h2>

                <p className='mt-4'>I like data and challenges</p>
                <nav >
                    <ul className='mt-16 w-max'>
                        {navlinkList.map((item: navlinkProps) => {
                            return (<NavLink key={item.title} path={item.path} title={item.title} isActive={item.isActive} />)
                        })}
                    </ul>
                </nav>
            </div>
            <div className='mb-16 flex'>
                <ul>
                    {reachMeList.map((item: reachMeProps) => {
                        return (<ReachMeCard key={item.path} path={item.path} src={item.src} alt={item.alt} title={item.title} ariaLabel={item.ariaLabel} />)
                    })}
                </ul>
            </div>
        </header>
    )
}

export default Sidebar;