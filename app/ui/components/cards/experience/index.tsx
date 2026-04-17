import { FC } from "react";
import { xpProps } from "./experience.types";
import Link from "next/link";
import TechPill from "../../techpill";

const XpCard: FC<xpProps> = ({ path, title, body, techs, pastPositions, duration, company, period, local, skills }) => {
    return (<>
        <li className="mb-12 rounded-xs flex gap-8">
            <div className="flex">
                <p className="uppercase [writing-mode:sideways-lr] text-end pt-1">{duration}</p>
            </div>

            <div className="flex flex-col gap-4">
                <div>
                    <b>{title}</b>
                    {pastPositions &&
                        pastPositions.map((item) => {
                            return <p key={item}>{item}</p>
                        })}
                    <p className=""><Link
                        href={path}
                        target="_blank"
                    >{company}</Link> ~ {period}</p>
                    <p className="text-sm">{local}</p>
                </div>

                <p>{body}</p>
                <div className="flex gap-3">
                    {skills?.map((item) => {
                        return (
                            <TechPill key={title} title={item} />
                        )
                    })}
                </div>
            </div>
        </li>
    </>)
}

export default XpCard;