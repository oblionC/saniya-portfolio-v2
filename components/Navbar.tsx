import Link from "next/link";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <div className="relative px-5.5 py-5 group overflow-hidden">
            <div className="absolute top-full transition-all duration-200 ease-out left-0 w-full h-full bg-secondary group-hover:top-0"></div>
            <Link href={href} className="group-hover:text-background transition-all duration-200 ease-out z-1 relative">{children}</Link>
        </div>
    );
}

export default function Navbar() {
    return (
        <nav className="font-faculty-glyphic lg:px-container px-container-lg lg:text-[2rem] text-4 flex justify-between border-b-[3px] border-[#C9BD3D]">
            <div className="py-5 ">
                Saniya Murdeshwar
            </div>
            <div className="lg:flex hidden ">
                <NavLink href={"/work"}>Work</NavLink>
                <NavLink href={"/about-me"}>About me</NavLink>
                <NavLink href={"/contact"}>Contact</NavLink>
            </div>
        </nav>
    )
}