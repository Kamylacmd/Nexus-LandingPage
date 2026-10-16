import chromeBubble from '@/assets/chrome-bubble.png'
import "@/components/section-main/hero/background-decoration/BackgroundDecoration.css"

export function BackgroundDecoration() {
  return (
    <>
      <img
        src={chromeBubble}
        alt=""
        className="absolute left-26 top-0 w-[180px] drop-shadow-[var(--drop-shadow-blue)] animate-[float-orbit-left_3s_linear_infinite]"
      />

      <img
        src={chromeBubble}
        alt=""
        className="absolute left-56 top-130 w-[90px] drop-shadow-[var(--drop-shadow-blue)] animate-[float-orbit-right_1.8s_linear_infinite]"
      />

      <img
        src={chromeBubble}
        alt=""
        className="absolute right-36 top-[-30px] w-[120px] drop-shadow-[var(--drop-shadow-blue)] animate-[float-orbit-right_4s_linear_infinite]"
      />


      <img
        src={chromeBubble}
        alt=""
        className="absolute right-45 top-114 w-[140px] drop-shadow-[var(--drop-shadow-blue)] animate-[float-orbit-left_5.6s_linear_infinite]"
      />
    </>
  )
}