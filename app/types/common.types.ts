export type navlinkProps = {
    path: string,
    title: string,
    activePath?: string,
    setActive?: (value: string) => void
}

export type socialMediaProps = {
    path: string,
    src: string,
    alt: string,
    title: string,
    ariaLabel: string,
}

export type pLinkProps = {
    title: string,
    path: string,
    className?: string,
    newTab?: boolean
}

export type xpProps = {
    title: string,
    path: string,
    body: string,
    durantion: string,
    pastPositions?: string[],
    techs?: string[],
}

export type projectProps = {
    path?: string,
    title: string,
    body: string,
    thumbnail?: string,
    alt?: string,
    techs?: string[],
}

export type projectRowProps = {
    year: number,
    title: string,
    madeAt?: string,
    builtWih: string[],
    path: string,
}

export type techPillProps = {
    name: string,
}