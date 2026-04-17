import { Certifications } from '@/app/data'
import React from 'react'
import { CertificationCard } from '@/app/ui'

const CertificationsSection = () => {
    return (
        <section id="certifications" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <ul className='list-style-none'>
                {Certifications.map((item) => {
                    return <CertificationCard
                        key={item.title}
                        title={item.title}
                        instituition={item.instituition}
                        path={item.path}
                        conclusionDate={item.conclusionDate}
                        status={item.status} />
                })}
            </ul>
        </section>
    )
}

export default CertificationsSection