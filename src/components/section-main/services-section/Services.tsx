import { TextSubtopic } from "../hero/text-subtopic/TextSubtopic";
import Rocket from "@/assets/rocket.svg?react"
import Shield from "@/assets/shield.svg?react"
import Chart from "@/assets/chart-network.svg?react"


export function Services() {
    return (
        <section className="relative mt-[4rem] p-15 min-h-[calc(100vh-8.2rem)]">
            <div className="flex justify-between mb-18">
                <div className="flex flex-col gap-3">
                    <TextSubtopic title="Operational Matrix // What We Do" color="text-[var(--cyBlue)]"/>
                    <h2 className="text-[2.6rem]/11 font-extrabold text-start mt-3 font-family-syne text-white">DETERMINISTIC <br/> SYSTEMS FOR <br/>LIQUID <br/>MARKETS</h2>
                </div>
                <h4 className="text-[var(--li-color)] font-family-manrope self-end text-base pr-10">We construct self-healing supply structures, design <br /> chromatic brands, and install synthetic intelligence <br /> protocols directly into client workforces.</h4>
            </div>

            <div className="flex gap-7 justify-center">
                <div className="flex flex-col items-start justify-between bg-[var(--card-color)] w-[400px] h-[265px] rounded-4xl p-5 border-[#CCFF00]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#CCFF00]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-4">
                        <div className="flex items-center justify-center w-14 h-14 bg-[color-mix(in_srgb,var(--cyGreen)_8%,transparent)] rounded-full border border-[var(--cyGreen)]">
                            <Rocket className="w-5 h-5 text-[var(--cyGreen)]" />
                        </div>
                        <p className="flex justify-evenly items-end bg-white/8 rounded-full px-3 py-1 font-family-geist text-[12px] text-[var(--cyGreen)]">CAP_01</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-white text-2xl font-extrabold font-family-syne my-2">Velocity Engineering</h3>
                        <p className="text-[15px] text-[var(--li-color)] break-words">Accelerate operations up to 300%. We audit architectural blockages and deploy real-time decision algorithms to keep you synchronized.</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-between bg-[var(--card-color)] w-[400px] h-[265px] rounded-4xl p-5 border-[#FF00A0]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#FF00A0]/40 transition-all linear duration-300">
                    <div className="flex items-center justify-between w-full mb-4">
                        <div className="flex items-center justify-center w-14 h-14 bg-[color-mix(in_srgb,var(--cyPink)_8%,transparent)] rounded-full border border-[var(--cyPink)]">
                            <Shield className="w-5 h-5 text-[var(--cyPink)]" />
                        </div>
                        <p className="flex justify-evenly items-end bg-white/8 rounded-full px-3 py-1 font-family-geist text-[12px] text-[var(--cyPink)]">CAP_02</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-white text-2xl font-extrabold font-family-syne my-2">Resilience Blueprinting</h3>
                        <p className="text-[15px] text-[var(--li-color)] break-words">Y2K proofing is just the beginning. We bulletproof your enterprise architecture against sudden market ruptures and hostile digital shifts.</p>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-between bg-[var(--card-color)] w-[400px] h-[265px] rounded-4xl p-5 border-[#00F0FF]/20 border-[1.5px] hover:brightness-[1.3] hover:scale-[1.03] hover:border-[#00F0FF]/40 transition-all linearduration-300">
                    <div className="flex items-center justify-between w-full mb-4">
                        <div className="flex items-center justify-center w-14 h-14 bg-[color-mix(in_srgb,var(--cyBlue)_8%,transparent)] rounded-full border border-[var(--cyBlue)]">
                            <Chart className="w-5 h-5 text-[var(--cyBlue)]" />
                        </div>
                        <p className="flex justify-evenly items-end bg-white/8 rounded-full px-3 py-1 font-family-geist text-[12px] text-[var(--cyBlue)]">CAP_03</p>
                    </div>

                    <div className="flex flex-col w-full min-w-0 flex-1 min-h-0">
                        <h3 className="text-white text-2xl font-extrabold font-family-syne my-2">Synthetic Intelligence</h3>
                        <p className="text-[15px] text-[var(--li-color)] break-words">Infuse machine-learning telemetry into human pipelines. We build custom cyber-agents that handle 80% of routine logistical strategy automatically.</p>
                    </div>
                </div>
            </div>
            
        </section>
    )
}