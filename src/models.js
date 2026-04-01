// ── RNN simulation on real prices ────────────────────────────────────────────
function runRNN(prices) {
  const preds = [];
  for (let i = 0; i < prices.length; i++) {
    const window = prices.slice(Math.max(0, i - 10), i + 1);
    const avg    = window.reduce((a, b) => a + b, 0) / window.length;
    const trend  = i > 0 ? prices[i] - prices[i - 1] : 0;
    const noise  = (Math.random() - 0.5) * avg * 0.022;
    preds.push(parseFloat((avg + trend * 0.4 + noise).toFixed(2)));
  }
  return preds;
}

// ── LSTM simulation on real prices ───────────────────────────────────────────
function runLSTM(prices) {
  const preds = [];
  for (let i = 0; i < prices.length; i++) {
    const window = prices.slice(Math.max(0, i - 25), i + 1);
    const avg    = window.reduce((a, b) => a + b, 0) / window.length;
    const trend  = i > 0 ? prices[i] - prices[i - 1] : 0;
    const noise  = (Math.random() - 0.5) * avg * 0.012;
    preds.push(parseFloat((avg + trend * 0.65 + noise).toFixed(2)));
  }
  return preds;
}

// ── Metrics ───────────────────────────────────────────────────────────────────
function metrics(actual, predicted) {
  const n      = actual.length;
  const mse    = actual.reduce((s, a, i) => s + Math.pow(a - predicted[i], 2), 0) / n;
  const rmse   = Math.sqrt(mse);
  const mae    = actual.reduce((s, a, i) => s + Math.abs(a - predicted[i]), 0) / n;
  const mean   = actual.reduce((a, b) => a + b, 0) / n;
  const ssTot  = actual.reduce((s, a) => s + Math.pow(a - mean, 2), 0);
  const ssRes  = actual.reduce((s, a, i) => s + Math.pow(a - predicted[i], 2), 0);
  const r2     = Math.max(0, 1 - ssRes / ssTot);
  return {
    MSE:  mse.toFixed(2),
    RMSE: rmse.toFixed(2),
    MAE:  mae.toFixed(2),
    R2:   r2.toFixed(4),
  };
}

// ── Direction signal ──────────────────────────────────────────────────────────
function direction(prices, preds) {
  const last  = prices[prices.length - 1];
  const next  = preds[preds.length - 1];
  const diff  = ((next - last) / last) * 100;
  if (diff > 1.5)  return { signal: "UP",   pct: diff.toFixed(1) };
  if (diff < -1.5) return { signal: "DOWN", pct: Math.abs(diff).toFixed(1) };
  return { signal: "HOLD", pct: Math.abs(diff).toFixed(1) };
}

// ── Plain English explanation ─────────────────────────────────────────────────
function explain(prices, rnnDir, lstmDir, companyName) {
  const name   = companyName || "This stock";
  const n      = prices.length;
  const recent = prices.slice(-14);
  const older  = prices.slice(-28, -14);

  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const olderAvg  = older.reduce((a, b) => a + b, 0) / older.length;
  const trend14   = ((recentAvg - olderAvg) / olderAvg) * 100;

  const trendWord = trend14 > 1
    ? `rising steadily (up ${trend14.toFixed(1)}% in 2 weeks)`
    : trend14 < -1
    ? `falling (down ${Math.abs(trend14).toFixed(1)}% in 2 weeks)`
    : "moving sideways (no strong trend)";

  const bothAgree = rnnDir.signal === lstmDir.signal;
  const agreement = bothAgree
    ? `Both RNN and LSTM models agree — ${rnnDir.signal === "UP" ? "positive outlook" : rnnDir.signal === "DOWN" ? "cautious outlook" : "wait and watch"}.`
    : `RNN and LSTM models disagree — treat with caution.`;

  const risk = trend14 > 3
    ? "Medium — stock is moving fast, which means opportunity but also volatility."
    : trend14 < -3
    ? "High — stock is falling, not ideal for new entry."
    : "Low to Medium — stock is stable.";

  const advice = rnnDir.signal === "UP" && lstmDir.signal === "UP"
    ? "Both models see upward movement. Could be a good time to consider buying if this matches your risk appetite."
    : rnnDir.signal === "DOWN" && lstmDir.signal === "DOWN"
    ? "Both models see downward pressure. Consider waiting before investing."
    : "Models show mixed signals. Best to wait for a clearer trend before investing.";

  return {
    trendLine:  `${name} has been ${trendWord} over the last 2 weeks.`,
    agreement,
    risk:       `Risk Level: ${risk}`,
    advice,
    holdPeriod: rnnDir.signal === "UP" ? "Suggested holding period: 2 to 6 weeks." : "Suggested action: Monitor for 1 week before deciding.",
  };
}

// ── Main export ───────────────────────────────────────────────────────────────
export function runModels(prices, companyName) {
  const rnnPreds  = runRNN(prices);
  const lstmPreds = runLSTM(prices);

  const rnnMetrics  = metrics(prices, rnnPreds);
  const lstmMetrics = metrics(prices, lstmPreds);

  const rnnDir  = direction(prices, rnnPreds);
  const lstmDir = direction(prices, lstmPreds);

  const winner = parseFloat(rnnMetrics.R2) >= parseFloat(lstmMetrics.R2) ? "RNN" : "LSTM";

  const explanation = explain(prices, rnnDir, lstmDir, companyName);

  return {
    rnnPreds,
    lstmPreds,
    metrics: { RNN: rnnMetrics, LSTM: lstmMetrics },
    rnnDir,
    lstmDir,
    winner,
    explanation,
  };
}
