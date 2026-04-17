export interface navlinkProps {
    path: string,
    title: string,
    activePath?: string,
    setActive?: (value: string) => void
}