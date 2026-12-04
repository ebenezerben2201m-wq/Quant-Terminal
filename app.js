// Quant Terminal v0.1.0
// This file uses SIMULATED prices. No live exchange or broker feed is connected.

const { createChart, CandlestickSeries, HistogramSeries, LineSeries } = LightweightCharts;

const chartElement = document.getElementById('chart');
const chart = createChart(chartElement, {
  layout: { background: { type: 'solid', color: '#111a28' }, textColor: '#9aabc2' },
  grid: { vertLines: { color: '#1c293b' }, horzLines: { color: '#1c293b' } },
  rightPriceScale: { borderColor: '#2a3a50' },
  timeScale: { borderColor: '#2a3a50', timeVisible: true, secondsVisible: false },
  crosshair: { mode: 1 },
  width: chartElement.clientWidth,
  height: chartElement.clientHeight
});

const candles = chart.addSeries(CandlestickSeries, {
  upColor: '#28c795', downColor: '#f16b76',
  borderUpColor: '#28c795', borderDownColor: '#f16b76',
  wickUpColor: '#28c795', wickDownColor: '#f16b76'
});
const volume = chart.addSeries(HistogramSeries, {
  priceFormat: { type: 'volume' },
  priceScaleId: ''
}, 1);
volume.priceScale().applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
const emaLine = chart.addSeries(LineSeries, {
  color: '#64a7ff', lineWidth: 2, lastValueVisible: true, priceLineVisible: false
});

const market = {
  XAUUSD: { title: 'Gold / US Dollar', base: 2650, volatility: 4.8 },
  GOLDPETAL: { title: 'MCX Gold Petal (demo)', base: 7800, volatility: 13 },
  MCXGOLD: { title: 'MCX Gold (demo)', base: 78000, volatility: 85 },
  NIFTY: { title: 'NIFTY 50 (demo)', base: 24500, volatility: 32 }
};
let currentSymbol = 'XAUUSD';
let currentTimeframe = '5m';
let currentData = [];

function makeData(symbol, timeframe) {
  const config = market[symbol];
  const count = 120;
  const step = ({'1m':60,'5m':300,'15m':900,'1h':3600,'1D':86400})[timeframe];
  const now = Math.floor(Date.now() / 1000);
  let previous = config.base;
  const rows = [];
  for (let i = count - 1; i >= 0; i--) {
    const closeTime = Math.floor((now - i * step) / step) * step;
    const drift = Math.sin(i / 11) * config.volatility * 0.16;
    const open = previous;
    const close = Math.max(1, open + (Math.random() - 0.49) * config.volatility + drift);
    const high = Math.max(open, close) + Math.random() * config.volatility * 0.35;
    const low = Math.min(open, close) - Math.random() * config.volatility * 0.35;
    rows.push({
      time: closeTime,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Math.round(100 + Math.random() * 900)
    });
    previous = close;
  }
  return rows;
}

function calculateEMA(data, period) {
  const multiplier = 2 / (period + 1);
  let ema = data[0].close;
  return data.map((bar, index) => {
    ema = index === 0 ? bar.close : (bar.close - ema) * multiplier + ema;
    return { time: bar.time, value: Number(ema.toFixed(2)) };
  });
}

function formatPrice(value) {
  return Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function render() {
  currentData = makeData(currentSymbol, currentTimeframe);
  candles.setData(currentData);
  volume.setData(currentData.map(bar => ({
    time: bar.time, value: bar.volume,
    color: bar.close >= bar.open ? 'rgba(40,199,149,.42)' : 'rgba(241,107,118,.42)'
  })));
  const emaData = calculateEMA(currentData, 20);
  emaLine.setData(emaData);
  emaLine.applyOptions({ visible: document.getElementById('ema-toggle').checked });
  chart.timeScale().fitContent();

  const last = currentData[currentData.length - 1];
  const first = currentData[0];
  const high = Math.max(...currentData.map(x => x.high));
  const low = Math.min(...currentData.map(x => x.low));
  const change = last.close - first.open;
  const percent = (change / first.open) * 100;

  document.getElementById('symbol-title').innerHTML = `${currentSymbol} <span>· ${market[currentSymbol].title}</span>`;
  document.getElementById('last-price').textContent = formatPrice(last.close);
  document.getElementById('metric-price').textContent = formatPrice(last.close);
  document.getElementById('change-value').textContent = `${change >= 0 ? '+' : ''}${formatPrice(change)} (${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%)`;
  document.getElementById('change-value').style.color = change >= 0 ? '#28c795' : '#f16b76';
  document.getElementById('session-high').textContent = formatPrice(high);
  document.getElementById('session-low').textContent = formatPrice(low);
  document.getElementById('ema-value').textContent = formatPrice(emaData[emaData.length - 1].value);

  const watchValues = {
    'watch-xau': market.XAUUSD.base,
    'watch-petal': market.GOLDPETAL.base,
    'watch-mcx': market.MCXGOLD.base,
    'watch-nifty': market.NIFTY.base
  };
  Object.entries(watchValues).forEach(([id, value]) => {
    document.getElementById(id).textContent = formatPrice(value);
  });
}

document.querySelectorAll('.symbol').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.symbol').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    currentSymbol = button.dataset.symbol;
    render();
  });
});

document.querySelectorAll('[data-tf]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-tf]').forEach(b => b.classList.remove('selected'));
    button.classList.add('selected');
    currentTimeframe = button.dataset.tf;
    render();
  });
});

document.getElementById('ema-toggle').addEventListener('change', event => {
  emaLine.applyOptions({ visible: event.target.checked });
});

new ResizeObserver(() => {
  chart.applyOptions({ width: chartElement.clientWidth, height: chartElement.clientHeight });
}).observe(chartElement);

render();
