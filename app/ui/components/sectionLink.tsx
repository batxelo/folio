import { sectionBtnProps } from "@/app/types"
import Link from "next/link"

const SectionBtn = (props: sectionBtnProps) => {
    return (<>
        <Link
            href={props.path}
            target="_blank"
            aria-label="(opens in a new tab)"
            className="hover:underline underline-offset-6"
        >
            <b>{props.title}</b>
        </Link>
    </>)
}

export default SectionBtn