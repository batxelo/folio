import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Not Found"
}

const NotFound = () => {
    return (
        <div className="flex flex-col min-h-screen min-w-screen justify-center">
            <div className="flex gap-4 items-center">
                <h1 className="text-8xl font-bold">404</h1>
                <div className="border-[0.5] border-[#fff] h-20"></div>
                <div className="font-semibold ml-2">
                    <p className="text-xl">This page doesn&apos;t exist.</p>
                    <p className="">How did you even get here?</p>
                    <Link href={"/"} className="text-lg text-[#86b0e8]">Marcelo Bastos</Link>
                </div>
            </div>
        </div>
    )
}

export default NotFound