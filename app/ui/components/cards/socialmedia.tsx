import { socialMediaProps } from "@/app/types"
import Link from "next/link"
import Image from "next/image"

const SocialMediaCard = (props: socialMediaProps) => {
    return (
        <Link
            href={props.path}
            target="_blank"
            aria-label={props.ariaLabel}
            title={props.title}>
            <Image
                priority
                src={props.src}
                alt={props.alt}
                height={28}
                width={28} />
        </Link>
    )
}

export default SocialMediaCard