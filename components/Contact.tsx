/**
 * Contact コンポーネント
 * 
 * 連絡先・SNSリンクのセクション（アイコン付き）
 */

import { ReactNode } from 'react'
import Section from './Section'
import {
  FaXTwitter,
  FaGithub,
} from 'react-icons/fa6'

// Qiitaのアイコン（公式ロゴを使用）
// 静的エクスポート時は通常のimgタグを使用
const QiitaIcon = () => (
  <img
    src="/qiita-icon.png"
    alt="Qiita"
    width={24}
    height={24}
    className="w-6 h-6"
  />
)

interface SocialLink {
  name: string
  url: string
  icon: ReactNode
}

export default function Contact() {
  // SNSリンクリスト（ここに追加・編集）
  const socialLinks: SocialLink[] = [
    {
      name: 'X (旧Twitter)',
      url: 'https://x.com/san_bay3',
      icon: <FaXTwitter />,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/sanbay3',
      icon: <FaGithub />,
    },
    {
      name: 'Qiita',
      url: 'https://qiita.com/san_bay3',
      icon: <QiitaIcon />,
    },
    // {
    //   name: 'LinkedIn',
    //   url: 'https://linkedin.com/in/your_username',
    //   icon: <FaLinkedin />,
    // },
    // {
    //   name: 'Instagram',
    //   url: 'https://instagram.com/your_username',
    //   icon: <FaInstagram />,
    // },
    // {
    //   name: 'Email',
    //   url: 'mailto:your_email@example.com',
    //   icon: <FaEnvelope />,
    // },
    // {
    //   name: 'Website',
    //   url: 'https://your-website.com',
    //   icon: <FaGlobe />,
    // },
  ]

  return (
    <Section id="contact" title="SNS / Accounts" note="普段使っているSNSなどです。">
      <div className="flex flex-wrap gap-3">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-[18px] py-2.5 bg-card border border-soft rounded-lg hover:border-[#999] transition-colors"
            aria-label={link.name}
          >
            <span className="text-2xl">{link.icon}</span>
            {link.name}
          </a>
        ))}
      </div>
    </Section>
  )
}
