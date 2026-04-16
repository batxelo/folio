import { MetadataRoute } from "next"

const robots = (): MetadataRoute.Robots => {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/resume.pdf", "/admin", "/contact"],
            }
        ],
        sitemap: 'https://m-bastos.com/sitemap.xml'
    }
}

export default robots