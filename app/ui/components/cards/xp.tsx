import { xpProps } from "@/app/types";
import Link from "next/link";

const XpCard = (props: xpProps) => {
    return (<>
        <div className="hover:bg-slate-100 rounded-xs">
            <Link
                className="flex gap-12"
                href={props.path}
                target="_blank"
            >
                <p>{props.durantion}</p>
                <div className="flex flex-col gap-4">
                    <b>{props.title}</b>
                    <p>{props.body}</p>
                    <div className="flex gap-3">
                        {props.techs.map((item) => {
                            return (
                                <p
                                    key={item}
                                    className="rounded-lg text-sm px-4 bg-violet-400">
                                    {item}
                                </p>
                            )
                        })}
                    </div>
                </div>
            </Link>
        </div>
    </>)
}

export default XpCard;