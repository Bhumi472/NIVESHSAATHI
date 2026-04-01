const KEY  = import.meta.env.VITE_AV_KEY;
const BASE = "https://www.alphavantage.co/query";

export async function fetchCandles(symbol) {
  const res  = await fetch(
    `${BASE}?function=TIME_SERIES_DAILY&symbol=${symbol}&outputsize=compact&apikey=${KEY}`
  );
  if (!res.ok) throw new Error("Could not fetch price history.");
  const data = await res.json();

  if (data["Note"])        throw new Error("API rate limit reached. Wait 1 minute and try again.");
  if (data["Information"]) throw new Error("API rate limit reached. Wait 1 minute and try again.");

  const series = data["Time Series (Daily)"];
  if (!series) throw new Error(`No data found for "${symbol}". Check the ticker symbol.`);

  const dates  = Object.keys(series).sort().slice(-90);
  const closes = dates.map(d => parseFloat(series[d]["4. close"]));
  const times  = dates.map(d => Math.floor(new Date(d).getTime() / 1000));

  const last  = series[dates[dates.length - 1]];
  const prev  = series[dates[dates.length - 2]];
  const quote = {
    c:  parseFloat(last["4. close"]),
    o:  parseFloat(last["1. open"]),
    h:  parseFloat(last["2. high"]),
    l:  parseFloat(last["3. low"]),
    pc: parseFloat(prev["4. close"]),
  };

  return { c: closes, t: times, s: "ok", quote };
}

export async function fetchQuote(symbol)  { return null; }

export async function fetchProfile(symbol) {
  const res  = await fetch(
    `${BASE}?function=OVERVIEW&symbol=${symbol}&apikey=${KEY}`
  );
  if (!res.ok) return null;
  const data = await res.json();
  if (!data.Name) return null;
  return { name: data.Name, exchange: data.Exchange };
}