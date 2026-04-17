import { FC } from "react";
import { xpProps } from "./experience.types";
import Link from "next/link";

const XpCard: FC<xpProps> = ({ path, title, body, techs, pastPositions, duration, company, period, local, skills }) => {
    return (<>
        <li className="mb-12 rounded-xs">
            <Link
                className="flex gap-8"
                href={path}
                target="_blank"
            >
                <div className="flex">
                    <p className="uppercase [writing-mode:sideways-lr] text-end pt-1">{duration}</p>
                </div>

                <div className="flex flex-col gap-4">
                    <div>
                        <b>{title}</b>
                        {pastPositions && pastPositions.map((item) => {
                            return <p key={item}>{item}</p>
                        })}
                        <p className="">{company} ~ {period}</p>
                        <p className="text-sm">{local}</p>
                    </div>

                    <p>{body}</p>
                    <div className="flex gap-3">
                        {techs?.map((item) => {
                            return (
                                <p
                                    key={item}
                                    className="rounded-lg border-1 text-sm px-4 text-(--accent)">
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