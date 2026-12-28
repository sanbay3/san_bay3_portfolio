'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Navigation コンポーネント
 *
 * 上部に固定するヘッダー
 * PCはメニューを横並び、スマホはハンバーガーメニュー
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Learning', href: '#learning' },
    { name: 'Qualifications', href: '#qualifications' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'SNS / Accounts', href: '#contact' },
  ]

  useEffect(() => {
    // 少しスクロールしたらヘッダーの下に線を出す
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    // メニューの外を押したら閉じる
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setIsOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div
      className={`sticky top-0 z-50 bg-bg border-b-2 transition-colors ${
        isScrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav ref={navRef} className="container-custom relative flex items-center justify-between h-16">
        <a href="#" className="text-[15px] font-bold" onClick={() => setIsOpen(false)}>
          さんべい
        </a>

        {/* PC：横並びのメニュー */}
        <div className="hidden md:flex gap-[18px] text-[15px] font-bold text-sub">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-ink transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        {/* スマホ：ハンバーガーボタン（開くと × になる） */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-10 h-10 rounded-lg hover:bg-black/5"
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isOpen}
        >
          <span
            className={`absolute left-2.5 top-1/2 w-5 h-[1.8px] bg-ink rounded transition-transform duration-200 ${
              isOpen ? 'rotate-45' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`absolute left-2.5 top-1/2 w-5 h-[1.8px] bg-ink rounded transition-opacity duration-200 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`absolute left-2.5 top-1/2 w-5 h-[1.8px] bg-ink rounded transition-transform duration-200 ${
              isOpen ? '-rotate-45' : 'translate-y-1.5'
            }`}
          />
        </button>

        {/* スマホ：開いたときのメニュー */}
        <div
          className={`md:hidden absolute top-[58px] left-4 right-4 flex flex-col p-1.5 bg-card border border-[#e6e6e6] rounded-[10px] shadow-menu transition-all duration-200 ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5 pointer-events-none'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-3.5 py-2 rounded-md hover:bg-[#f2f2f0] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>
    </div>
  )
}
