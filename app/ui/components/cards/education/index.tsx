import { FC } from "react";
import { educationProps } from './education.types'

const EducationCard: FC<educationProps> = ({ title, instituiton, conclusionYear }) => {
    return (
        <li className="mb-8">
            <div className="flex flex-col gap-1">
                <b>{title}</b>
                <p>{instituiton} · {conclusionYear}</p>
            </div>
        </li>
    )
}

export default EducationCard
