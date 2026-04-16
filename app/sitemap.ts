import { MetadataRoute } from "next"

const sitemap = (): MetadataRoute.Sitemap => {
    return [
        {
            url: 'https://m-bastos.com',
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        {
            url: 'https://m-bastos.com/contact',
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.9,
        },
        {
            url: 'https://m-bastos.com/archive',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: 'https://m-bastos.com/resume.pdf',
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.7,
        }
    ]

}

export default sitemap