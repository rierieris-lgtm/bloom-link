const VOICES_SUPPORT = [
  {
    theme: "「私の」勝ちパターンを、一緒に",
    quotes: [
      "一人で抱えていることが多くてキャパオーバーでした。一人だと前に進みにくいことも。（ま、いっかになって先送りしてしまうこともあったので）",
      "きちんとした分析に基づき、「誰かの」勝ちパターンではなく「私の」勝ちパターンを一緒に見つけていただけることが一番ありがたく感じています。",
      "「これ、どう思います？」ってAIじゃなくて信頼できる「人」に相談できることも、私は安心感を感じています。",
      "前に比べると、「やらなきゃ」じゃなくて「やりたい」発信ができる環境が整ってきました。",
    ],
    name: "山下 杏梨沙さん",
    note: "エステサロン経営・個人サロン様専門プロデューサー",
  },
  {
    theme: "止まっていたものが、動き出す",
    quotes: [
      "10年放置のインスタが周り出した！！",
      "毎週、チームの皆さんで手厚くサポートしてくださることと、仕事が迅速！",
      "現状を整理してくださり、新たな1歩を踏み出すサポート",
    ],
    name: "カラースクール代表の方",
    note: "",
  },
  {
    theme: "プロモーションに、全力で",
    quotes: [
      "りえさんが誰よりも情熱を持ってサポートしてくださったので、安心してプロモーションに全力を注ぐことが出来ました",
      "おかげで売上も150万円と、最高月商を達成",
      "とにかく誠実で頼りになる方です！",
    ],
    name: "",
    note: "",
  },
  {
    theme: "自分の仕事に、集中できた",
    quotes: [
      "細かな部分をサポートしてもらえるので、スライド作成とFB/ブログ/インスタ更新に集中できました。",
      "おかげで当日は沢山の方々にご参加いただけ、インスタもLINE登録が一気に増えました。",
    ],
    name: "",
    note: "",
  },
  {
    theme: "不安に寄り添う、伴走",
    quotes: [
      "悩んだときには壁打ち相手になっていただき、毎日のように迅速かつ丁寧な返信で私の不安に寄り添っていただいたことで、安心してプロモーションを進めることができました。",
      "わからないことをすぐに解決してくれる返信の速さは、大変心強かったです。",
    ],
    name: "",
    note: "",
  },
  {
    theme: "気づかないところまで、先回り",
    quotes: [
      "私が気づかない箇所も「ここ手伝うよ」と気を配って提案をしてくれることで、初めてのプロモーションだったけど、漏れやミスなく進めることが出来ました。",
      "仕事の正確性も高いので「お任せして安心」そして「りえちゃんがいれば大丈夫」という気持ちにさせてくれるメンタルケアも最高だった",
    ],
    name: "",
    note: "",
  },
];

const FAQ_SUPPORT = [
  {
    q: "何をお願いできますか？",
    a: "事務まわりの実務から、プロモーションの準備・運営、発信のサポートまで。まずは「何に時間を使いたいか」から一緒に整理します。",
  },
  {
    q: "一人の秘書ではなく、チームなのはなぜですか？",
    a: "得意な人が、得意なことを担当するためです。誰か一人が止まっても、仕事は止まりません。全体はRieが見ています。",
  },
  {
    q: "AIに任せれば十分ではないですか？",
    a: "情報を集めるのはAIが得意です。でも、相手の空気を読んで「この先どうするか」を考えるのは人の仕事です。私たちは、その後者の伴走をします。",
  },
  {
    q: "どうやって始めますか？",
    a: "まずはお問い合わせください。今の状況を聞いて、合う形をご提案します。",
  },
];

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_SUPPORT.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Support() {
  return (
    <div className="min-h-screen bg-[#FAF8F3]" style={{fontFamily: "'Zen Kaku Gothic New', sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Zen+Old+Mincho:wght@400;500&family=Zen+Kaku+Gothic+New:wght@300;400;500&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', 'Zen Old Mincho', serif; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F3]/90 backdrop-blur border-b border-[#2B5F7A]/10 px-6 py-4 flex justify-between items-center">
        <a href="/" className="font-serif text-[#2B5F7A] tracking-widest text-sm">BLOOM LINK</a>
        <div className="hidden md:flex gap-6 items-center">
          <a href="/garden" className="text-xs tracking-widest text-[#7A8E9A] hover:text-[#2B5F7A] transition-colors">Blooming Garden</a>
          <a href="/support" className="text-xs tracking-widest text-[#2B5F7A] transition-colors">経営者サポート</a>
          <a href="/compass" className="text-xs tracking-widest text-[#7A8E9A] hover:text-[#2B5F7A] transition-colors">Blooming Compass</a>
          <a href="/rie" className="text-xs tracking-widest text-[#7A8E9A] hover:text-[#2B5F7A] transition-colors">About Rie</a>
          <a href="/contact" className="text-xs tracking-widest px-5 py-2 rounded-full text-white transition-all hover:-translate-y-0.5" style={{background: "#C4714A"}}>お問い合わせ</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-6 pt-40 pb-24" style={{background: "linear-gradient(135deg, #EDF3F7 0%, #FAF8F3 100%)"}}>
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] text-[#C4714A] uppercase">Support for Leaders</span>
          <h1 className="font-serif text-[#2B5F7A] mt-6 mb-6 leading-snug"
            style={{fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 300}}>
            経営者サポート
          </h1>
          <p className="font-serif text-[#2B5F7A] mb-8" style={{fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", fontWeight: 300}}>
            時間と心の余白を、つくる。
          </p>
          <p style={{fontSize: "0.95rem", lineHeight: 2.2, color: "#5A6E7A"}}>
            オンライン秘書チームが裏側を担い、<br />
            経営者が自分の仕事に集中できる環境を整える、伴走サポートです。
          </p>
        </div>
      </section>

      {/* FOR WHO */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C4714A] uppercase">For You</span>
          <h2 className="font-serif text-[#2B5F7A] mt-4 mb-10"
            style={{fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 300}}>
            こんな状態、ありませんか
          </h2>
          <div className="space-y-4">
            {[
              "一人で抱えていることが多くて、キャパオーバーになっている",
              "「ま、いっか」で先送りしてしまうことが増えた",
              "事務や発信に時間を取られて、本来の仕事に向き合えない",
              "相談相手がおらず、決めることが全部、自分一人になっている",
            ].map((t, i) => (
              <div key={i} className="bg-[#FAF8F3] rounded p-6">
                <p style={{fontSize: "0.95rem", lineHeight: 1.9, color: "#2A3540"}}>{t}</p>
              </div>
            ))}
          </div>
          <p style={{fontSize: "0.95rem", lineHeight: 2.2, color: "#5A6E7A", marginTop: "2.5rem"}}>
            本来の仕事は、相手のことを考える時間と、その先の提案を考える時間のはず。
            その時間が戻ってくるように、裏側はチームが担います。
          </p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-24 px-6" style={{background: "#FAF8F3"}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs tracking-[0.3em] text-[#C4714A] uppercase">What We Do</span>
            <h2 className="font-serif text-[#2B5F7A] mt-4"
              style={{fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 300}}>
              サポートの内容
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "実務サポート",
                desc: "事務まわり、公式LINEの配信・リッチメニュー、バナーや資料などの制作まわり。日々の「やらなきゃ」を引き取ります。",
              },
              {
                title: "プロモーション伴走",
                desc: "セミナーや講座の準備から当日サポート、販売の流れづくりまで。進捗を確認しながら、一緒に走ります。",
              },
              {
                title: "壁打ち・相談",
                desc: "決める前の迷いを、言葉にする時間。「これ、どう思います？」に、信頼できる人が応えます。",
              },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded p-7" style={{boxShadow: "0 2px 20px rgba(43,95,122,0.07)", border: "1px solid #F0EBE0"}}>
                <p className="font-serif text-[#2B5F7A] mb-3" style={{fontSize: "1.15rem", fontWeight: 300}}>{c.title}</p>
                <p style={{fontSize: "0.9rem", lineHeight: 2, color: "#5A6E7A"}}>{c.desc}</p>
              </div>
            ))}
          </div>
          <p style={{fontSize: "0.95rem", lineHeight: 2.2, color: "#5A6E7A", marginTop: "3rem", textAlign: "center"}}>
            進め方は、チーム制です。得意な人が得意なことを担当し、全体はRieが見ています。<br />
            マニュアル通りに回す部分は仕組みとAIに、その先の「相手を思うひと手間」は人が担います。
          </p>
        </div>
      </section>

      {/* VOICES */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C4714A] uppercase">Voices</span>
          <h2 className="font-serif text-[#2B5F7A] mt-4 mb-4"
            style={{fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 300}}>お客様の声</h2>
          <p style={{fontSize: "0.9rem", color: "#7A8E9A", lineHeight: 2, marginBottom: "2.5rem"}}>
            経営者サポートをご利用いただいている方からいただいたご感想を、原文のまま紹介します。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {VOICES_SUPPORT.map((v, i) => (
              <div key={i} className="bg-[#FAF8F3] rounded p-6">
                <p style={{fontSize: "0.7rem", letterSpacing: "0.15em", color: "#C4714A", marginBottom: "0.9rem"}}>{v.theme}</p>
                {v.quotes.map((q, j) => (
                  <p key={j} style={{fontSize: "0.9rem", lineHeight: 1.9, color: "#2A3540", marginBottom: j < v.quotes.length - 1 ? "0.7rem" : 0}}>{q}</p>
                ))}
                {(v.name || v.note) && (
                  <p style={{fontSize: "0.8rem", lineHeight: 1.9, color: "#7A8E9A", marginTop: "1rem"}}>
                    {v.name}{v.note && <><br />{v.note}</>}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6" style={{background: "#FAF8F3"}}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
        <div className="max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C4714A] uppercase">FAQ</span>
          <h2 className="font-serif text-[#2B5F7A] mt-4 mb-10"
            style={{fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 300}}>よくある質問</h2>
          <div className="space-y-4">
            {FAQ_SUPPORT.map((f, i) => (
              <div key={i} className="bg-white rounded p-6">
                <h3 className="font-serif text-[#2B5F7A]" style={{fontSize: "1.05rem", fontWeight: 300, marginBottom: "0.6rem"}}>Q. {f.q}</h3>
                <p style={{fontSize: "0.9rem", lineHeight: 1.9, color: "#2A3540"}}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center"
        style={{background: "linear-gradient(135deg, #2B5F7A 0%, #1E4A62 100%)"}}>
        <span className="text-xs tracking-[0.3em] uppercase" style={{color: "#C9A96E"}}>Start Your Journey</span>
        <h2 className="font-serif mt-4 mb-4 leading-snug"
          style={{fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 300, color: "white"}}>
          一人で抱えるのを、やめる。
        </h2>
        <p style={{color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 2.2, marginBottom: "2.5rem"}}>
          まずは今の状況をお聞かせください。<br />
          合う形をご提案します。
        </p>
        <a href="/contact"
          className="inline-block text-white text-xs tracking-widest px-10 py-4 rounded-full transition-all hover:-translate-y-0.5"
          style={{background: "#C4714A"}}>
          お問い合わせ
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center" style={{background: "#2A3540"}}>
        <p className="font-serif tracking-widest mb-2" style={{color: "rgba(255,255,255,0.4)", fontSize: "0.85rem"}}>BLOOM LINK</p>
        <div className="flex justify-center gap-6 mb-3 flex-wrap">
          {[["Blooming Garden","/garden"],["経営者サポート","/support"],["Blooming Compass","/compass"],["プライバシーポリシー","/privacy"],["特定商取引法","/tokutei"],["お問い合わせ","/contact"]].map(([label,href]) => (
            <a key={label} href={href} style={{fontSize: "0.68rem", color: "rgba(255,255,255,0.3)", textDecoration: "none"}}>{label}</a>
          ))}
        </div>
        <p style={{color: "rgba(255,255,255,0.2)", fontSize: "0.68rem"}}>© 2026 BLOOM LINK. All rights reserved.</p>
      </footer>
    </div>
  );
}
