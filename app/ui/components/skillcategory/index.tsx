import { FC } from 'react'
import { skillCategoryProps } from '@/app/ui/components/skill/skill.types'
import Skill from '@/app/ui/components/skill'

const SkillCategory: FC<skillCategoryProps> = ({ category, skills }) => {
    return (
        <li className="flex flex-col gap-2">
            <p className="text-xs font-medium uppercase tracking-widest text-foreground/50">
                {category}
            </p>
            <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                    <Skill key={skill.title} title={skill.title} />
                ))}
            </div>
        </li>
    )
}

export default SkillCategory
