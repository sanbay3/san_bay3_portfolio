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
        {/* 「さんべいの」「ホームページ」をそれぞれ1かたまりにして、収まらないときだけ間で改行する */}
        <h1 className="text-[34px] md:text-[44px] font-bold leading-snug">
          <span className="inline-block">
            <span className="marker px-1.5">さんべい</span>の
          </span>
          <span className="inline-block">ホームページ</span>
        </h1>
        <p className="mt-2.5 text-lg text-sub">ICTについていろいろ学んでいます</p>
      </div>
    </header>
  )
}
