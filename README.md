# Quant Terminal — Version 0.1.0

A mobile-friendly starter trading terminal built with HTML, CSS, JavaScript and TradingView Lightweight Charts.

## What is included
- Responsive dark trading dashboard
- Candlestick chart
- Volume histogram
- EMA 20 indicator with show/hide control
- Demo symbol selector: XAUUSD, Gold Petal, MCX Gold and NIFTY
- Demo timeframe selector: 1m, 5m, 15m, 1h and 1D
- Market snapshot and watchlist

## Important data warning
All prices and candles are generated locally in `app.js`. They are simulated examples, not live prices, exchange data, broker quotes, or investment signals. Do not trade using this demo.

## Run in Replit
1. Create a new HTML/CSS/JS project.
2. Upload or replace the files with `index.html`, `styles.css`, and `app.js`.
3. Click Run.
4. Open the web preview.

The chart library is loaded from the unpkg CDN, so the project needs an internet connection.

## Project files
- `index.html` — page structure
- `styles.css` — visual design and mobile layout
- `app.js` — demo data, chart setup, EMA calculation and UI behavior

## Next development milestones
1. Validate chart and indicator behavior.
2. Add a proper market-data adapter.
3. Add historical data storage.
4. Port existing Pine Script indicators one at a time and compare their outputs.
5. Add scanner, alerts, backtesting and paper trading.
6. Add broker integration only after data quality, security and risk controls are testear ia