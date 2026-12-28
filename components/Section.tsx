import { ReactNode } from 'react'

/**
 * Section コンポーネント
 *
 * 各セクション共通の枠（見出し・一言・中身）
 */
interface SectionProps {
  id: string
  title: string
  note?: ReactNode // 見出しの下の一言
  children: ReactNode
}

export default function Section({ id, title, note, children }: SectionProps) {
  return (
    <section id={id} className="py-10">
      <div className="container-custom">
        <h2 className="marker-tilt text-[26px] font-bold leading-snug">{title}</h2>
        {note ? <p className="text-[15px] text-sub mt-1.5 mb-5">{note}</p> : <div className="mb-4" />}
        {children}
      </div>
    </section>
  )
}
