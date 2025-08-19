import { ReachMeCard, NavLink } from '@/app/ui';
import { navlinkProps, reachMeProps } from '@/app/types';
import githubLogo from "@/public/github.svg"


const Sidebar = () => {
    const name = process.env.NAME ?? "Your Name"
    const ocupation = process.env.OCUPATION ?? "Your Ocupation"
    const description = process.env.DESCRIPTION ?? "A breif description"
    const githubPath = process.env.GITHUB ?? "#"

    const navlinkList: navlinkProps[] = [
        { path: '/', title: 'about', },
        { path: '', title: 'Experience', },
        { path: '', title: 'Projects', }
    ];

    const reachMeList: reachMeProps[] = [
        {
            path: githubPath,
            src: githubLogo,
            alt: 'github logo',
            title: 'Github',
            ariaLabel: 'Gihub (opens in a new tab)'
        }
    ]

    return (
        < header className='flex flex-col sticky py-24 justify-between lg:w-[48%]' >
            <div>
                <h1 className='text-4xl font-bold'>{name}</h1>
                <h2 className='mt-3 text-lg font-medium'>{ocupation}</h2>

                <p className='mt-4'>{description}</p>
                <nav >
                    <ul className='mt-16 w-max'>
                        {navlinkList.map((item: navlinkProps) => {
                            return (<NavLink key={item.title} path={item.path} title={item.title} />)
                        })}
                    </ul>
                </nav>
            </div>
            <div className='mr-3 mt-12 flex'>
                <ul>
                    {reachMeList.map((item: reachMeProps) => {
                        return (<ReachMeCard key={item.path} path={item.path} src={item.src} alt={item.alt} title={item.title} ariaLabel={item.ariaLabel} />)
                    })}
                </ul>
            </div>
        </header >
    )
}

export default Sidebar;