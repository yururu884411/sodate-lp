"use client";

import { useState } from "react";

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span className="font-bold text-green-700 text-lg">ソダーテ</span>
        </div>
        <a
          href="#register"
          className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-full transition-colors"
        >
          早期登録
        </a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16 bg-gradient-to-b from-green-50 to-white text-center">
      <div className="animate-float text-7xl mb-6">🌱</div>
      <p className="text-green-600 font-semibold text-sm tracking-widest uppercase mb-3">So Date</p>
      <h1 className="text-3xl md:text-5xl font-bold text-green-900 leading-snug mb-4">
        AIがあなたの習慣を
        <br />
        一緒に育てる
      </h1>
      <p className="text-gray-600 text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed">
        毎日一言書くだけで、AIがあなたの性格や傾向を理解して
        続けやすいアドバイスをくれる習慣コーチアプリ
      </p>
      <a
        href="https://sodate.vercel.app/auth/signup"
        className="inline-block bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transition-all"
      >
        早期登録はこちら 🌿
      </a>
      <p className="text-gray-400 text-sm mt-4">無料で登録できます・1分で完了</p>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      emoji: "😔",
      text: "「今日こそ始める」と思っても\n3日で終わってしまう",
    },
    {
      emoji: "😤",
      text: "一般的なアドバイスばかりで\n自分には合わない",
    },
    {
      emoji: "😩",
      text: "続けるのが辛くて\n自分を責めてしまう",
    },
  ];

  return (
    <section className="py-20 px-4 bg-amber-50">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-amber-600 font-semibold text-sm tracking-widest uppercase mb-2">Problem</p>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-3">
          習慣が続かない本当の理由
        </h2>
        <p className="text-center text-gray-500 mb-12 text-sm md:text-base">
          意志が弱いのではありません。方法がズレているだけ。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 text-center"
            >
              <div className="text-4xl mb-4">{p.emoji}</div>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm md:text-base">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      emoji: "🤝",
      title: "あなただけのAIコーチ",
      desc: "日々の記録からあなたの性格・ペース・好みを学習。「あなたらしい続け方」を提案します。",
      color: "bg-green-50 border-green-200",
    },
    {
      emoji: "✍️",
      title: "1日1行でOK",
      desc: "長い日記は不要。今日の気分や一言コメントだけで大丈夫。ハードルを限りなく低く保ちます。",
      color: "bg-teal-50 border-teal-200",
    },
    {
      emoji: "📈",
      title: "成長が見える",
      desc: "継続日数・変化グラフ・AIからの振り返りコメントで、小さな成長を実感できます。",
      color: "bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-green-600 font-semibold text-sm tracking-widest uppercase mb-2">Features</p>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-green-900 mb-3">
          ソダーテの3つの特徴
        </h2>
        <p className="text-center text-gray-500 mb-12 text-sm md:text-base">
          あなたの習慣を、あなたのペースで育てます。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border ${f.color} text-center`}
            >
              <div className="text-5xl mb-4">{f.emoji}</div>
              <h3 className="font-bold text-green-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      emoji: "📝",
      title: "習慣を登録する",
      desc: "続けたいこと（運動・読書・早起きなど）をアプリに登録。目標の大きさは自由です。",
    },
    {
      step: "02",
      emoji: "💬",
      title: "毎日一言チェックイン",
      desc: "「今日はできた」「少し疲れた」などをひとこと記録。AIが読み取って理解を深めます。",
    },
    {
      step: "03",
      emoji: "🌱",
      title: "AIが育て方を最適化",
      desc: "あなたのパターンを学んだAIが、明日の一歩を提案。無理なく続けられる方法を一緒に見つけます。",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-3xl mx-auto">
        <p className="text-center text-green-600 font-semibold text-sm tracking-widest uppercase mb-2">How It Works</p>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-green-900 mb-12">
          3ステップで始められる
        </h2>
        <div className="flex flex-col gap-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-start gap-5">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">
                {s.step}
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{s.emoji}</span>
                  <h3 className="font-bold text-green-900 text-base">{s.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "無料プラン",
      price: "¥0",
      period: "ずっと無料",
      features: [
        "習慣登録（最大2つ）",
        "毎日のチェックイン",
        "基本AIアドバイス",
        "7日間の振り返り",
      ],
      cta: "無料で始める",
      highlight: false,
    },
    {
      name: "プレミアムプラン",
      price: "¥980",
      period: "月額（税込）",
      features: [
        "習慣登録（無制限）",
        "毎日のチェックイン",
        "パーソナライズAIコーチ",
        "詳細な成長グラフ",
        "月次レポート",
        "優先サポート",
      ],
      cta: "早期登録でお得に",
      highlight: true,
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-green-600 font-semibold text-sm tracking-widest uppercase mb-2">Pricing</p>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-green-900 mb-3">
          料金プラン
        </h2>
        <p className="text-center text-gray-500 mb-12 text-sm">
          早期登録者には特別割引をご用意しています 🎁
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border-2 ${
                plan.highlight
                  ? "border-green-400 bg-green-50 shadow-lg"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.highlight && (
                <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                  おすすめ
                </div>
              )}
              <h3 className="font-bold text-gray-800 text-lg mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold text-green-700">{plan.price}</span>
              </div>
              <p className="text-gray-400 text-sm mb-5">{plan.period}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500 font-bold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.highlight ? "https://sodate.vercel.app/auth/signup" : "#register"}
                className={`block text-center font-bold py-3 rounded-full transition-colors text-sm ${
                  plan.highlight
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="register" className="py-24 px-4 bg-gradient-to-b from-green-500 to-green-700 text-white text-center">
      <div className="max-w-lg mx-auto">
        <div className="text-5xl mb-4">🌿</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          今すぐ習慣を育て始めよう
        </h2>
        <p className="text-green-100 mb-8 text-sm md:text-base leading-relaxed">
          早期登録者には、プレミアムプランを<br />
          <strong>最初の3ヶ月50%OFF</strong>でご提供します。
        </p>
        {submitted ? (
          <div className="bg-white/20 rounded-2xl p-6 backdrop-blur">
            <div className="text-4xl mb-2">🎉</div>
            <p className="font-bold text-lg">登録ありがとうございます！</p>
            <p className="text-green-100 text-sm mt-1">
              サービス開始時にご連絡します。楽しみにお待ちください🌱
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="メールアドレスを入力"
              required
              className="flex-1 px-4 py-3 rounded-full text-gray-800 text-sm outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-white text-green-700 font-bold px-6 py-3 rounded-full hover:bg-green-50 active:scale-95 transition-all text-sm whitespace-nowrap shadow"
            >
              無料で早期登録 →
            </button>
          </form>
        )}
        <p className="text-green-200 text-xs mt-4">
          スパムメールは送りません。いつでも退会できます。
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-green-900 text-green-300 text-center py-8 px-4">
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-xl">🌱</span>
        <span className="font-bold text-white">ソダーテ（So Date）</span>
      </div>
      <p className="text-xs mb-4">AIがあなたの習慣を一緒に育てる</p>
      <div className="flex justify-center gap-6 text-xs mb-4">
        <a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a>
        <a href="#" className="hover:text-white transition-colors">利用規約</a>
        <a href="#" className="hover:text-white transition-colors">お問い合わせ</a>
      </div>
      <p className="text-xs text-green-500">© 2025 ソダーテ All rights reserved.</p>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  );
}
