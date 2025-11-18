import { navlinkProps } from "@/app/types";
import Link from "next/link";

const NavLink = (props: navlinkProps) => {
    return (
        <>
            <li className="py-3">
                <Link
                    href={props.path}
                    className={`group flex items-center text-xs font-bold uppercase ${props.path === props.activePath ? "text-gray-100" : "text-gray-400"}`}
                    onClick={() => props.setActive?.(props.path)}>
                    <hr className={`mr-4 h-px transition-all duration-200 ${props.path === props.activePath ? "w-16" : "w-8"} group-hover:w-16 group-hover:text-gray-100`} />
                    <p className="group-hover:text-gray-100">
                        {props.title}
                    </p>
                </Link>
            </li>
        </>
    );
};

export default NavLink