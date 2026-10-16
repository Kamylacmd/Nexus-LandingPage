import { TextSubtopic } from ".././hero/text-subtopic/TextSubtopic"
import { BackgroundDecoration } from ".././hero/background-decoration/BackgroundDecoration"
import arrowUpRightWhite from "@/assets/arrow-up-right-white.svg"

export function Hero(){
    return (

        <section className="z-100 relative mt-[4rem] h-[calc(100vh-8.2rem)]">

            <BackgroundDecoration />

            <div className="relative z-99 flex flex-col items-center justify-center gap-6 pb-8">
                <button className="flex items-center justify-center tracking-[8%] text-[10.7px] bg-[color-mix(in_srgb,var(--cyGreen)_11%,transparent)] border-[#CCFF00] border-[1.5px] py-2 px-6 rounded-full hover: cursor-pointer">
                    <TextSubtopic title="Hyper-growth Architecture 2026" color="text-[var(--cyGreen)]" />
                </button>

                <h1 className="mt-[1.5rem] text-[#fff] font-family-syne font-extrabold text-[4.8rem]/[95%] text-center" >LIQUID <br></br> STRATEGY <br></br> FOR THE <br></br> <span className="bg-[image:var(--grad-span)] bg-clip-text text-transparent">HYPER-<br></br>DIMENSIONAL</span> <br></br> ENTERPRISE</h1>
                <p className="text-[var(--li-color)] font-family-manrope text-[1.150rem] text-center max-w-2xl">
                    We remodel legacy corporate structures into fast-flowing, iridescent business mechanics. Engineered at the intersection of executive power and cutting-edge Y2K cyberpunk ingenuity.
                </p>
                <div className="flex items-center gap-7 mt-5">
                    <button className="flex items-center gap-1 justify-center text-[14px] bg-[var(--cyPink)] drop-shadow-[var(--drop-shadow-button-pink)] border-[var(--stroke-button-pink)] text-[#f3f3f3] py-4 px-7 rounded-full hover:scale-103 cursor-pointer transition-all ease-in-out duration-300 font-family-syne font-bold uppercase">
                        Initiate Protocol
                        <img src={arrowUpRightWhite} alt="Arrow Up Right" className="ml-1"/>
                    </button>
                    <button className="flex items-center gap-1 justify-center text-[14px] bg-[var(--navbar)] text-white py-4 px-7 rounded-full border-[#ffffff10] border-[1.5px] backdrop-blur-sm py-4 px-7 hover:scale-103 cursor-pointer transition-all ease-in-out duration-300 font-family-syne font-bold uppercase">
                        Browse Capabilities
                        <img src={arrowUpRightWhite} alt="Arrow Up Right" className="ml-1"/>
                    </button>
                </div>
            </div>
        </section>

    )
}