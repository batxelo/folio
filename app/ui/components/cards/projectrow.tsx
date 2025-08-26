import { projectRowProps } from "@/app/types"
import TechPill from "../techpill"

const ProjectRow = (props: projectRowProps) => {
    return <>
        <tr className="last:border-none">
            <td className="py-4 pr-4 align-top ">
                <div>{props.year}</div>
            </td>
            <td className="py-4 pr-4 align-top font-semibold">
                <div>{props.title}</div>
            </td>
            <td className="py-4 pr-4 align-top">
                <div>{props.madeAt}</div>
            </td>
            <td className="py-4 pr-4 align-top">
                <div>
                    <ul className="flex flex-wrap">
                        {props.builtWih.map((item) => {
                            return (
                                <li className="my-1 mr-1.5" key={item}>
                                    <TechPill name={item} />
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </td>
            <td>
                <div>{props.path}</div>
            </td>
        </tr>
    </>
}

export default ProjectRow