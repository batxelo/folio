"use client";

import { navlinkProps } from "@/app/types";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = (props: navlinkProps) => {
    const pathname = usePathname()
    return (
        <>
            <li className="py-3">
                <Link
                    href={props.path}
                    className="flex items-center text-xs font-bold uppercase">
                    <hr className={`mr-4 h-px ${pathname === props.path ? "w-12" : "w-8"}`} />
                    {props.title}
                </Link>
            </li>
        </>
    );
};

export default NavLink