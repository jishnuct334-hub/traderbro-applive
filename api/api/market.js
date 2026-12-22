export default async function handler(req, res) {
  // Replace with cached Angel One SmartAPI / Upstox feed in production
  const now = Date.now();
  const jitter = (base, amp) => Number((base + Math.sin(now / 4000) * amp).toFixed(2));

  res.setHeader('Cache-Control', 's-maxage=3, stale-while-revalidate=10');
  return res.status(200).json({
    updatedAt: new Date(now).toISOString(),
    indices: [
      { symbol: 'NIFTY 50', price: jitter(24852.4, 18), changePct: 0.84, up: true },
      { symbol: 'BANK NIFTY', price: jitter(52410.15, 45), changePct: 1.12, up: true },
      { symbol: 'SENSEX', price: jitter(81620.8, 55), changePct: -0.21, up: false }
    ]
  });
}
