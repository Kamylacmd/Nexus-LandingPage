import Vector from "@/assets/vector-pink.svg?react"

export function MarkerItem({ title, description }: { title: string; description: string }){
    return (
        <div className="relative z-20 flex flex-row items-center gap-2">
            <Vector />
            <h4 className="font-[var(--font-family-geist)] text-xs text-white font-bold mx-1" >{title}</h4>
            <p className="bg-white/10 rounded-sm px-4 py-1 font-[var(--font-family-geist)] text-[10px] text-[var(--cyGreen)]" >{description}</p>
        </div>
    )
}