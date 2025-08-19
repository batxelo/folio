import { pLinkProps } from "@/app/types";
import Link from "next/link"

const PLink = (props: pLinkProps) => {
    return <>
        <Link
            href={props.path}
            target="_blank"
            aria-label="(opens in a new tab)"
        >
            <b>{props.title}</b>
        </Link>
    </>
}

export default PLink;