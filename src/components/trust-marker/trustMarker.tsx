import { MarkerItem } from "./markerItem"

export function TrustMarker(){
    return(
        <div className="w-full h-[81px] py-6 bg-[var(--background-blue)] border-y border-white/10 border-opacity-10 flex flex-col items-center justify-center">
            <div className="gap-10 flex flex-row items-center justify-center">
                <MarkerItem title="KRYPTON_CO" description="KR_0" />
                <MarkerItem title="NEOM_LABS" description="NM_7" />
                <MarkerItem title="MIRA_CORP" description="MR_4" />
                <MarkerItem title="CHRONO_GLOBAL" description="CH_1" />
                <MarkerItem title="CYBER_DYNE" description="CY_9" />
                <MarkerItem title="APEX_HOLDINGS" description="AP_X" />
            </div>
        </div>
    )
}