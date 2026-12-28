import Section from './Section'

/**
 * Skills コンポーネント
 *
 * 学習中の技術のセクション（見出しは Learning）
 */
export default function Skills() {
  // 学習中の技術リスト（ここに追加・編集）
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'C++',
    'Networking',
    'DataBase',
    'Next.js',
    'Python',
    'AWS',
    // 今後追加するスキルをここに記入
  ]

  return (
    <Section id="learning" title="Learning" note="勉強中の技術などです。（できるとは言ってない）">
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3.5 py-1 bg-card border-2 border-dashed border-dash rounded-full text-[15px] font-bold"
          >
            {skill}
          </span>
        ))}
      </div>
    </Section>
  )
}
