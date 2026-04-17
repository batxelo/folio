import { FC } from "react"
import { projectProps } from "../project.types"
import TechPill from "@/app/ui/components/techpill"
import Link from "next/link"

const ProjectRow: FC<projectProps> = ({ year, title, madeAt, builtWith, path, pathTitle }) => {
    return <>
        <tr className="last:border-none">
            <td className="py-4 pr-4 align-top ">
                <div>{year}</div>
            </td>
            <td className="py-4 pr-4 align-top font-semibold">
                <div>{title}</div>
            </td>
            <td className="py-4 pr-4 align-top">
                <div>{madeAt}</div>
            </td>
            <td className="py-4 pr-4 align-top">
                <div>
                    <ul className="flex flex-wrap">
                        {builtWith.map((item) => {
                            return (
                                <li className="my-1 mr-1.5" key={item}>
                                    <TechPill title={item} />
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </td>
            <td>
                <Link href={path ?? ""}>{pathTitle}</Link>
            </td>
        </tr>
    </>
}

export default ProjectRow