import { navlinkProps } from "./navlink.types";
import Link from "next/link";
import { FC } from "react";

const NavLink: FC<navlinkProps> = ({ path, title, activePath, setActive }) => {
    return (
        <>
            <li className="py-3">
                <Link
                    href={path}
                    className={`group flex items-center text-xs font-bold uppercase ${path === activePath ? "text-gray-100" : "text-gray-400"}`}
                    onClick={() => setActive?.(path)}>
                    <hr className={`mr-4 h-px transition-all duration-200 ${path === activePath ? "w-16" : "w-8"} group-hover:w-16 group-hover:text-gray-100`} />
                    <p className="group-hover:text-gray-100">
                        {title}
                    </p>
                </Link>
            </li>
        </>
    );
};

export default NavLink