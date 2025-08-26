import { xpProps } from "@/app/types";
import Link from "next/link";

const XpCard = (props: xpProps) => {
    return (<>
        <li className="mb-12 rounded-xs">
            <Link
                className="flex gap-8"
                href={props.path}
                target="_blank"
            >
                <p className="uppercase [writing-mode:sideways-lr] text-end pt-1">{props.durantion}</p>
                <div className="flex flex-col gap-4">
                    <b>{props.title}</b>
                    {props.pastPositions && props.pastPositions.map((item) => {
                        return <p key={item}>{item}</p>
                    })}
                    <p>{props.body}</p>
                    <div className="flex gap-3">
                        {props.techs?.map((item) => {
                            return (
                                <p
                                    key={item}
                                    className="rounded-lg border-1 text-sm px-4 text-[#86b0e8]">
                                    {item}
                                </p>
                            )
                        })}
                    </div>
                </div>
            </Link>
        </li>
    </>)
}

export default XpCard;