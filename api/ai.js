export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { prompt, lang = 'ml', imageBase64 = null, mimeType = 'image/png' } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(200).json({
      reply: imageBase64
        ? 'Demo Vision Mode: Add GEMINI_API_KEY in Vercel to analyze uploaded candlestick charts. Always confirm EMA 9/20 & stop-loss.'
        : `Demo Chat Mode: Add GEMINI_API_KEY in Vercel. Question: "${prompt}" — Educational purpose only.`
    });
  }

  try {
    const parts = [
      {
        text: `You are TraderBro AI, an educational trading tutor. Reply concisely in language "${lang}". Never give guaranteed buy/sell tips; always note risk management.`
      }
    ];
    if (prompt) parts.push({ text: prompt });
    if (imageBase64) {
      parts.push({ inline_data: { mime_type: mimeType, data: imageBase64 } });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }] })
      }
    );
    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from AI.';
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'AI service error' });
  }
}
