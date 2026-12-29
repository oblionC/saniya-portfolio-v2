import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="font-faculty-glyphic px-container py-5 text-[2rem] flex justify-between border-b-[3px] border-[#C9BD3D]">
            <div className="">
                Saniya Murdeshwar
            </div>
            <div className="flex gap-11">
                <div>
                    <Link href={"/work"}>Work</Link>
                </div>
                <div>
                    <Link href={"/about-me"}>About me</Link>
                </div>
                <div>
                    <Link href={"/contact"}>Contact</Link>
                </div>
            </div>
        </nav>
    )
}