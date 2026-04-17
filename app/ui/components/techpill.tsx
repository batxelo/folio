import { techPillProps } from "@/app/types"

const TechPill = (props: techPillProps) => {
    return (
        <p className="rounded-lg text-sm px-4 border-1 text-(--accent)">
            {props.name}
        </p>
    )
}

export default TechPill