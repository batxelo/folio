import { navlinkProps } from "@/app/types";
import Link from "next/link";

const NavLink = (props: navlinkProps) => {
    return (
        <>
            <li className="py-3">
                <Link
                    href={props.path}
                    className="flex items-center text-xs font-bold uppercase"
                    onClick={() => props.setActive?.(props.path)}>
                    <hr className={`mr-4 h-px ${props.path === props.activePath ? "w-12" : "w-8"}`} />
                    {props.title}
                </Link>
            </li>
        </>
    );
};

export default NavLink