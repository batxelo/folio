import React, { FC } from 'react'
import { skillProps } from './skill.types'

const Skill: FC<skillProps> = ({ title }) => {
    return (
        <p className='text-(--accent) border-b border-(--accent)'>{title}</p>
    )
}

export default Skill