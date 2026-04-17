import { projectProps } from "./project.types";
import Link from "next/link";
import Image from "next/image";
import TechPill from "../../techpill";
import { FC } from "react";

const ProjectCard: FC<projectProps> = ({ path, thumbnail, alt, title, body, builtWith }) => {
    return (
        <li className="mb-12 rounded-md hover:bg-(--accent-muted) p-4">
            <Link
                className="flex gap-12"
                href={path ?? ""}
                target="_blank"
            >
                {thumbnail &&
                    <Image src={thumbnail} alt={alt ?? ""} />
                }
                <div className="flex flex-col gap-4">
                    <b>{title}</b>
                    <p>{body}</p>
                    <div className="flex gap-3">
                        {builtWith?.map((item) => {
                            return (
                                <TechPill key={item} title={item} />
                            )
                        })}
                    </div>
                </div>
            </Link>
        </li>
    )
}

export default ProjectCard;