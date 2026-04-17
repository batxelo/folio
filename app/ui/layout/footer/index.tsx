import React from 'react'
import { PLink } from '../..'

const Footer = () => {
    return (
        <footer>
            <p>something.something inspired me to do it.</p>
            <p>made it using <PLink title="VS CODE" path="https://code.visualstudio.com" newTab={true} /> | <PLink title="Next.js" path="https://nextjs.org" newTab={true} /></p>
            <p>this layout was <b>HEAVILY</b> inspired on B. Chiang&apos;s V4</p>
        </footer>
    )
}

export default Footer