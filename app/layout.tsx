import type { Metadata } from 'next'
import { Zen_Kaku_Gothic_New } from 'next/font/google'
import './globals.css'
import { OG_IMAGE, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site'

// メタデータ（SEO用の情報）
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // キーワード（SEO用）
  keywords: [
    'ポートフォリオ',
    'Web開発',
    'Next.js',
    'TypeScript',
    'React',
    'Tailwind CSS',
    'IT',
    'プログラミング',
    'さんべい',
  ],
  authors: [
    {
      name: 'さんべい',
    },
  ],
  alternates: {
    canonical: '/',
  },
  // 検索エンジンのクロール設定
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // OGP設定（SNSで共有したときのカード）
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_TITLE,
    locale: 'ja_JP',
    type: 'website',
    images: [OG_IMAGE],
  },
  // Twitterカード設定
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
    // Twitterのユーザー名を追加する場合（例：@san_bay3）
    // creator: '@san_bay3',
  },
}

// フォント（Zen Kaku Gothic New）をビルド時に取り込む
const zenKaku = Zen_Kaku_Gothic_New({
  weight: ['500', '700'],
  subsets: ['latin'],
  display: 'swap',
  preload: false, // 日本語フォントはファイルが多いので先読みしない
  variable: '--font-zen-kaku',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_TITLE,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: 'ja',
    },
    {
      '@type': 'Person',
      name: 'さんべい',
      url: SITE_URL,
    },
  ],
}

/**
 * 全ページ共通のレイアウト
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={zenKaku.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
