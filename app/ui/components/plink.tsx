import { pLinkProps } from "@/app/types";
import Link from "next/link"

const PLink = (props: pLinkProps) => {
    return <>
        <Link
            href={props.path}
            target={props.newTab ? "_blank" : "_self"}
            aria-label="(opens in a new tab)"
            className={props.className}
        >
            <b>{props.title}</b>
        </Link>
    </>
}

export default PLink;