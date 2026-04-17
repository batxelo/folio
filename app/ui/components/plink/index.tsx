import { FC } from "react";
import { pLinkProps } from "./plink.types";
import Link from "next/link"

const PLink: FC<pLinkProps> = ({ path, newTab, className, title }) => {
    return <>
        <Link
            href={path}
            target={newTab ? "_blank" : "_self"}
            aria-label="(opens in a new tab)"
            className={className}
        >
            <b>{title}</b>
        </Link>
    </>
}

export default PLink;