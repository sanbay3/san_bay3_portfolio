/**
 * Footer コンポーネント
 *
 * ページ最下部のフッター
 * コピーライトや追加情報を表示
 */

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-9 text-center text-[13px] text-muted">
      © {currentYear} さんべい. All rights reserved.
    </footer>
  )
}
