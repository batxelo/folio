import { ImageResponse } from "next/og"

export const runtime = "edge"

export const size = { width: 1200, height: 630 }

const OGImage = () => {
    return new ImageResponse(
        <div style={{ background: "#0f172a", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <h1 style={{ color: "#f97316", fontSize: 72, fontWeight: 700 }}>Marcelo Bastos</h1>
            <p style={{ color: "#94a3b8", fontSize: 32 }}>Software Developer & Data Scientist</p>
            <p style={{ color: "#64748b", fontSize: 24 }}>m-bastos.com</p>
        </div>
    )
}

export default OGImage