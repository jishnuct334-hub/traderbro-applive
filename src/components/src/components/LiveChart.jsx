import React from 'react';

export default function LiveChart({ indices = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {indices.map((item) => (
        <div
          key={item.symbol}
          className="bg-[#112240] border border-slate-700/70 rounded-2xl p-3.5"
        >
          <div className="text-xs text-slate-400 font-medium">{item.symbol}</div>
          <div className="text-xl font-bold text-white mt-1">
            {Number(item.price).toLocaleString('en-IN')}
          </div>
          <div
            className={`text-xs font-semibold mt-1 ${
              item.up ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {item.up ? '▲' : '▼'} {item.changePct}%
          </div>
        </div>
      ))}
    </div>
  );
}
