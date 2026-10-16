import nexusLogo from "@/assets/logo-nexus.svg" 
import arrowUpRight from "@/assets/arrow-up-right.svg"

export function Navbar() {
    return (
        <nav className="bg-[var(--navbar)] text-white py-3 max-w-7xl mx-auto m-8 px-6 rounded-full border-[#ffffff10] border-[1.5px] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3 px-2 mx-auto">
                <img src={nexusLogo} alt="Nexus Logo" className="h-8 w-2xs"/>
                <ul className="flex gap-10 text-[14px] text-[var(--li-color)] font-family-manrope font-semibold">
                    <li className="hover:text-[var(--cyBlue)] transition-colors duration-300"><a href="">Services</a></li>
                    <li className="hover:text-[var(--cyPink)] transition-colors duration-300"><a href="">Quantum Metrics</a></li>
                    <li className="hover:text-[var(--cyGreen)] transition-colors duration-300"><a href="">Case Dossier</a></li>
                    <li className="hover:text-[var(--cyGreen)] transition-colors duration-300"><a href="">Consultants</a></li>
                    <li className="hover:text-[var(--cyBlue)] transition-colors duration-300"><a href="">Rave Review</a></li>
                </ul>
                <button className="flex items-center gap-1 justify-center text-[14px] bg-[var(--cyGreen)] drop-shadow-[var(--drop-shadow-button-green)] border-[var(--stroke-button-green)] text-[#070514] py-3 px-9 rounded-full hover:scale-105 cursor-pointer transition-all ease-in-out duration-300 font-family-syne font-bold">
                    LAUNCH PORT
                    <img src={arrowUpRight} alt="Arrow Up Right" className="ml-1"/>
                </button>
            </div>
        </nav>
    )
}