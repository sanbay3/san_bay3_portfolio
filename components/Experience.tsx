import Section from './Section'

/**
 * Experience コンポーネント
 * 
 * 経歴・経験のセクション
 * 今は簡単な構成、将来的に拡張可能
 */

interface ExperienceItem {
  period: string
  title: string
  description: string
}

export default function Experience() {
  // 経歴リスト（ここに追加・編集）
  const experiences: ExperienceItem[] = [
    {
      period: '2023 - 現在',
      title: 'Qiita 毎月投稿',
      description: '学んだことを毎月記事にしています',
    },
    {
      period: '2021 - 現在',
      title: 'AtCoder 開始',
      description: 'ABC（コンテスト）に参加しています',
    },
    {
      period: '2020 - 現在',
      title: '学習開始',
      description: '焦りを感じ、色々と手探りで学習を始めました',
    },
    // 今後追加する経歴をここに記入
    ]

  return (
    <Section id="experience" title="Experience" note="ざっくりとした経験です。（随時追加）">
      <ul>
        {experiences.map((exp) => (
          <li key={exp.title} className="flex gap-3.5 py-2.5 border-b-2 border-dotted border-line">
            <span className="min-w-[96px] pt-0.5 text-sm text-muted">{exp.period}</span>
            <span>
              <b>{exp.title}</b>
              <br />
              {exp.description}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
