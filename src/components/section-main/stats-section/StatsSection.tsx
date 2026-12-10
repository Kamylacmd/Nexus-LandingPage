import { TextSubtopic } from "../hero/text-subtopic/TextSubtopic";
import Vector from "@/assets/vector.svg?react"

export function StatsSection() {
    return (
        <section className="relative mt-[1.5rem] p-15 min-h-[calc(100vh-8.2rem)]">
            <TextSubtopic title="Quantum Metrics // Empirical Evidence" color="text-[var(--cyPink)]"/>

            <div className="flex gap-7 justify-center mt-10">
                
                <div className="flex flex-col items-center justify-center bg-[var(--card-color)] w-[330px] h-[230px] rounded-4xl p-5 border-[#CCFF00]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#CCFF00]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-3">
                        <Vector className="w-4 h-4 text-[var(--cyGreen)]" />
                        <p className="flex justify-evenly items-end rounded-full font-family-geist text-[12px] text-[var(--li-color)]/30">LOG</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-[var(--cyGreen)] leading-[0.95] text-6xl font-extrabold font-family-syne my-2">4.2X</h3>
                        <p className="text-base text-white font-family-manrope break-words">Average Velocity Multiple</p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center bg-[var(--card-color)] w-[330px] h-[230px] rounded-4xl p-5 border-[#00F0FF]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#00F0FF]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-3">
                        <Vector className="w-4 h-4 text-[var(--cyBlue)]" />
                        <p className="flex justify-evenly items-end rounded-full font-family-geist text-[12px] text-[var(--li-color)]/30">VAL</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-[var(--cyBlue)] leading-[0.95] text-6xl font-extrabold font-family-syne my-2">$1.2B</h3>
                        <p className="text-base text-white font-family-manrope break-words">Client Liquidity Extracted</p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center bg-[var(--card-color)] w-[330px] h-[230px] rounded-4xl p-5 border-[#FF00A0]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#FF00A0]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-3">
                        <Vector className="w-4 h-4 text-[var(--cyPink)]" />
                        <p className="flex justify-evenly items-end rounded-full font-family-geist text-[12px] text-[var(--li-color)]/30">SYS</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-[var(--cyPink)] leading-[0.95] text-6xl font-extrabold font-family-syne my-2">99.9<br />%</h3>
                        <p className="text-base text-white font-family-manrope break-words">Deterministic Accuracy</p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center bg-[var(--card-color)] w-[330px] h-[230px] rounded-4xl p-5 border-[#7000FF]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#7000FF]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-3">
                        <Vector className="w-4 h-4 text-[var(--cyPurple)]" />
                        <p className="flex justify-evenly items-end rounded-full font-family-geist text-[12px] text-[var(--li-color)]/30">TIME</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-[var(--cyPurple)] leading-[0.95] text-6xl font-extrabold font-family-syne my-2">48<br />hrs</h3>
                        <p className="text-base text-white font-family-manrope break-words">Mean Protocol Setup Time</p>
                    </div>
                </div>


            </div>
        </section>   
    )
}