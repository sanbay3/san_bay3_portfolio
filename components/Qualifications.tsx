import { FiArrowUpRight } from 'react-icons/fi'
import Section from './Section'

/**
 * Qualifications コンポーネント
 * 
 * 資格・検定のセクション
 */

interface Qualification {
  name: string
  level?: string // レベルやスコア
  date?: string // 取得年月
  link?: string // 詳細ページ（あれば名前がリンクになる）
}

export default function Qualifications() {
  // 資格リスト（ここに追加・編集）
  const qualifications: Qualification[] = [
    {
      name: 'TOEIC',
      level: '770点',
      date: '2026年6月', // 取得年月を記入
    },
    {
      name: 'AtCoder',
      level: '茶色',
      date: '2023年7月', // 取得年月を記入
      link: 'https://atcoder.jp/users/bee11',
    },
    {
      name: '情報処理安全確保支援士試験',
      date: '2021年12月', // 取得年月を記入
    },
    {
        name: '応用情報技術者試験',
        date: '2017年12月', // 取得年月を記入
      },
    {
      name: '日商簿記3級',
      date: '2017年11月', // 取得年月を記入
    },
    {
        name: 'ITIL Foundation',
        date: '2017年9月', // 取得年月を記入
    },
    ]

  return (
    <Section id="qualifications" title="Qualifications" note="取得済みの資格などです。（がんばるぞ…！）">
      <ul>
        {qualifications.map((qual) => (
          <li key={qual.name} className="flex gap-3.5 py-2.5 border-b-2 border-dotted border-line">
            <span className="min-w-[96px] pt-0.5 text-sm text-muted">{qual.date}</span>
            <span>
              {qual.link ? (
                <a
                  href={qual.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-4 decoration-line hover:decoration-ink"
                >
                  {qual.name}
                  <FiArrowUpRight className="inline ml-0.5 -mt-0.5 text-[15px]" aria-hidden="true" />
                </a>
              ) : (
                <b>{qual.name}</b>
              )}
              {qual.level && <span className="ml-2.5 text-sub">{qual.level}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
