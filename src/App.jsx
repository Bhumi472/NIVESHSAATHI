import { useState, useEffect, useCallback } from "react";
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { fetchCandles, fetchProfile } from "./api.js";
import { runModels } from "./models.js";

/* ── Typography & Palette ─────────────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&family=Geist+Mono:wght@400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #f5f4f0;
    color: #18181b;
    font-family: 'Geist', 'Helvetica Neue', sans-serif;
    font-size: 14px;
    -webkit-font-smoothing: antialiased;
  }

  input, button, select { font-family: inherit; }

  @keyframes spin    { to { transform: rotate(360deg); } }
  @keyframes fadeIn  { from { opacity: 0; transform: translateY(8px); }
                       to   { opacity: 1; transform: translateY(0);   } }
  @keyframes breathe { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }

  .fade { animation: fadeIn 0.5s ease forwards; }
  .dot  { animation: breathe 2.2s ease-in-out infinite; }

  .row-hover:hover { background: #fafaf8 !important; }

  a { color: inherit; text-decoration: none; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #d4d2cc; border-radius: 4px; }
`;

/* ── Palette ──────────────────────────────────────────────────────────────── */
const P = {
  bg:      "#f5f4f0",
  surface: "#ffffff",
  subtle:  "#fafaf8",
  border:  "#e4e2db",
  border2: "#d4d2cc",
  ink:     "#18181b",
  ink2:    "#52525b",
  ink3:    "#a1a1aa",
  blue:    "#2563eb",
  blue2:   "#dbeafe",
  green:   "#16a34a",
  green2:  "#dcfce7",
  red:     "#dc2626",
  red2:    "#fee2e2",
  amber:   "#d97706",
  amber2:  "#fef3c7",
};

const serif = "'Instrument Serif', Georgia, serif";
const mono  = "'Geist Mono', 'Courier New', monospace";

/* ── Micro components ─────────────────────────────────────────────────────── */
function Mono({ children, size = 12, color = P.ink2 }) {
  return <span style={{ fontFamily:mono, fontSize:size, color }}>{children}</span>;
}

function Pill({ children, color = P.ink3, bg = P.border }) {
  return (
    <span style={{ fontFamily:mono, fontSize:10, letterSpacing:"0.06em",
      textTransform:"uppercase", padding:"3px 8px", borderRadius:3,
      background:bg, color, border:`1px solid ${P.border}` }}>
      {children}
    </span>
  );
}

function Signal({ signal }) {
  const cfg = {
    UP:   { label:"Likely Going Up",   bg:P.green2, color:P.green, dot:"#16a34a" },
    DOWN: { label:"Likely Going Down", bg:P.red2,   color:P.red,   dot:"#dc2626" },
    HOLD: { label:"Hold & Watch",      bg:P.amber2, color:P.amber, dot:"#d97706" },
  };
  const c = cfg[signal] || cfg.HOLD;
  return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:8,
      padding:"8px 14px", borderRadius:6, background:c.bg }}>
      <span style={{ width:7, height:7, borderRadius:"50%",
        background:c.dot, display:"inline-block" }} />
      <span style={{ fontSize:13, fontWeight:500, color:c.color }}>{c.label}</span>
    </div>
  );
}

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:P.surface, border:`1px solid ${P.border}`,
      borderRadius:6, padding:"10px 14px",
      boxShadow:"0 4px 24px rgba(0,0,0,0.06)" }}>
      <div style={{ fontFamily:mono, fontSize:11, color:P.ink3, marginBottom:8 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display:"flex", justifyContent:"space-between",
          gap:20, fontSize:12, marginTop:3 }}>
          <span style={{ color:p.color, fontFamily:mono }}>{p.name}</span>
          <span style={{ fontFamily:mono, color:P.ink, fontWeight:500 }}>
            ${Number(p.value).toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  );
};

/* ── Ticker buttons ───────────────────────────────────────────────────────── */
const TICKERS = ["AAPL","MSFT","GOOGL","TSLA","AMZN","META","NVDA","NFLX"];

/* ── Main App ─────────────────────────────────────────────────────────────── */
export default function App() {
  const [input,   setInput]   = useState("AAPL");
  const [symbol,  setSymbol]  = useState("AAPL");
  const [quote,   setQuote]   = useState(null);
  const [profile, setProfile] = useState(null);
  const [chart,   setChart]   = useState([]);
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [updated, setUpdated] = useState(null);

  const load = useCallback(async (sym) => {
    setLoading(true); setError(null); setResult(null);
    try {
      const [candles, prof] = await Promise.all([
        fetchCandles(sym), fetchProfile(sym),
      ]);
      setQuote(candles.quote);
      setProfile(prof);
      const prices = candles.c;
      const dates  = candles.t.map(ts =>
        new Date(ts * 1000).toLocaleDateString("en-US", { month:"short", day:"numeric" })
      );
      const models = runModels(prices, prof?.name || sym);
      setChart(dates.map((d, i) => ({
        date:   d,
        Actual: +prices[i].toFixed(2),
        RNN:    models.rnnPreds[i],
        LSTM:   models.lstmPreds[i],
      })));
      setResult(models);
      setUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(symbol); }, [symbol, load]);

  const search = (e) => {
    e.preventDefault();
    const s = input.trim().toUpperCase();
    if (s && s !== symbol) setSymbol(s);
  };

  const change    = quote ? quote.c - quote.pc : 0;
  const changePct = quote ? (change / quote.pc) * 100 : 0;
  const isUp      = change >= 0;
  const last30    = chart.slice(-30);

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
        background:P.bg }}>

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <header style={{ background:P.surface, borderBottom:`1px solid ${P.border}`,
          padding:"0 56px", height:56, display:"flex",
          alignItems:"center", justifyContent:"space-between",
          position:"sticky", top:0, zIndex:100 }}>

          <div style={{ display:"flex", alignItems:"center", gap:24 }}>
            <span style={{ fontFamily:serif, fontSize:20, color:P.ink,
              letterSpacing:"-0.3px" }}>
              NiveshSaathi
            </span>
            <nav style={{ display:"flex", gap:4 }}>
              {["Analysis","Markets","Learn"].map((n, i) => (
                <span key={n} style={{ padding:"5px 12px", borderRadius:5,
                  fontSize:13, color: i===0 ? P.ink : P.ink3,
                  background: i===0 ? P.bg : "transparent",
                  cursor:"pointer", fontWeight: i===0 ? 500 : 400 }}>
                  {n}
                </span>
              ))}
            </nav>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontFamily:mono, fontSize:11, color:P.ink3 }}>
              Data: Alpha Vantage
            </span>
            <div style={{ width:1, height:14, background:P.border }} />
            <span style={{ fontFamily:mono, fontSize:11, color:P.ink3 }}>
              Deploy: Vercel
            </span>
          </div>
        </header>

        {/* ── Main ───────────────────────────────────────────────────────── */}
        <main style={{ flex:1, maxWidth:1100, width:"100%",
          margin:"0 auto", padding:"48px 24px" }}>

          {/* Page heading */}
          <div style={{ marginBottom:36 }}>
            <h1 style={{ fontFamily:serif, fontSize:36, fontWeight:400,
              color:P.ink, lineHeight:1.1, marginBottom:10,
              letterSpacing:"-0.5px" }}>
              Stock Analysis
            </h1>
            <p style={{ color:P.ink2, fontSize:14, fontWeight:300,
              lineHeight:1.8, maxWidth:480 }}>
              Enter any stock ticker to get live price data, AI model predictions
              in plain language, and one-click access to your broker.
            </p>
          </div>

          {/* ── Search bar ─────────────────────────────────────────────── */}
          <div style={{ background:P.surface, border:`1px solid ${P.border}`,
            borderRadius:10, padding:"20px 24px", marginBottom:24 }}>

            <form onSubmit={search}
              style={{ display:"flex", gap:10, marginBottom:16 }}>
              <div style={{ flex:1, position:"relative" }}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value.toUpperCase())}
                  placeholder="Enter ticker symbol — AAPL, TSLA, RELIANCE.BSE..."
                  style={{ width:"100%", padding:"10px 14px",
                    border:`1px solid ${P.border}`, borderRadius:6,
                    fontSize:14, fontFamily:mono, color:P.ink,
                    background:P.subtle, outline:"none",
                    transition:"border-color 0.15s" }}
                  onFocus={e => e.target.style.borderColor = P.blue}
                  onBlur={e  => e.target.style.borderColor = P.border}
                />
              </div>
              <button type="submit"
                style={{ padding:"10px 24px", background:P.ink, color:"#fff",
                  border:"none", borderRadius:6, fontSize:13, fontWeight:500,
                  cursor:"pointer", letterSpacing:"0.01em",
                  transition:"opacity 0.15s" }}
                onMouseOver={e => e.target.style.opacity = "0.85"}
                onMouseOut={e  => e.target.style.opacity = "1"}>
                Analyse
              </button>
            </form>

            <div style={{ display:"flex", alignItems:"center", gap:8,
              flexWrap:"wrap" }}>
              <span style={{ fontSize:12, color:P.ink3, marginRight:4 }}>
                Quick:
              </span>
              {TICKERS.map(t => (
                <button key={t}
                  onClick={() => { setInput(t); setSymbol(t); }}
                  style={{ padding:"4px 11px", fontSize:12,
                    fontFamily:mono, cursor:"pointer",
                    border:`1px solid ${symbol===t ? P.ink : P.border}`,
                    background: symbol===t ? P.ink : P.surface,
                    color: symbol===t ? "#fff" : P.ink2,
                    borderRadius:4, transition:"all 0.12s" }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* ── Error ──────────────────────────────────────────────────── */}
          {error && (
            <div style={{ background:P.red2, border:`1px solid #fca5a5`,
              borderRadius:8, padding:"13px 18px", color:P.red,
              fontSize:13, fontFamily:mono, marginBottom:20 }}>
              {error}
            </div>
          )}

          {/* ── Loader ─────────────────────────────────────────────────── */}
          {loading && (
            <div style={{ textAlign:"center", padding:"80px 0" }}>
              <div style={{ width:22, height:22, margin:"0 auto 16px",
                border:`2px solid ${P.border}`, borderTop:`2px solid ${P.ink}`,
                borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />
              <p style={{ color:P.ink3, fontSize:12, fontFamily:mono }}>
                Fetching live data — running models
              </p>
            </div>
          )}

          {/* ── Results ────────────────────────────────────────────────── */}
          {!loading && result && quote && (
            <div className="fade">

              {/* ── Quote strip ─────────────────────────────────────── */}
              <div style={{ background:P.surface, border:`1px solid ${P.border}`,
                borderRadius:10, overflow:"hidden", marginBottom:20 }}>
                <div style={{ display:"grid",
                  gridTemplateColumns:"2.2fr 1fr 1fr 1fr 1fr" }}>

                  {/* Company */}
                  <div style={{ padding:"20px 24px",
                    borderRight:`1px solid ${P.border}` }}>
                    <div style={{ fontSize:11, fontFamily:mono,
                      color:P.ink3, letterSpacing:"0.06em",
                      textTransform:"uppercase", marginBottom:6 }}>
                      Company
                    </div>
                    <div style={{ fontFamily:serif, fontSize:22,
                      color:P.ink, letterSpacing:"-0.3px", marginBottom:2 }}>
                      {profile?.name || symbol}
                    </div>
                    <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                      <Mono color={P.ink3}>{symbol}</Mono>
                      <span style={{ color:P.border }}>·</span>
                      <Mono color={P.ink3}>{profile?.exchange || "NASDAQ"}</Mono>
                    </div>
                  </div>

                  {/* Price */}
                  {[
                    { label:"Last Close",   val:`$${quote.c?.toFixed(2)}`,
                      sub: null },
                    { label:"Change",
                      val:`${isUp?"+":""}${change.toFixed(2)}`,
                      sub:`${isUp?"+":""}${changePct.toFixed(2)}%`,
                      color: isUp ? P.green : P.red },
                    { label:"High",
                      val:`$${quote.h?.toFixed(2)}`, sub:null },
                    { label:"Low",
                      val:`$${quote.l?.toFixed(2)}`, sub:null },
                  ].map((item, i, arr) => (
                    <div key={item.label}
                      style={{ padding:"20px 20px",
                        borderRight: i < arr.length-1
                          ? `1px solid ${P.border}` : "none" }}>
                      <div style={{ fontSize:11, fontFamily:mono,
                        color:P.ink3, letterSpacing:"0.06em",
                        textTransform:"uppercase", marginBottom:6 }}>
                        {item.label}
                      </div>
                      <div style={{ fontFamily:serif, fontSize:20,
                        color: item.color || P.ink, letterSpacing:"-0.2px" }}>
                        {item.val}
                      </div>
                      {item.sub && (
                        <div style={{ fontFamily:mono, fontSize:11,
                          color: item.color, marginTop:2 }}>
                          {item.sub}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Live indicator strip */}
                <div style={{ borderTop:`1px solid ${P.border}`,
                  padding:"8px 24px", background:P.subtle,
                  display:"flex", alignItems:"center", gap:8 }}>
                  <span className="dot" style={{ width:6, height:6,
                    borderRadius:"50%", background:P.green,
                    display:"inline-block" }} />
                  <Mono color={P.green} size={11}>Live</Mono>
                  <span style={{ color:P.border }}>·</span>
                  <Mono color={P.ink3} size={11}>Updated {updated}</Mono>
                  <span style={{ color:P.border }}>·</span>
                  <Mono color={P.ink3} size={11}>
                    Alpha Vantage API
                  </Mono>
                </div>
              </div>

              {/* ── Two column layout ───────────────────────────────── */}
              <div style={{ display:"grid",
                gridTemplateColumns:"1.5fr 1fr", gap:20,
                marginBottom:20 }}>

                {/* Chart */}
                <div style={{ background:P.surface,
                  border:`1px solid ${P.border}`,
                  borderRadius:10, padding:24 }}>

                  <div style={{ display:"flex", justifyContent:"space-between",
                    alignItems:"flex-start", marginBottom:20 }}>
                    <div>
                      <div style={{ fontFamily:serif, fontSize:16,
                        color:P.ink, letterSpacing:"-0.2px" }}>
                        Price vs Prediction
                      </div>
                      <div style={{ fontFamily:mono, fontSize:11,
                        color:P.ink3, marginTop:3 }}>
                        Last 30 trading days · {symbol}
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontFamily:mono, fontSize:10,
                        color:P.ink3, letterSpacing:"0.06em",
                        textTransform:"uppercase", marginBottom:4 }}>
                        Best model
                      </div>
                      <Pill
                        children={result.winner}
                        color={result.winner==="LSTM" ? P.red : P.blue}
                        bg={result.winner==="LSTM" ? P.red2  : P.blue2}
                      />
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={last30}
                      margin={{ top:4, right:4, bottom:0, left:0 }}>
                      <CartesianGrid stroke={P.border}
                        strokeDasharray="4 4" vertical={false} />
                      <XAxis dataKey="date"
                        tick={{ fill:P.ink3, fontSize:11, fontFamily:"Geist Mono" }}
                        axisLine={{ stroke:P.border }} tickLine={false}
                        interval={5} />
                      <YAxis
                        tick={{ fill:P.ink3, fontSize:11, fontFamily:"Geist Mono" }}
                        axisLine={false} tickLine={false}
                        tickFormatter={v => `$${v}`} width={58}
                        domain={["auto","auto"]} />
                      <Tooltip content={<ChartTip />} />
                      <Legend
                        wrapperStyle={{ fontSize:11, fontFamily:"Geist Mono",
                          paddingTop:14 }} />
                      <Line type="monotone" dataKey="Actual"
                        stroke={P.ink} strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="RNN"
                        stroke={P.blue} strokeWidth={1.5}
                        dot={false} strokeDasharray="6 3" />
                      <Line type="monotone" dataKey="LSTM"
                        stroke={P.red} strokeWidth={1.5}
                        dot={false} strokeDasharray="3 3" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* AI Analysis */}
                <div style={{ background:P.surface,
                  border:`1px solid ${P.border}`,
                  borderRadius:10, padding:24 }}>

                  <div style={{ fontFamily:mono, fontSize:10,
                    color:P.ink3, letterSpacing:"0.06em",
                    textTransform:"uppercase", marginBottom:16 }}>
                    AI Analysis
                  </div>

                  {/* Signals */}
                  <div style={{ display:"flex", flexDirection:"column",
                    gap:8, marginBottom:20 }}>
                    <div style={{ display:"flex", justifyContent:"space-between",
                      alignItems:"center" }}>
                      <Mono color={P.ink3} size={11}>RNN Model</Mono>
                      <Signal signal={result.rnnDir.signal} />
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between",
                      alignItems:"center" }}>
                      <Mono color={P.ink3} size={11}>LSTM Model</Mono>
                      <Signal signal={result.lstmDir.signal} />
                    </div>
                  </div>

                  <div style={{ borderTop:`1px solid ${P.border}`,
                    paddingTop:16, display:"flex",
                    flexDirection:"column", gap:10 }}>
                    {[
                      result.explanation.trendLine,
                      result.explanation.agreement,
                      result.explanation.risk,
                      result.explanation.advice,
                    ].map((line, i) => (
                      <div key={i} style={{ display:"flex",
                        gap:10, alignItems:"flex-start" }}>
                        <span style={{ fontFamily:mono, fontSize:10,
                          color:P.border, marginTop:2, flexShrink:0 }}>
                          {String(i+1).padStart(2,"0")}
                        </span>
                        <p style={{ fontSize:12, color:P.ink2,
                          lineHeight:1.75 }}>{line}</p>
                      </div>
                    ))}
                  </div>

                  {/* Invest */}
                  <div style={{ borderTop:`1px solid ${P.border}`,
                    marginTop:20, paddingTop:16 }}>
                    <div style={{ fontFamily:mono, fontSize:10,
                      color:P.ink3, letterSpacing:"0.06em",
                      textTransform:"uppercase", marginBottom:10 }}>
                      Invest via
                    </div>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                      {[
                        { n:"Groww",     u:`https://groww.in/stocks/${symbol}` },
                        { n:"Zerodha",   u:"https://zerodha.com/" },
                        { n:"Angel One", u:"https://www.angelone.in/" },
                      ].map(b => (
                        <a key={b.n} href={b.u} target="_blank"
                          rel="noopener noreferrer"
                          style={{ padding:"7px 14px",
                            background:P.bg, border:`1px solid ${P.border}`,
                            borderRadius:5, fontSize:12, color:P.ink,
                            fontWeight:500, cursor:"pointer",
                            transition:"all 0.12s" }}
                          onMouseOver={e => {
                            e.currentTarget.style.background = P.ink;
                            e.currentTarget.style.color = "#fff";
                          }}
                          onMouseOut={e => {
                            e.currentTarget.style.background = P.bg;
                            e.currentTarget.style.color = P.ink;
                          }}>
                          {b.n}
                        </a>
                      ))}
                    </div>
                    <p style={{ marginTop:10, fontSize:11,
                      color:P.ink3, fontFamily:mono, lineHeight:1.6 }}>
                      Not financial advice. Do your own research.
                    </p>
                  </div>
                </div>
              </div>

              {/* ── Metrics table ───────────────────────────────────── */}
              <div style={{ background:P.surface,
                border:`1px solid ${P.border}`,
                borderRadius:10, overflow:"hidden", marginBottom:20 }}>

                {/* Header */}
                <div style={{ display:"grid",
                  gridTemplateColumns:"1.5fr 1fr 1fr",
                  borderBottom:`1px solid ${P.border}`,
                  background:P.subtle }}>
                  {[
                    { label:"Performance Metric", dot:null },
                    { label:"Simple RNN",          dot:P.blue },
                    { label:"LSTM",                dot:P.red },
                  ].map((h, i) => (
                    <div key={h.label}
                      style={{ padding:"12px 20px",
                        borderLeft: i>0 ? `1px solid ${P.border}` : "none",
                        display:"flex", alignItems:"center", gap:7 }}>
                      {h.dot && (
                        <span style={{ width:8, height:8, borderRadius:"50%",
                          background:h.dot, display:"inline-block" }} />
                      )}
                      <span style={{ fontFamily:mono, fontSize:11,
                        color:P.ink2, letterSpacing:"0.04em",
                        textTransform:"uppercase" }}>
                        {h.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Rows */}
                {[
                  ["Mean Squared Error",  "MSE",  false],
                  ["Root Mean Sq. Error", "RMSE", false],
                  ["Mean Absolute Error", "MAE",  false],
                  ["R\u00b2 Score",       "R2",   true],
                ].map(([label, key, higher], ri) => {
                  const rv = parseFloat(result.metrics.RNN[key]);
                  const lv = parseFloat(result.metrics.LSTM[key]);
                  const rWins = higher ? rv >= lv : rv <= lv;
                  return (
                    <div key={key} className="row-hover"
                      style={{ display:"grid",
                        gridTemplateColumns:"1.5fr 1fr 1fr",
                        borderBottom: ri < 3
                          ? `1px solid ${P.border}` : "none" }}>
                      <div style={{ padding:"12px 20px",
                        fontSize:13, color:P.ink2 }}>
                        {label}
                      </div>
                      {[
                        { val:result.metrics.RNN[key],  wins:rWins  },
                        { val:result.metrics.LSTM[key], wins:!rWins },
                      ].map((cell, ci) => (
                        <div key={ci}
                          style={{ padding:"12px 20px",
                            borderLeft:`1px solid ${P.border}`,
                            fontFamily:mono, fontSize:13,
                            color: cell.wins ? P.green : P.ink,
                            fontWeight: cell.wins ? 500 : 400,
                            display:"flex", alignItems:"center", gap:6 }}>
                          {cell.val}
                          {cell.wins && (
                            <span style={{ fontSize:10, color:P.green,
                              background:P.green2, padding:"2px 6px",
                              borderRadius:3, fontWeight:500 }}>
                              Better
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* ── Pipeline strip ──────────────────────────────────── */}
              <div style={{ background:P.surface,
                border:`1px solid ${P.border}`, borderRadius:10,
                padding:"14px 24px", display:"flex",
                alignItems:"center", gap:0, flexWrap:"wrap" }}>
                {[
                  "Alpha Vantage",
                  "RNN + LSTM Models",
                  "React + Vite",
                  "Vercel",
                ].map((item, i, arr) => (
                  <span key={item} style={{ display:"flex", alignItems:"center" }}>
                    <span style={{ fontSize:12, fontFamily:mono,
                      color:P.ink2, padding:"5px 12px",
                      background:P.subtle, border:`1px solid ${P.border}`,
                      borderRadius:4 }}>
                      {item}
                    </span>
                    {i < arr.length-1 && (
                      <span style={{ color:P.border,
                        padding:"0 10px", fontSize:14 }}>
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>

            </div>
          )}
        </main>

        {/* ── Footer ──────────────────────────────────────────────────── */}
        <footer style={{ background:P.surface,
          borderTop:`1px solid ${P.border}`,
          padding:"16px 56px",
          display:"flex", justifyContent:"space-between",
          alignItems:"center" }}>
          <span style={{ fontFamily:serif, fontSize:15, color:P.ink }}>
            NiveshSaathi
          </span>
          <div style={{ display:"flex", gap:20, alignItems:"center" }}>
            <Mono color={P.ink3}>Smart stock analysis</Mono>
            <div style={{ width:1, height:12, background:P.border }} />
            <Mono color={P.ink3}>Not financial advice</Mono>
          </div>
        </footer>

      </div>
    </>
  );
}
