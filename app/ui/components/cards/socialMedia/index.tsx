import { socialMediaProps } from "./socialmedia.types"
import Link from "next/link"
import Image from "next/image"
import { FC } from "react"

const SocialMediaCard: FC<socialMediaProps> = ({ path, ariaLabel, title, src, alt }) => {
    return (
        <Link
            href={path}
            target="_blank"
            aria-label={ariaLabel}
            title={title}>
            <Image
                priority
                src={src}
                alt={alt}
                height={28}
                width={28} />
        </Link>
    )
}

export default SocialMediaCard