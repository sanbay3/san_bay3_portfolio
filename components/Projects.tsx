'use client'

import { useState } from 'react'
import Section from './Section'

/**
 * Projects コンポーネント
 *
 * プロジェクト・作品のセクション
 * カテゴリで絞り込みでき、スクショ付きのタイルで新しい順に表示
 */

// カテゴリ（増やすときはここに追加）
const CATEGORIES = ['ツール', '記録', 'ゲーム', 'サイト'] as const
type Category = (typeof CATEGORIES)[number]

interface Project {
  title: string
  description: string
  link?: string
  github?: string // 未表示
  date?: string
  category: Category
  image?: string // public/projects/ に置いたスクショ（例: '/projects/blog.png'）
}

// 最初に表示する件数（これより多いと「もっと見る」で折りたたむ）
const VISIBLE_COUNT = 8

export default function Projects() {
  // プロジェクトリスト（ここに追加・編集）
  const projects: Project[] = [
    {
      title: 'ポートフォリオサイト',
      description: 'このホームページです。',
      link: 'https://san-bay3-portfolio.pages.dev',
      date: '2026年1月',
      category: 'サイト',
      image: '/projects/portfolio.png',
    },
    {
      title: 'パスワードジェネレーター',
      description: '文字数や使う文字の種類を指定して、パスワードを生成するアプリです。',
      link: 'https://password-generator-eto.pages.dev/',
      date: '2026年2月',
      category: 'ツール',
      image: '/projects/password.png',
    },
    {
      title: 'ストップウォッチ・タイマー',
      description: 'ストップウォッチとタイマーを切り替えて使えるアプリです。',
      link: 'https://stopwatch-95c.pages.dev/',
      date: '2026年3月',
      category: 'ツール',
      image: '/projects/stopwatch.png',
    },
    {
      title: '時給計算機',
      description: '時給から給与を計算するアプリです。',
      link: 'https://wage-calculator.pages.dev/',
      date: '2026年4月',
      category: 'ツール',
      image: '/projects/wage.png',
    },
    {
      title: 'タスク管理（ToDo）アプリ',
      description: 'タスクの追加・完了・削除ができるToDoアプリです。',
      link: 'https://task-manager-eoj.pages.dev/',
      date: '2026年5月',
      category: '記録',
      image: '/projects/task.png',
    },
    {
      title: '習慣トラッカー',
      description: '日々の習慣を記録するアプリです。',
      link: 'https://habit-tracker-e0e.pages.dev/',
      date: '2026年6月',
      category: '記録',
      image: '/projects/habit.png',
    },
    {
      title: 'ToDoアプリ（Next.js）',
      description: 'Next.jsで作ったタスク管理アプリです。',
      link: 'https://todo-nextjs-5m8.pages.dev/',
      date: '2026年7月',
      category: '記録',
      image: '/projects/todo.png',
    },
    {
      title: 'できたこと日記',
      description: '日々できたことを積み上げていくアプリです。',
      link: 'https://dekita-diary.pages.dev/',
      date: '2026年8月',
      category: '記録',
      image: '/projects/dekita.png',
    },
    {
      title: '3文字あてゲーム',
      description: 'Wordleにインスパイアされた3文字の単語当てアプリです。',
      link: 'https://three-letter-guess.pages.dev/',
      date: '2026年9月',
      category: 'ゲーム',
      image: '/projects/three.png',
    },
    {
      title: 'ポモドーロタイマー',
      description: '25分の作業と5分の休憩をくり返す、集中するためのタイマーアプリです。',
      link: 'https://pomodoro-timer-edg.pages.dev/',
      date: '2026年10月',
      category: 'ツール',
      image: '/projects/pomodoro.png',
    },
    {
      title: 'そらもよう（天気予報アプリ）',
      description: '地名を入力すると、その場所の天気予報を表示するアプリです。',
      link: 'https://weather-app-brc.pages.dev/',
      date: '2026年11月',
      category: 'ツール',
      image: '/projects/weather.png',
    },
    {
      title: 'ブログ（Notes）',
      description: 'アプリ作りで調べたことや、ハマったエラーの直し方を書きためるブログです。',
      link: 'https://markdown-blog-798.pages.dev/',
      date: '2026年12月',
      category: 'サイト',
      image: '/projects/blog.png',
    },
    // {
    //   title: 'xxx',
    //   description: 'xxxのアプリです。',
    //   link: 'https://xxx.pages.dev/',
    //   date: '2027年1月',
    //   category: 'ツール',
    //   image: '/projects/xxx.png',
    // },
  ]

  const [filter, setFilter] = useState<Category | 'すべて'>('すべて')
  const [isExpanded, setIsExpanded] = useState(false)

  // 新しい順に表示（リストは古い順で下に追加）
  const sorted = [...projects].reverse()
  const filtered = filter === 'すべて' ? sorted : sorted.filter((p) => p.category === filter)
  const visible = isExpanded ? filtered : filtered.slice(0, VISIBLE_COUNT)
  const hiddenCount = filtered.length - VISIBLE_COUNT

  type Filter = { label: Category | 'すべて'; count: number }
  const filters: Filter[] = [
    { label: 'すべて' as const, count: projects.length },
    ...CATEGORIES.map((c) => ({ label: c, count: projects.filter((p) => p.category === c).length })),
  ].filter((f) => f.count > 0)

  const changeFilter = (label: Category | 'すべて') => {
    setFilter(label)
    setIsExpanded(false)
  }

  const collapse = () => {
    setIsExpanded(false)
    document.getElementById('projects')?.scrollIntoView()
  }

  return (
    <Section
      id="projects"
      title="Projects"
      note={
        <>
          作成したプロジェクト（アプリなど）です。（まずは勉強がてら…）
          <br />
          AIに手伝ってもらいながら作っています。
          <br />
          クリックで開けます。
        </>
      }
    >
      {/* カテゴリの絞り込み */}
      <div className="flex flex-wrap gap-2 mb-[18px]">
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => changeFilter(f.label)}
            className={`px-[15px] py-[3px] text-[14.5px] rounded-full border transition-colors ${
              filter === f.label
                ? 'bg-ink border-ink text-white'
                : 'bg-card border-soft hover:border-[#999]'
            }`}
          >
            {f.label}
            <small className={`ml-1 text-xs ${filter === f.label ? 'text-[#bbb]' : 'text-muted'}`}>
              {f.count}
            </small>
          </button>
        ))}
      </div>

      {/* プロジェクトのタイル */}
      <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(185px,1fr))] gap-x-3 sm:gap-x-4 gap-y-[22px]">
        {visible.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#eee] border-2 border-ink rounded-[10px] transition-all duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-hard">
              {project.image && (
                // 静的エクスポートのため通常のimgタグを使用
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-2.5 text-[12.5px] text-muted">
              <span>{project.date}</span>
              <span className="px-2 leading-[1.7] text-[11.5px] text-sub bg-[#ebebe7] rounded-full">
                {project.category}
              </span>
            </div>
            <h3 className="mt-1 text-[15.5px] font-bold leading-[1.45]">{project.title}</h3>
            <p className="mt-[3px] text-[12.5px] sm:text-[13.5px] leading-[1.65] text-sub line-clamp-3">
              {project.description}
            </p>
          </a>
        ))}
      </div>

      {/* もっと見る／閉じる */}
      {hiddenCount > 0 && (
        <button
          onClick={() => (isExpanded ? collapse() : setIsExpanded(true))}
          className="mt-[22px] px-5 py-2 bg-card border border-soft rounded-full hover:border-[#999] transition-colors"
        >
          {isExpanded ? '閉じる ▲' : `もっと見る（${hiddenCount}件） ▼`}
        </button>
      )}
    </Section>
  )
}
