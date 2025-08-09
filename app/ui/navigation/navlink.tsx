import { navlinkProps } from "@/app/types";
import Link from "next/link";

const NavLink = (props: navlinkProps) => {
    return (
        <>
            <li>
                <span className='mr-4 h-px w-8'></span>
                <Link
                    href={props.path}
                    className='text-xs font-bold uppercase'>
                    {props.title}
                </Link>
            </li>
        </>
    );
};

export default NavLink