/**
 * Hero コンポーネント
 *
 * ページ最上部の見出しセクション
 * 名前と簡単な自己紹介を表示
 */
export default function Hero() {
  return (
    <header className="pt-14 pb-11 text-center">
      <div className="container-custom">
        <h1 className="text-[34px] md:text-[44px] font-bold leading-snug">
          <span className="marker px-1.5">さんべい</span>のホームページ
        </h1>
        <p className="mt-2.5 text-lg text-sub">ICTについていろいろ学んでいます</p>
      </div>
    </header>
  )
}
