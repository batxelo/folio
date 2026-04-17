import { FC } from "react"
import { techPillProps } from "./techpill.types"

const TechPill: FC<techPillProps> = ({ title }) => {
    return (
        <p className="rounded-lg text-sm px-4 border-1 text-(--accent)">
            {title}
        </p>
    )
}

export default TechPill