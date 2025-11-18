import { projectRowProps } from "../types";
import { PLink, ProjectRow } from "../ui";
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Archive",
    robots: {
        index: false,
        follow: true
    }
}

const ArchivePage = () => {
    const name = process.env.NAME ?? ""

    const projectList: projectRowProps[] = [
        {
            year: 2022,
            title: "SWEG - IOS",
            madeAt: "Webtech_",
            builtWih: ["SwiftUI"],
            path: ""
        },
    ]
    return (<>
        <div className="lg:pt-24">
            <PLink
                title={'<- ' + name}
                path="/"
                className="mb-2"
            />
            <h1 className="text-4xl font-bold">All Projects</h1>
            <table className="mt-12 w-full top-0 border-colapse">
                <thead className="sticky border-b px-6 py-5">
                    <tr className="font-semibold text-sm text-left">
                        <th className="py-4 pr-8">Year</th>
                        <th className="py-4 pr-8">Project</th>
                        <th className="py-4 pr-8">Made At</th>
                        <th className="py-4 pr-8">Built with</th>
                        <th className="py-4 pr-8">Link</th>
                    </tr>
                </thead>
                <tbody>
                    {projectList.map((item) => {
                        return (
                            <ProjectRow
                                key={item.title}
                                year={item.year}
                                title={item.title}
                                madeAt={item.madeAt}
                                builtWih={item.builtWih}
                                path={item.path}
                            />)
                    })}
                </tbody>
            </table>
        </div>
    </>)
}

export default ArchivePage;