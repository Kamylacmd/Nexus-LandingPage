import { TextSubtopic } from "../hero/text-subtopic/TextSubtopic";
import ArrowUpRightWhite from "@/assets/arrow-up-right-white.svg?react"
import IMG from "@/assets/photocase1.png"

export function CaseStudiesSection() {
    return (
        <section className="relative mt-[1.5rem] p-15 min-h-[calc(100vh-8.2rem)]">

            <TextSubtopic title="Selected dossiers // Case Studies" color="text-[var(--cyGreen)]"/>
            <h2 className="text-[2.6rem]/13 font-extrabold text-start mt-3 font-family-syne text-white">PARADIGM CONVERSIONS IN <br />ACTION</h2>

            <div className="flex flex-col align-center justify-center">
                <div className="flex flex-col mt-24">

                    <div className="flex justify-between items-center gap-15">

                        <div className="flex flex-col gap-2">
                            <div className="flex justify-start align-center items-center gap-3">
                                <span className="text-[1.4rem] font-extrabold text-start font-family-geist text-[var(--cyBlue)]">01</span>
                                <div className="w-10 h-[1px] bg-white/14"></div>
                                <span className="text-[0.9rem] font-mono text-start font-family-geist text-[var(--li-color)]/50">MIRA CORP</span>
                            </div>
                            
                            <div className="flex flex-col items-start justify-start text-[1.25rem]/11 mt-3">
                                <h3 className="font-family-syne text-white font-extrabold text-[2rem] leading-10 w-[530px] mb-5">Streamlining a fragmented global logistics web across 48 regional offices</h3>
                                <p className="text-[0.83rem] leading-6 text-[var(--li-color)] font-family-manrope">We deployed custom smart-routing agents and condensed their operational transit <br/> times by 67%, liberating $140M in trapped working capital.</p>
                                <button className="flex items-center gap-1 justify-center text-[14px] uppercase bg-[var(--navbar)] border-white/15 border-[1px] text-white font-family-syne font-bold py-1 px-12 mt-10 rounded-full hover:scale-103 hover:brightness-[1.2] cursor-pointer transition-all ease-in-out duration-300">
                                    Inspect Dossier
                                    <ArrowUpRightWhite className="text-white ml-2"/>
                                </button>
                            </div>
                        </div>

                        <div className="relative w-[37.5rem] h-[25rem] rounded-3xl overflow-hidden">
                            <img src={IMG} alt="Photocase1" className="w-full h-full object-cover border border-[#00F0FF]/30 rounded-3xl"/>
                            <div className="absolute inset-0 bg-[var(--background)]/30 rounded-3xl hover:bg-[var(--background)]/0">
                            </div>
                        </div>

                    </div>

                </div>

                <div className=" flex flex-col mt-40">

                    <div className="flex items-center justify-between">

                        <div className="relative w-[37.5rem] h-[25rem] rounded-3xl overflow-hidden">
                            <img src={IMG} alt="Photocase1" className="w-full h-full object-cover border border-[#FF00A0]/30 rounded-3xl"/>
                            <div className="absolute inset-0 bg-[var(--background)]/30 rounded-3xl hover:bg-[var(--background)]/0">
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex justify-start align-center items-center gap-3">
                                <span className="text-[1.4rem] font-extrabold text-start font-family-geist text-[var(--cyPink)]">02</span>
                                <div className="w-10 h-[1px] bg-white/14"></div>
                                <span className="text-[0.9rem] font-mono text-start font-family-geist text-[var(--li-color)]/50">CHRONO HOLDINGS</span>
                            </div>
                            
                            <div className="flex flex-col items-start justify-start text-[1.25rem]/11 mt-3">
                                <h3 className="font-family-syne text-white font-extrabold text-[2rem] leading-10 w-[530px] mb-5">Defending corporate market share against synthetic automated high-frequency traders</h3>
                                <p className="text-[0.83rem] leading-6 text-[var(--li-color)] font-family-manrope">
                                    Nexus Corp built a multi-layered predictive defense mechanism that maps competitor <br/> market shifts before they trigger, reclaiming dominant pricing authority.
                                </p>
                                <button className="flex items-center gap-1 justify-center text-[14px] uppercase bg-[var(--navbar)] border-white/15 border-[1px] text-white font-family-syne font-bold py-1 px-12 mt-10 rounded-full hover:scale-103 hover:brightness-[1.2] cursor-pointer transition-all ease-in-out duration-300">
                                    Inspect Dossier
                                    <ArrowUpRightWhite className="text-white ml-2"/>
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

        </section>
    )
}