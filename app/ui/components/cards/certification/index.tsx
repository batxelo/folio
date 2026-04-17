import React, { FC } from 'react'
import { certificationProps } from './certification.types'

const Certification: FC<certificationProps> = ({ title, instituition, conclusionDate, path, status }) => {
    return (
        <div>
            <p>{title}</p>
            <p className='text-sm'>{instituition}</p>
            {conclusionDate ? <p>{conclusionDate}</p> : <p>status: {status}</p>}
        </div>
    )
}

export default Certification