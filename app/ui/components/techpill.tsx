import { techPillProps } from "@/app/types"

const TechPill = (props: techPillProps) => {
    return (
        <p className="rounded-lg text-sm px-4 border-1 text-[#86b0e8]">
            {props.name}
        </p>
    )
}

export default TechPill