import Vector from "@/assets/vector.svg?react"

export function TextSubtopic({title, color} : {title: string, color: string}){
    return(
        <div className={`flex items-center gap-4 ${color} font-family-geist font-bold uppercase`}>
            <Vector/>
            <h4>{title}</h4>
        </div>
    )
}