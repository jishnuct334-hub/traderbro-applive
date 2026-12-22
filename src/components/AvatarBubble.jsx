import React, { useState } from 'react';

export default function AvatarBubble({ text, lang = 'ml' }) {
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text || 'Welcome to TraderBro');
    utter.lang = lang === 'ml' ? 'ml-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="flex items-center gap-3 bg-[#112240] border border-cyan-500/30 rounded-2xl p-3">
      <img
        src="/avatar.png"
        alt="TraderBro AI"
        className={`w-14 h-14 rounded-full object-cover border-2 ${
          speaking ? 'border-emerald-400 animate-pulse' : 'border-cyan-400'
        }`}
      />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-emerald-400 font-semibold">TraderBro AI Avatar</div>
        <p className="text-sm text-slate-200 line-clamp-2">{text}</p>
      </div>
      <button
        onClick={speak}
        className="px-3 py-1.5 rounded-xl bg-emerald-500 text-[#0A192F] font-semibold text-xs shrink-0"
      >
        {speaking ? 'Speaking...' : 'Speak'}
      </button>
    </div>
  );
}
