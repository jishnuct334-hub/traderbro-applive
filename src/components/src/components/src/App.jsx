import React, { useEffect, useState } from 'react';
import AvatarBubble from './components/AvatarBubble';
import LiveChart from './components/LiveChart';
import { COURSES } from './data/courses';
import { TRANSLATIONS } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('ml');
  const [tab, setTab] = useState('home');
  const [indices, setIndices] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [aiReply, setAiReply] = useState('നമസ്കാരം ജിഷ്ണു! ചാർട്ടുകൾ പഠിക്കാൻ TraderBro AI റെഡിയാണ്.');
  const [loadingAi, setLoadingAi] = useState(false);
  const [balance, setBalance] = useState(100000);
  const [positions, setPositions] = useState([]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const loadMarket = async () => {
      try {
        const res = await fetch('/api/market');
        const data = await res.json();
        if (data?.indices) setIndices(data.indices);
      } catch {}
    };
    loadMarket();
    const id = setInterval(loadMarket, 5000);
    return () => clearInterval(id);
  }, []);

  const askAi = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, lang })
      });
      const data = await res.json();
      setAiReply(data.reply || 'No response');
    } catch {
      setAiReply('Network error');
    } finally {
      setLoadingAi(false);
    }
  };

  const paperTrade = (side) => {
    const spot = indices[0]?.price || 24850;
    const cost = 10000;
    if (side === 'BUY' && balance >= cost) {
      setBalance((b) => b - cost);
      setPositions((p) => [{ id: Date.now(), side, spot, cost }, ...p]);
    } else if (side === 'SELL' && positions.length > 0) {
      const [last, ...rest] = positions;
      setPositions(rest);
      setBalance((b) => b + last.cost + Math.round((Math.random() - 0.45) * 600));
    }
  };

  return (
    <div className="min-h-screen bg-[#0A192F] text-white pb-20">
      <header className="sticky top-0 z-20 bg-[#0A192F]/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-cyan-400">
            Trader<span className="text-emerald-400">Bro</span>
          </h1>
          <p className="text-[11px] text-slate-400">{t.tagline}</p>
        </div>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="bg-[#112240] border border-slate-700 rounded-lg px-2 py-1 text-xs"
        >
          <option value="ml">മലയാളം</option>
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-4">
        <div className="bg-amber-500/10 border border-amber-500/40 text-amber-200 text-xs rounded-xl p-3">
          {t.disclaimer}
        </div>

        <AvatarBubble text={aiReply} lang={lang} />

        {tab === 'home' && (
          <section className="space-y-4">
            <LiveChart indices={indices} />
            <form onSubmit={askAi} className="bg-[#112240] rounded-2xl p-3 space-y-2 border border-slate-700/70">
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t.aiPlaceholder}
                className="w-full bg-[#0A192F] rounded-xl p-2.5 text-sm border border-slate-700 focus:outline-none focus:border-cyan-400"
              />
              <button
                disabled={loadingAi}
                className="w-full py-2.5 rounded-xl bg-cyan-500 text-[#0A192F] font-bold text-sm"
              >
                {loadingAi ? 'Analyzing...' : t.askBtn}
              </button>
            </form>
          </section>
        )}

        {tab === 'paper' && (
          <section className="bg-[#112240] rounded-2xl p-4 space-y-3 border border-slate-700/70">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-300">Virtual Balance</span>
              <span className="text-lg font-bold text-emerald-400">₹{balance.toLocaleString('en-IN')}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => paperTrade('BUY')} className="py-2.5 rounded-xl bg-emerald-500 text-[#0A192F] font-bold text-sm">
                {t.paperBuy}
              </button>
              <button onClick={() => paperTrade('SELL')} className="py-2.5 rounded-xl bg-rose-500 text-white font-bold text-sm">
                {t.paperSell}
              </button>
            </div>
            <div className="text-xs text-slate-400">Open Positions: {positions.length}</div>
          </section>
        )}

        {tab === 'courses' && (
          <section className="space-y-2.5">
            {COURSES.map((c) => (
              <div key={c.id} className="bg-[#112240] border border-slate-700/70 rounded-2xl p-3.5">
                <div className="flex justify-between text-xs text-cyan-400 font-semibold">
                  <span>{c.level}</span>
                  <span>{c.duration}</span>
                </div>
                <div className="text-base font-bold mt-1">{c.title}</div>
                <p className="text-xs text-slate-300 mt-1">{c.summary}</p>
              </div>
            ))}
          </section>
        )}
      </main>

      <nav className="fixed bottom-0 inset-x-0 bg-[#0A192F]/95 border-t border-slate-800 flex justify-around py-2.5 text-xs">
        <button onClick={() => setTab('home')} className={tab === 'home' ? 'text-cyan-400 font-bold' : 'text-slate-400'}>
          AI & Market
        </button>
        <button onClick={() => setTab('paper')} className={tab === 'paper' ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
          Paper Trade
        </button>
        <button onClick={() => setTab('courses')} className={tab === 'courses' ? 'text-cyan-400 font-bold' : 'text-slate-400'}>
          Courses
        </button>
      </nav>
    </div>
  );
}
