import { projectProps } from "@/app/types";
import Link from "next/link";
import Image from "next/image";
import TechPill from "../techpill";

const ProjectCard = (props: projectProps) => {
    return (
        <li className="mb-12 rounded-md hover:bg-(--accent-muted) p-4">
            <Link
                className="flex gap-12"
                href={props.path ?? ""}
                target="_blank"
            >
                {props.thumbnail &&
                    <Image src={props.thumbnail} alt={props.alt ?? ""} />
                }
                <div className="flex flex-col gap-4">
                    <b>{props.title}</b>
                    <p>{props.body}</p>
                    <div className="flex gap-3">
                        {props.techs?.map((item) => {
                            return (
                                <TechPill key={item} name={item} />
                            )
                        })}
                    </div>
                </div>
            </Link>
        </li>
    )
}

export default ProjectCard;