import { ReachMeCard, NavLink } from '@/app/ui';
import { navlinkProps } from '@/app/types';

const Sidebar = () => {
    const navlinkList = [
        { path: '', title: 'about' },
        { path: '', title: 'Experience' },
        { path: '', title: 'Projects' }
    ];

    const reachlinkList = []

    return (
        <header className='flex flex-col sticky py-24 justify-between'>
            <div>
                <h1 className='text-4xl font-bold'>Marcelo Bastos</h1>
                <h2 className='mt-3 text-lg font-medium'>Software Developer & Data Scientist</h2>

                <p className='mt-4'>I like data and challenges</p>
                <nav>
                    <ul className='mt-16 w-max'>
                        {navlinkList.map((item: navlinkProps) => {
                            return (<NavLink key={item.title} path={item.path} title={item.title} />)
                        })}
                    </ul>
                </nav>
            </div>
            <ul>
                {/* {reachlinkList.map()} */}
                <ReachMeCard />
            </ul>
        </header>
    )
}

export default Sidebar;