import type { skillCategoryProps } from '@/app/ui/components/skillcategory/skillcategory.types'

const Skills: skillCategoryProps[] = [
    {
        category: "Languages",
        skills: [
            { title: "TypeScript" },
            { title: "Python" },
            { title: "PHP" },
            { title: "Swift" },
        ]
    },
    {
        category: "Frameworks & Libraries",
        skills: [
            { title: "Next.js" },
            { title: "React" },
            { title: "SwiftUI" },
        ]
    },
    {
        category: "Tools & Platforms",
        skills: [
            { title: "Vercel" },
            { title: "Git" },
            { title: "Node.js" },
        ]
    },
]

export default Skills
