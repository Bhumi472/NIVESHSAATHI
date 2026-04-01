import { useState, useEffect, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { fetchCandles, fetchProfile } from "./api.js";
import { runModels } from "./models.js";

/* ── Windows 2000 CSS ─────────────────────────────────────────────────────── */
const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #008080;
    color: #000000;
    font-family: 'Tahoma', 'MS Sans Serif', Arial, sans-serif;
    font-size: 11px;
  }

  input, button, select, textarea { font-family: 'Tahoma', 'MS Sans Serif', Arial, sans-serif; font-size: 11px; }

  /* Classic Windows beveled borders */
  .win-raised {
    border-top:    2px solid #ffffff;
    border-left:   2px solid #ffffff;
    border-bottom: 2px solid #404040;
    border-right:  2px solid #404040;
  }
  .win-sunken {
    border-top:    2px solid #404040;
    border-left:   2px solid #404040;
    border-bottom: 2px solid #ffffff;
    border-right:  2px solid #ffffff;
  }
  .win-panel {
    border-top:    1px solid #dfdfdf;
    border-left:   1px solid #dfdfdf;
    border-bottom: 1px solid #808080;
    border-right:  1px solid #808080;
  }
  .win-inset {
    border-top:    1px solid #808080;
    border-left:   1px solid #808080;
    border-bottom: 1px solid #dfdfdf;
    border-right:  1px solid #dfdfdf;
  }

  /* Title bar */
  .win-titlebar {
    background: linear-gradient(to right, #000080, #1084d0);
    color: #ffffff;
    font-weight: bold;
    font-size: 11px;
    padding: 3px 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    user-select: none;
  }

  /* Classic button */
  .win-btn {
    background: #d4d0c8;
    color: #000000;
    border-top:    2px solid #ffffff;
    border-left:   2px solid #ffffff;
    border-bottom: 2px solid #404040;
    border-right:  2px solid #404040;
    padding: 3px 12px;
    cursor: pointer;
    font-size: 11px;
    font-family: 'Tahoma', 'MS Sans Serif', Arial, sans-serif;
    min-height: 23px;
    white-space: nowrap;
  }
  .win-btn:active {
    border-top:    2px solid #404040;
    border-left:   2px solid #404040;
    border-bottom: 2px solid #ffffff;
    border-right:  2px solid #ffffff;
    padding: 4px 11px 2px 13px;
  }
  .win-btn:hover { background: #e0ddd5; }
  .win-btn.active {
    border-top:    2px solid #404040;
    border-left:   2px solid #404040;
    border-bottom: 2px solid #ffffff;
    border-right:  2px solid #ffffff;
    background: #b8b4ac;
  }

  /* Tab button */
  .win-tab {
    background: #d4d0c8;
    color: #000000;
    border: 1px solid #808080;
    border-bottom: none;
    padding: 3px 14px;
    cursor: pointer;
    font-size: 11px;
    font-family: 'Tahoma', 'MS Sans Serif', Arial, sans-serif;
    position: relative;
    top: 1px;
  }
  .win-tab.active {
    background: #d4d0c8;
    border-top:  2px solid #ffffff;
    border-left: 2px solid #ffffff;
    border-right: 1px solid #808080;
    border-bottom: 2px solid #d4d0c8;
    font-weight: bold;
    z-index: 1;
  }

  /* Input field */
  .win-input {
    background: #ffffff;
    border-top:    2px solid #808080;
    border-left:   2px solid #808080;
    border-bottom: 2px solid #dfdfdf;
    border-right:  2px solid #dfdfdf;
    padding: 2px 6px;
    font-size: 11px;
    outline: none;
    height: 22px;
  }
  .win-input:focus {
    border-color: #000080;
  }

  /* Table */
  .win-table { width: 100%; border-collapse: collapse; font-size: 11px; }
  .win-table th {
    background: #d4d0c8;
    border-bottom: 2px solid #808080;
    border-right: 1px solid #808080;
    padding: 4px 8px;
    text-align: left;
    font-weight: bold;
    white-space: nowrap;
  }
  .win-table td {
    padding: 3px 8px;
    border-bottom: 1px solid #e0ddd5;
    border-right: 1px solid #e0ddd5;
  }
  .win-table tr:hover td { background: #000080; color: #ffffff; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 16px; height: 16px; }
  ::-webkit-scrollbar-track { background: #d4d0c8; border: 1px inset #808080; }
  ::-webkit-scrollbar-thumb {
    background: #d4d0c8;
    border-top: 2px solid #ffffff;
    border-left: 2px solid #ffffff;
    border-bottom: 2px solid #404040;
    border-right: 2px solid #404040;
  }

  /* Taskbar */
  .win-taskbar {
    background: #d4d0c8;
    border-top: 2px solid #ffffff;
    height: 32px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 0 8px;
    position: fixed;
    bottom: 0; left: 0; right: 0;
    z-index: 9999;
  }

  .start-btn {
    background: #d4d0c8;
    border-top:    2px solid #ffffff;
    border-left:   2px solid #ffffff;
    border-bottom: 2px solid #404040;
    border-right:  2px solid #404040;
    padding: 2px 8px;
    font-weight: bold;
    font-size: 11px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    height: 24px;
  }

  .taskbar-clock {
    margin-left: auto;
    background: #d4d0c8;
    border-top: 1px solid #808080;
    border-left: 1px solid #808080;
    border-bottom: 1px solid #ffffff;
    border-right: 1px solid #ffffff;
    padding: 2px 8px;
    font-size: 11px;
  }

  /* Menu bar */
  .win-menubar {
    background: #d4d0c8;
    border-bottom: 1px solid #808080;
    padding: 2px 4px;
    display: flex;
    gap: 0;
    font-size: 11px;
  }
  .win-menubar span {
    padding: 2px 8px;
    cursor: pointer;
  }
  .win-menubar span:hover { background: #000080; color: #ffffff; }

  /* Toolbar */
  .win-toolbar {
    background: #d4d0c8;
    border-bottom: 1px solid #808080;
    padding: 3px 4px;
    display: flex;
    align-items: center;
    gap: 2px;
    flex-wrap: wrap;
  }
  .toolbar-sep {
    width: 1px;
    background: #808080;
    height: 22px;
    margin: 0 4px;
    border-right: 1px solid #ffffff;
  }

  /* Status bar */
  .win-statusbar {
    background: #d4d0c8;
    border-top: 1px solid #808080;
    padding: 2px 4px;
    display: flex;
    align-items: center;
    font-size: 11px;
    gap: 4px;
    flex-wrap: wrap;
  }
  .status-panel {
    border-top: 1px solid #808080;
    border-left: 1px solid #808080;
    border-bottom: 1px solid #ffffff;
    border-right: 1px solid #ffffff;
    padding: 1px 8px;
    font-size: 11px;
  }

  /* Window chrome */
  .win-window {
    background: #d4d0c8;
    border-top:    2px solid #ffffff;
    border-left:   2px solid #ffffff;
    border-bottom: 2px solid #404040;
    border-right:  2px solid #404040;
  }

  /* Titlebar close/min/max buttons */
  .win-chrome-btn {
    background: #d4d0c8;
    border-top:    1px solid #ffffff;
    border-left:   1px solid #ffffff;
    border-bottom: 1px solid #404040;
    border-right:  1px solid #404040;
    width: 16px;
    height: 14px;
    font-size: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #000000;
  }
  .win-chrome-btn:active {
    border-top:    1px solid #404040;
    border-bottom: 1px solid #ffffff;
    border-left:   1px solid #404040;
    border-right:  1px solid #ffffff;
  }

  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }

  .blink { animation: blink 1.2s step-end infinite; }

  a { color: #0000ff; text-decoration: underline; }
  a:visited { color: #800080; }
  a:hover { color: #ff0000; }
`;

/* ── Win2K Palette ───────────────────────────────────────────────────────── */
const W = {
  silver:  "#d4d0c8",
  white:   "#ffffff",
  black:   "#000000",
  dark:    "#404040",
  gray:    "#808080",
  teal:    "#008080",
  navy:    "#000080",
  green:   "#008000",
  red:     "#cc0000",
  blue:    "#0000ff",
  hilite:  "#316ac5",
};

/* ── Mini Components ─────────────────────────────────────────────────────── */
function WinWindow({ title, icon = "📊", children, style = {} }) {
  return (
    <div className="win-window" style={{ ...style }}>
      <div className="win-titlebar">
        <span style={{ display:"flex", alignItems:"center", gap:4 }}>
          <span style={{ fontSize:12 }}>{icon}</span>
          {title}
        </span>
        <div style={{ display:"flex", gap:2 }}>
          <span className="win-chrome-btn">_</span>
          <span className="win-chrome-btn" style={{ fontSize:9 }}>□</span>
          <span className="win-chrome-btn" style={{ fontWeight:"bold" }}>×</span>
        </div>
      </div>
      {children}
    </div>
  );
}

function GroupBox({ label, children, style = {} }) {
  return (
    <fieldset style={{ border:`1px solid ${W.gray}`, borderTop:"none",
      padding:"8px 8px 8px", position:"relative", ...style }}>
      <legend style={{ fontWeight:"bold", fontSize:11,
        background:W.silver, padding:"0 4px",
        position:"absolute", top:-8, left:8, border:`1px solid ${W.gray}` }}>
        {label}
      </legend>
      {children}
    </fieldset>
  );
}

function Signal({ signal }) {
  const cfg = {
    UP:   { label:"▲ LIKELY UP",   color:W.green },
    DOWN: { label:"▼ LIKELY DOWN", color:W.red   },
    HOLD: { label:"■ HOLD & WATCH",color:"#886600" },
  };
  const c = cfg[signal] || cfg.HOLD;
  return (
    <span style={{ fontWeight:"bold", color:c.color, fontSize:11 }}>
      {c.label}
    </span>
  );
}

function WinTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="win-window" style={{ padding:"4px 8px", minWidth:140 }}>
      <div className="win-titlebar" style={{ fontSize:10, padding:"1px 4px" }}>
        {label}
      </div>
      <div style={{ padding:"4px", background:W.white, fontSize:11 }}>
        {payload.map((p, i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between",
            gap:16, marginTop:2 }}>
            <span style={{ color:p.color }}>{p.name}:</span>
            <b>${Number(p.value).toFixed(2)}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

const TICKERS = ["AAPL","MSFT","GOOGL","TSLA","AMZN","META","NVDA","NFLX"];

/* ── Clock helper ────────────────────────────────────────────────────────── */
function Clock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString("en-US",
    { hour:"2-digit", minute:"2-digit" }));
  useEffect(() => {
    const id = setInterval(() =>
      setTime(new Date().toLocaleTimeString("en-US",
        { hour:"2-digit", minute:"2-digit" })), 10000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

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
  const [activeTab, setActiveTab] = useState("analysis");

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
        new Date(ts * 1000).toLocaleDateString("en-US",
          { month:"short", day:"numeric" })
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
    else load(s);
  };

  const change    = quote ? quote.c - quote.pc : 0;
  const changePct = quote ? (change / quote.pc) * 100 : 0;
  const isUp      = change >= 0;
  const last30    = chart.slice(-30);

  return (
    <>
      <style>{CSS}</style>
      {/* ── Desktop / OS wrapper ──────────────────────────────────────────── */}
      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
        background:W.teal, paddingBottom:32 }}>

        {/* ── Desktop content ─────────────────────────────────────────────── */}
        <div style={{ padding:"8px 8px 0", flex:1 }}>

          {/* ── Main Window ─────────────────────────────────────────────── */}
          <WinWindow title="NiveshSaathi - Stock Analysis System v1.0"
            icon="📈"
            style={{ width:"100%", maxWidth:1140, margin:"0 auto" }}>

            {/* Menu bar */}
            <div className="win-menubar">
              {["File","Edit","View","Analysis","Tools","Help"].map(m => (
                <span key={m}><u>{m[0]}</u>{m.slice(1)}</span>
              ))}
            </div>

            {/* Toolbar */}
            <div className="win-toolbar">
              <button className="win-btn" title="Refresh" onClick={() => load(symbol)}>
                🔄 Refresh
              </button>
              <div className="toolbar-sep" />
              {TICKERS.map(t => (
                <button key={t}
                  className={`win-btn${symbol === t ? " active" : ""}`}
                  onClick={() => { setInput(t); setSymbol(t); }}>
                  {t}
                </button>
              ))}
              <div className="toolbar-sep" />
              {/* Search */}
              <form onSubmit={search} style={{ display:"flex", gap:4, alignItems:"center" }}>
                <label style={{ fontSize:11 }}>Symbol:</label>
                <input
                  className="win-input"
                  value={input}
                  onChange={e => setInput(e.target.value.toUpperCase())}
                  placeholder="e.g. AAPL"
                  style={{ width:110 }}
                />
                <button type="submit" className="win-btn">
                  🔍 Analyse
                </button>
              </form>
            </div>

            {/* Address bar */}
            <div style={{ background:W.silver, borderBottom:`1px solid ${W.gray}`,
              padding:"2px 6px", display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:11 }}>Address:</span>
              <div className="win-input" style={{ flex:1, display:"flex",
                alignItems:"center", height:22, background:"#fff", fontSize:11,
                padding:"0 6px" }}>
                C:\NiveshSaathi\Analysis\{symbol}.dat
              </div>
              <button className="win-btn" style={{ fontSize:11 }}>Go</button>
            </div>

            {/* Tabs */}
            <div style={{ background:W.silver, padding:"6px 8px 0",
              borderBottom:`2px solid ${W.gray}`, display:"flex", gap:2 }}>
              {[
                { id:"analysis", label:"📊 Analysis" },
                { id:"chart",    label:"📉 Chart" },
                { id:"metrics",  label:"📋 Metrics" },
                { id:"invest",   label:"💰 Invest" },
              ].map(tab => (
                <button key={tab.id}
                  className={`win-tab${activeTab === tab.id ? " active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content area */}
            <div style={{ background:W.silver, padding:8, minHeight:420 }}>

              {/* ── Error ── */}
              {error && (
                <div style={{ background:"#ffcccc", border:`2px solid ${W.red}`,
                  padding:"6px 12px", marginBottom:8, fontSize:11,
                  display:"flex", gap:8, alignItems:"center" }}>
                  <span style={{ fontSize:16 }}>⛔</span>
                  <span><b>Error:</b> {error}</span>
                </div>
              )}

              {/* ── Loader ── */}
              {loading && (
                <div style={{ textAlign:"center", padding:"60px 0" }}>
                  <div style={{ width:24, height:24, margin:"0 auto 12px",
                    border:`3px solid ${W.gray}`, borderTop:`3px solid ${W.navy}`,
                    borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
                  <p style={{ fontSize:11 }}>
                    Please wait<span className="blink">...</span> Loading {symbol}
                  </p>
                  <p style={{ fontSize:10, color:W.gray, marginTop:4 }}>
                    Fetching live data — running RNN + LSTM models
                  </p>
                </div>
              )}

              {/* ══ ANALYSIS TAB ══════════════════════════════════════════ */}
              {!loading && result && quote && activeTab === "analysis" && (
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>

                  {/* Quote strip */}
                  <GroupBox label={`Quote: ${profile?.name || symbol} [${symbol}]`}>
                    <table className="win-table" style={{ marginTop:8 }}>
                      <thead>
                        <tr>
                          <th>Company</th>
                          <th>Exchange</th>
                          <th>Last Close</th>
                          <th>Change</th>
                          <th>Change %</th>
                          <th>High</th>
                          <th>Low</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><b>{profile?.name || symbol}</b></td>
                          <td>{profile?.exchange || "NASDAQ"}</td>
                          <td><b>${quote.c?.toFixed(2)}</b></td>
                          <td style={{ color: isUp ? W.green : W.red, fontWeight:"bold" }}>
                            {isUp ? "▲" : "▼"} {isUp ? "+" : ""}{change.toFixed(2)}
                          </td>
                          <td style={{ color: isUp ? W.green : W.red, fontWeight:"bold" }}>
                            {isUp ? "+" : ""}{changePct.toFixed(2)}%
                          </td>
                          <td>${quote.h?.toFixed(2)}</td>
                          <td>${quote.l?.toFixed(2)}</td>
                          <td>
                            <span style={{ color:W.green, fontWeight:"bold" }}>
                              ● Live
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </GroupBox>

                  {/* Two column layout */}
                  <div style={{ display:"grid",
                    gridTemplateColumns:"1fr 1fr", gap:8 }}>

                    {/* AI Signals */}
                    <GroupBox label="AI Model Signals">
                      <table className="win-table" style={{ marginTop:8 }}>
                        <thead>
                          <tr>
                            <th>Model</th>
                            <th>Signal</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Simple RNN</td>
                            <td><Signal signal={result.rnnDir.signal} /></td>
                          </tr>
                          <tr>
                            <td>LSTM Neural Net</td>
                            <td><Signal signal={result.lstmDir.signal} /></td>
                          </tr>
                          <tr>
                            <td>Best Model</td>
                            <td><b style={{ color:W.navy }}>{result.winner}</b></td>
                          </tr>
                        </tbody>
                      </table>
                    </GroupBox>

                    {/* Analysis text */}
                    <GroupBox label="Analysis Report">
                      <div style={{ marginTop:8, display:"flex",
                        flexDirection:"column", gap:4 }}>
                        {[
                          result.explanation.trendLine,
                          result.explanation.agreement,
                          result.explanation.risk,
                          result.explanation.advice,
                        ].map((line, i) => (
                          <div key={i} style={{ display:"flex",
                            gap:6, alignItems:"flex-start" }}>
                            <span style={{ color:W.navy, fontWeight:"bold",
                              flexShrink:0, minWidth:16 }}>
                              {i + 1}.
                            </span>
                            <p style={{ fontSize:11, lineHeight:1.6 }}>{line}</p>
                          </div>
                        ))}
                      </div>
                    </GroupBox>
                  </div>

                  {/* Pipeline */}
                  <GroupBox label="Data Pipeline">
                    <div style={{ display:"flex", alignItems:"center",
                      gap:4, marginTop:8, flexWrap:"wrap" }}>
                      {["Alpha Vantage API","RNN + LSTM Models","React + Vite","Vercel Edge"]
                        .map((item, i, arr) => (
                          <span key={item} style={{ display:"flex", alignItems:"center", gap:4 }}>
                            <span className="win-panel"
                              style={{ padding:"2px 8px", fontSize:11,
                                background:W.white }}>
                              {item}
                            </span>
                            {i < arr.length - 1 && (
                              <span style={{ color:W.navy, fontWeight:"bold" }}>→</span>
                            )}
                          </span>
                        ))}
                    </div>
                  </GroupBox>

                </div>
              )}

              {/* ══ CHART TAB ════════════════════════════════════════════ */}
              {!loading && result && activeTab === "chart" && (
                <div>
                  <GroupBox label={`Price vs Prediction — Last 30 Days — ${symbol}`}>
                    <div style={{ marginTop:8 }}>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={last30}
                          margin={{ top:4, right:16, bottom:0, left:0 }}>
                          <CartesianGrid stroke="#c0bdb5"
                            strokeDasharray="2 2" />
                          <XAxis dataKey="date"
                            tick={{ fill:W.black, fontSize:10 }}
                            interval={4} />
                          <YAxis
                            tick={{ fill:W.black, fontSize:10 }}
                            tickFormatter={v => `$${v}`} width={58}
                            domain={["auto","auto"]} />
                          <Tooltip content={<WinTooltip />} />
                          <Legend
                            wrapperStyle={{ fontSize:11, paddingTop:8 }} />
                          <Line type="monotone" dataKey="Actual"
                            stroke="#000000" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="RNN"
                            stroke="#000080" strokeWidth={1.5}
                            dot={false} strokeDasharray="6 3" />
                          <Line type="monotone" dataKey="LSTM"
                            stroke="#cc0000" strokeWidth={1.5}
                            dot={false} strokeDasharray="3 3" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </GroupBox>
                </div>
              )}

              {/* ══ METRICS TAB ══════════════════════════════════════════ */}
              {!loading && result && activeTab === "metrics" && (
                <GroupBox label="Model Performance Metrics">
                  <table className="win-table" style={{ marginTop:8 }}>
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Description</th>
                        <th>🔵 Simple RNN</th>
                        <th>🔴 LSTM</th>
                        <th>Winner</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Mean Squared Error",  "MSE",  false, "Lower is better"],
                        ["Root Mean Sq Error",  "RMSE", false, "Lower is better"],
                        ["Mean Absolute Error", "MAE",  false, "Lower is better"],
                        ["R² Score",            "R2",   true,  "Higher is better"],
                      ].map(([label, key, higher, desc]) => {
                        const rv = parseFloat(result.metrics.RNN[key]);
                        const lv = parseFloat(result.metrics.LSTM[key]);
                        const rWins = higher ? rv >= lv : rv <= lv;
                        return (
                          <tr key={key}>
                            <td><b>{label}</b></td>
                            <td style={{ color:W.gray }}>{desc}</td>
                            <td style={{ color: rWins ? W.green : W.black,
                              fontWeight: rWins ? "bold" : "normal" }}>
                              {result.metrics.RNN[key]}
                              {rWins && <span style={{ color:W.green,
                                marginLeft:4 }}>✓</span>}
                            </td>
                            <td style={{ color: !rWins ? W.green : W.black,
                              fontWeight: !rWins ? "bold" : "normal" }}>
                              {result.metrics.LSTM[key]}
                              {!rWins && <span style={{ color:W.green,
                                marginLeft:4 }}>✓</span>}
                            </td>
                            <td style={{ color:W.navy, fontWeight:"bold" }}>
                              {rWins ? "RNN" : "LSTM"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </GroupBox>
              )}

              {/* ══ INVEST TAB ═══════════════════════════════════════════ */}
              {!loading && result && activeTab === "invest" && (
                <GroupBox label="Broker Links — Open Position">
                  <div style={{ marginTop:8 }}>
                    <p style={{ fontSize:11, marginBottom:10,
                      color:W.gray, fontStyle:"italic" }}>
                      ⚠ Not financial advice. For educational purposes only. Do your own research.
                    </p>
                    <table className="win-table">
                      <thead>
                        <tr>
                          <th>Broker</th>
                          <th>Platform</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { n:"Groww",     url:`https://groww.in/stocks/${symbol}`,   platform:"Web / Mobile App" },
                          { n:"Zerodha",   url:"https://zerodha.com/",                platform:"Kite Web / Mobile" },
                          { n:"Angel One", url:"https://www.angelone.in/",            platform:"Web / Angel App" },
                        ].map(b => (
                          <tr key={b.n}>
                            <td><b>{b.n}</b></td>
                            <td>{b.platform}</td>
                            <td>
                              <a href={b.url} target="_blank"
                                rel="noopener noreferrer">
                                Open {symbol} on {b.n} ↗
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </GroupBox>
              )}

              {/* ── Placeholder when no data ── */}
              {!loading && !result && !error && (
                <div style={{ textAlign:"center", padding:"60px 0",
                  color:W.gray }}>
                  <div style={{ fontSize:48, marginBottom:12 }}>📈</div>
                  <p style={{ fontSize:13, fontWeight:"bold" }}>
                    NiveshSaathi Stock Analysis
                  </p>
                  <p style={{ fontSize:11, marginTop:6 }}>
                    Enter a stock ticker and click Analyse to begin.
                  </p>
                </div>
              )}

            </div>

            {/* Status bar */}
            <div className="win-statusbar">
              <div className="status-panel" style={{ flex:1 }}>
                {loading
                  ? `Loading ${symbol}...`
                  : result
                    ? `Ready — ${symbol} — ${profile?.name || symbol} — ${profile?.exchange || "NASDAQ"}`
                    : "Ready"}
              </div>
              <div className="status-panel">
                {updated ? `Updated: ${updated}` : "Not loaded"}
              </div>
              <div className="status-panel">
                Data: Alpha Vantage API
              </div>
              <div className="status-panel">
                Deploy: Vercel
              </div>
            </div>

          </WinWindow>
        </div>

        {/* ── Windows Taskbar ───────────────────────────────────────────────── */}
        <div className="win-taskbar">
          <button className="start-btn">
            <span style={{ fontSize:13 }}>🪟</span>
            <b>Start</b>
          </button>
          <div className="toolbar-sep" />
          <button className="win-btn" style={{ height:24, fontSize:11,
            display:"flex", alignItems:"center", gap:4 }}>
            📈 NiveshSaathi
          </button>
          <div className="taskbar-clock">
            <Clock />
          </div>
        </div>

      </div>
    </>
  );
}
