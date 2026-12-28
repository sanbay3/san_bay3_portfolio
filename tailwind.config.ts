import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 白黒基調の色（ここを変えるとサイト全体の色が変わる）
      colors: {
        bg: '#f6f6f4', // ページの背景
        card: '#ffffff', // カード・ボタンの背景
        ink: '#161616', // 文字・太い枠線
        sub: '#5a5a5a', // 説明文
        muted: '#8a8a8a', // 日付など控えめな文字
        mark: '#dcdcdc', // 見出しのマーカー
        line: '#d6d6d6', // 区切り線
        soft: '#d4d4d0', // 細い枠線（ボタン・ラベル）
        dash: '#bdbdbd', // スキルの点線
      },
      fontFamily: {
        // app/layout.tsx で読み込む Zen Kaku Gothic New
        sans: ['var(--font-zen-kaku)', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo', 'sans-serif'],
      },
      boxShadow: {
        // カードの「ずらした影」
        hard: '4px 4px 0 #161616',
        'hard-lg': '6px 6px 0 #161616',
        // スマホメニューのやわらかい影
        menu: '0 10px 30px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
export default config
