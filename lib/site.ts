/** 本番サイトの絶対URL（メタデータ・sitemap・JSON-LDで共通利用） */
export const SITE_URL = 'https://san-bay3-portfolio.pages.dev' as const

export const SITE_TITLE = 'さんべいのホームページ' as const

export const SITE_DESCRIPTION =
  'さんべいのホームページ。ICTについていろいろ学んでいます。' as const

/** OGP/Twitter 用の共有画像（public/og-image.png、1200×630） */
export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
} as const
