/* ROMVLVS — plain HTML/JS ownership platform (demo data). */
(() => {
  'use strict';

  // ---------- Demo data (all illustrative) ----------
  const STOCKS = [
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 142.87, change: 2.84, sector: 'Semiconductors', color: '#91b99b', cap: '3.49T', volume: 248 },
    { symbol: 'AAPL', name: 'Apple Inc.', price: 238.26, change: 0.72, sector: 'Technology', color: '#b6a5d8', cap: '3.60T', volume: 61 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 425.31, change: -0.38, sector: 'Software', color: '#a6c4d8', cap: '3.16T', volume: 22 },
    { symbol: 'TSLA', name: 'Tesla, Inc.', price: 338.45, change: 1.91, sector: 'Automotive', color: '#d9ad86', cap: '1.08T', volume: 112 },
    { symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 224.19, change: -0.64, sector: 'Consumer', color: '#c9bd8d', cap: '2.35T', volume: 44 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 187.42, change: 1.16, sector: 'Communication', color: '#9bbcae', cap: '2.30T', volume: 31 },
    { symbol: 'META', name: 'Meta Platforms, Inc.', price: 612.77, change: 0.94, sector: 'Communication', color: '#a3b6d9', cap: '1.55T', volume: 14 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 126.91, change: -1.42, sector: 'Semiconductors', color: '#d39a8e', cap: '206B', volume: 39 },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 243.58, change: 0.31, sector: 'Financials', color: '#b8c79b', cap: '686B', volume: 9 },
    { symbol: 'V', name: 'Visa Inc.', price: 316.40, change: -0.22, sector: 'Financials', color: '#c5b0d6', cap: '617B', volume: 7 },
    { symbol: 'XOM', name: 'Exxon Mobil Corporation', price: 108.64, change: -0.87, sector: 'Energy', color: '#d7c08f', cap: '477B', volume: 16 },
    { symbol: 'NFLX', name: 'Netflix, Inc.', price: 918.12, change: 2.05, sector: 'Communication', color: '#d99b9b', cap: '393B', volume: 5 }
  ];
  const INDICES = [
    { name: 'S&P 500', value: 5976.97, change: 0.84 },
    { name: 'NASDAQ', value: 19546.27, change: 1.12 },
    { name: 'DOW JONES', value: 42197.79, change: -0.16 }
  ];
  const POSITIONS = { NVDA: { shares: 40, cost: 118.2 }, AAPL: { shares: 18, cost: 221.5 }, MSFT: { shares: 8, cost: 402.1 }, TSLA: { shares: 6, cost: 351.0 } };
  const CASH = 5240.0, PRIVATE = 2400.0;
  const COMPANIES = [
    { name: 'Northstar Robotics', ticker: 'NSTR', sector: 'Industrial technology', stage: 'Series A', price: 12.5, change: 4.2, tag: 'Robotics', founded: 2021, hq: 'Pittsburgh, PA', team: 34, about: 'Autonomous inspection robots for warehouses, rail yards and energy infrastructure.' },
    { name: 'Verdant Energy', ticker: 'VRDN', sector: 'Clean energy', stage: 'Seed', price: 8.0, change: 1.8, tag: 'Climate', founded: 2023, hq: 'Austin, TX', team: 12, about: 'Community-scale battery storage that pairs with existing rooftop solar.' },
    { name: 'Atlas Health', ticker: 'ATLS', sector: 'Healthcare technology', stage: 'Growth', price: 24.0, change: 6.1, tag: 'Health', founded: 2018, hq: 'Boston, MA', team: 140, about: 'Care-coordination software used by independent clinics and home-health teams.' },
    { name: 'Harbor & Grain', ticker: 'HRBG', sector: 'Food & beverage', stage: 'Established', price: 15.75, change: 0.9, tag: 'Consumer', founded: 2009, hq: 'Portland, ME', team: 58, about: 'A regional bakery and mill supplying grocers across New England.' },
    { name: 'Lumen Ledger', ticker: 'LMNL', sector: 'Financial software', stage: 'Series B', price: 31.2, change: 3.4, tag: 'Fintech', founded: 2019, hq: 'New York, NY', team: 86, about: 'Close-the-books automation for mid-market finance teams.' },
    { name: 'Tessera Studio', ticker: 'TSRA', sector: 'Media & games', stage: 'Seed', price: 5.4, change: -1.2, tag: 'Media', founded: 2024, hq: 'Los Angeles, CA', team: 9, about: 'An independent studio building cozy co-op games for console and PC.' }
  ];
  const LEADERS = [['AM', 'Alex Morgan', 84, 112], ['SK', 'Sam Kim', 79, 96], ['RP', 'Riley Park', 73, 88], ['TN', 'Taylor Nguyen', 70, 64], ['CB', 'Casey Brooks', 66, 51]];
  const PREDICT_SYMBOLS = ['NVDA', 'AAPL', 'TSLA', 'MSFT'];
  const BASE_SENTIMENT = { NVDA: 72, AAPL: 61, TSLA: 48, MSFT: 55 };
  const NAV = [['Overview', 'compass'], ['Markets', 'chart-no-axes-combined'], ['Watchlist', 'star'], ['Predictions', 'activity'], ['Companies', 'building-2'], ['Private market', 'layers'], ['Portfolio', 'wallet']];

  // ---------- Persistent local preferences ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('romvlvs:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('romvlvs:' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
  };

  const state = {
    page: 'Overview', period: '1M', search: '', filter: 'All stocks', privateFilter: 'All',
    stocks: STOCKS.map(s => ({ ...s, open: s.price / (1 + s.change / 100) })),
    watch: store.get('watch', ['NVDA', 'AAPL', 'MSFT']),
    picks: store.get('picks', { NVDA: 'up', AAPL: 'up' }),
    rounds: store.get('rounds', []),
    applications: store.get('applications', []),
    notifRead: store.get('notifRead', false),
    modal: null
  };

  // ---------- Helpers ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const fmt = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const num = (n, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = n => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(2) + '%';
  const icon = (n, size) => `<i data-lucide="${n}"${size ? ` style="width:${size}px;height:${size}px"` : ''}></i>`;
  const stock = sym => state.stocks.find(s => s.symbol === sym);
  const hash = str => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const paintIcons = () => { if (window.lucide) window.lucide.createIcons(); };

  function sparkPoints(seed, down, n = 32) {
    return Array.from({ length: n }, (_, i) => {
      const v = 46 + Math.sin(i * .55 + seed) * 8 + Math.cos(i * .19 + seed * 2) * 5 + (down ? -i * .12 : i * .14) + Math.sin(i * 1.7 + seed) * 3;
      return `${i * 4},${(65 - v).toFixed(1)}`;
    }).join(' ');
  }
  const spark = (down, seed = 0) => `<svg viewBox="0 0 124 68" class="spark" aria-hidden="true"><polyline points="${sparkPoints(seed, down)}" fill="none" stroke="${down ? '#ee6b74' : '#2fd49b'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const PERIOD_CFG = {
    '1D': { n: 48, slope: 4, labels: ['9:30', '11:00', '12:30', '14:00', '16:00'] },
    '1W': { n: 56, slope: 7, labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
    '1M': { n: 72, slope: 18, labels: ['Nov 14', 'Nov 21', 'Nov 28', 'Dec 05', 'Dec 14'] },
    '3M': { n: 72, slope: 24, labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Today'] },
    '1Y': { n: 72, slope: 30, labels: ['Jan', 'Apr', 'Jul', 'Oct', 'Dec'] },
    'ALL': { n: 72, slope: 40, labels: ['2022', '2023', '2024', '2025', '2026'] }
  };
  const PERIOD_GAIN = { '1D': 0.62, '1W': 1.84, '1M': 5.49, '3M': 9.12, '1Y': 21.4, 'ALL': 48.7 };

  function chart(period, seed = 0, down = false) {
    const cfg = PERIOD_CFG[period] || PERIOD_CFG['1M'];
    const step = 355 / (cfg.n - 1);
    const vals = Array.from({ length: cfg.n }, (_, i) => {
      const t = i / (cfg.n - 1);
      return 47 + Math.sin(i * .22 + seed) * 8 + Math.cos(i * .071 + seed) * 10 + (down ? -t : t) * cfg.slope + Math.sin(i * .81 + seed) * 2.7 - (down ? -10 : cfg.slope / 3);
    });
    const pts = vals.map((v, i) => `${(i * step).toFixed(1)},${(100 - v).toFixed(1)}`);
    const col = down ? '#ee6b74' : '#2fd49b';
    const id = 'g' + Math.random().toString(36).slice(2, 7);
    return `<svg viewBox="0 0 355 120" preserveAspectRatio="none" class="main-chart" aria-label="Price chart"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="${col}" stop-opacity=".16"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="M ${pts.join(' L ')} L 355 120 L 0 120 Z" fill="url(#${id})"/><polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${[20, 50, 80, 110].map(y => `<line x1="0" y1="${y}" x2="355" y2="${y}" stroke="#ffffff" opacity=".05" vector-effect="non-scaling-stroke"/>`).join('')}<line x1="0" y1="${pts[0].split(',')[1]}" x2="355" y2="${pts[0].split(',')[1]}" stroke="#ffffff" opacity=".18" stroke-dasharray="2 4" vector-effect="non-scaling-stroke"/></svg>`;
  }

  function portfolio() {
    const rows = Object.entries(POSITIONS).map(([sym, p]) => { const s = stock(sym); return { ...s, ...p, value: s.price * p.shares, pl: (s.price - p.cost) * p.shares }; });
    const equities = rows.reduce((a, r) => a + r.value, 0);
    const total = equities + CASH + PRIVATE;
    const dayChange = rows.reduce((a, r) => a + (r.price - r.open) * r.shares, 0);
    return { rows, equities, total, dayChange, mix: [equities / total * 100, CASH / total * 100, PRIVATE / total * 100] };
  }

  function balanceHTML(total) {
    const [d, c] = num(total).split('.');
    return `$${d}<span>.${c}</span>`;
  }

  // ---------- Shared components ----------
  const pageTitle = (eyebrow, title, desc, action = '') => `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="muted">${desc}</p></div>${action}</div>`;
  const notice = (ic, title, body, extra = '') => `<div class="notice ${extra}">${icon(ic)}<div><b>${title}</b><p>${body}</p></div></div>`;

  function stockTable(rows, opts = {}) {
    const extra = opts.positions;
    const head = extra
      ? '<th>COMPANY</th><th>SHARES</th><th>PRICE</th><th>VALUE</th><th>TOTAL RETURN</th><th>PERFORMANCE</th><th></th>'
      : '<th>COMPANY</th><th>PRICE</th><th>CHANGE</th><th>PERFORMANCE</th><th>MKT CAP</th><th></th><th></th>';
    const body = rows.map(s => {
      const watched = state.watch.includes(s.symbol);
      const name = `<td><div class="stock-name"><span class="stock-icon">${s.symbol}</span><div><b>${esc(s.name)}</b><small>${s.symbol} · ${s.sector}</small></div></div></td>`;
      if (extra) {
        return `<tr>${name}<td>${s.shares}</td><td class="price" data-price="${s.symbol}">${fmt(s.price)}</td><td class="price">${fmt(s.value)}</td><td class="${s.pl >= 0 ? 'positive' : 'negative'}">${s.pl >= 0 ? '+' : '−'}${fmt(Math.abs(s.pl))}</td><td>${spark(s.change < 0, hash(s.symbol) % 9)}</td><td><button class="mini-action" data-action="details" data-sym="${s.symbol}">Details</button></td></tr>`;
      }
      return `<tr>${name}<td class="price" data-price="${s.symbol}">${fmt(s.price)}</td><td class="${s.change >= 0 ? 'positive' : 'negative'}" data-change="${s.symbol}">${pct(s.change)}</td><td>${spark(s.change < 0, hash(s.symbol) % 9)}</td><td>${s.cap}</td><td><button class="star-btn ${watched ? 'starred' : ''}" data-action="watch" data-sym="${s.symbol}" aria-label="${watched ? 'Remove from' : 'Add to'} watchlist">${icon('star')}</button></td><td><button class="mini-action" data-action="details" data-sym="${s.symbol}">Details</button></td></tr>`;
    }).join('');
    return `<div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${rows.length === 0 ? `<div class="empty">${opts.empty || 'No companies found. Try another search.'}</div>` : ''}</div>`;
  }

  function allocationPanel(title, sub, p) {
    const [eq, ca, pr] = p.mix;
    return `<section class="panel allocation-panel"><div class="panel-top"><div><h3>${title}</h3><span class="muted tiny">${sub}</span></div><button class="dots" data-page="Portfolio" aria-label="Open portfolio">···</button></div>
      <div class="donut" style="background:conic-gradient(var(--c1) 0 ${eq}%,var(--c2) ${eq}% ${eq + ca}%,var(--c3) ${eq + ca}% 100%)"><div><b>100%</b><small>Allocated</small></div></div>
      <div class="legend"><div><i class="dot green"></i> <span>Public equities</span><b>${eq.toFixed(0)}%</b></div><div><i class="dot gold"></i> <span>Cash &amp; equivalents</span><b>${ca.toFixed(0)}%</b></div><div><i class="dot purple"></i> <span>Private assets</span><b>${pr.toFixed(0)}%</b></div></div></section>`;
  }

  function balancePanel(p, label) {
    const g = PERIOD_GAIN[state.period];
    const gainAmt = p.total - p.total / (1 + g / 100);
    const cfg = PERIOD_CFG[state.period];
    return `<section class="panel balance-panel"><div class="panel-top"><span class="muted">${label}</span><span class="live-tag"><i></i>SIMULATED FEED</span></div>
      <div class="balance" id="balance">${balanceHTML(p.total)}</div>
      <div class="gain">${icon('arrow-up-right')} ${fmt(gainAmt)} (${g.toFixed(2)}%) <span>${periodLabel(state.period)}</span></div>
      <div class="chart-wrap">${chart(state.period)}<div class="chart-labels">${cfg.labels.map(l => `<span>${l}</span>`).join('')}</div></div>
      <div class="periods">${Object.keys(PERIOD_CFG).map(k => `<button class="${state.period === k ? 'chosen' : ''}" data-period="${k}">${k}</button>`).join('')}</div></section>`;
  }
  const periodLabel = p => ({ '1D': 'today', '1W': 'past week', '1M': 'past month', '3M': 'past 3 months', '1Y': 'past year', 'ALL': 'all time' })[p];

  // ---------- Contract board (non-monetary predictions) ----------
  const CHANCE_DELTA = { NVDA: 4, AAPL: -2, TSLA: -5, MSFT: 1 };
  function chanceFor(sym) {
    const pick = state.picks[sym];
    return BASE_SENTIMENT[sym] + (pick === 'up' ? 1 : pick === 'down' ? -1 : 0);
  }
  function contractCard(sym) {
    const s = stock(sym); const pick = state.picks[sym];
    const yes = chanceFor(sym), d = CHANCE_DELTA[sym] || 0;
    const short = s.name.split(' ')[0].replace(',', '');
    const calls = 640 + hash(sym) % 2400;
    return `<article class="contract ${pick ? 'has-pick' : ''}">
      <div class="contract-head"><span class="stock-icon">${sym}</span><span>${esc(s.sector)}</span><span class="close">Fri 16:00 ET</span></div>
      <h3 class="contract-q">Will ${esc(short)} close the week higher?</h3>
      <div class="contract-body"><div class="chance"><b>${yes}%</b><small>chance <span class="${d >= 0 ? 'positive' : 'negative'}">${d >= 0 ? '▲' : '▼'}${Math.abs(d)}</span></small></div>${spark(d < 0, hash(sym) % 9)}</div>
      <div class="meter" aria-hidden="true"><i style="width:${yes}%"></i></div>
      <div class="yesno"><button class="btn-yes ${pick === 'up' ? 'picked' : ''}" data-pick="${sym}" data-dir="up" aria-pressed="${pick === 'up'}"><span>Yes</span><b>${yes}%</b></button><button class="btn-no ${pick === 'down' ? 'picked' : ''}" data-pick="${sym}" data-dir="down" aria-pressed="${pick === 'down'}"><span>No</span><b>${100 - yes}%</b></button></div>
      <div class="contract-foot"><span>${num(calls, 0)} calls</span>${pick ? `<span class="mine">Your call · ${pick === 'up' ? 'YES' : 'NO'}</span>` : `<span data-price="${sym}">${fmt(s.price)}</span>`}</div>
    </article>`;
  }

  // ---------- Pages ----------
  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  }

  const pages = {
    'Overview'() {
      const p = portfolio();
      const day = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
      const watchRows = state.stocks.filter(s => state.watch.includes(s.symbol)).slice(0, 4);
      return pageTitle(`${day}, MARKET SNAPSHOT`, `${greeting()}, Jordan.`, 'A clearer view of the markets — and what you own.', `<button class="button secondary" data-modal="add-funds">${icon('plus')} Add funds</button>`)
        + `<div class="hero-grid">${balancePanel(p, 'Total portfolio value')}${allocationPanel('Portfolio allocation', 'By asset class', p)}</div>`
        + `<div class="section-head"><div><h2>Open signals</h2><p class="muted">This week's questions. Make a call; no money changes hands.</p></div><button class="text-link" data-page="Predictions">All signals →</button></div>`
        + `<div class="contract-grid four">${PREDICT_SYMBOLS.map(contractCard).join('')}</div>`
        + `<div class="section-head"><div><h2>Market overview</h2><p class="muted">A quick look at names moving today.</p></div><button class="text-link" data-page="Markets">Explore markets →</button></div>`
        + `<div class="market-cards">${INDICES.map((x, i) => `<div class="panel index-card"><span class="muted tiny">${x.name}</span><b>${num(x.value)}</b><span class="${x.change < 0 ? 'negative' : 'positive'}">${pct(x.change)} <small>today</small></span>${spark(x.change < 0, i * 2)}</div>`).join('')}</div>`
        + `<div class="section-head"><div><h2>Your watchlist</h2><p class="muted">Keep an eye on the companies that matter to you.</p></div><button class="text-link" data-page="Watchlist">View watchlist →</button></div>`
        + `<div class="panel table-panel">${stockTable(watchRows, { empty: 'Your watchlist is empty. Star a company in Markets to add it.' })}</div>`;
    },

    'Markets'() {
      const chips = ['All stocks', 'Most active', 'Top gainers', 'Top losers', 'Technology', 'Financials'];
      return pageTitle('PUBLIC MARKETS', 'Explore the market.', 'Discover listed companies, track prices and build your watchlist.')
        + `<div class="searchbar">${icon('search')}<input id="search" placeholder="Search companies or ticker symbols" value="${esc(state.search)}" autocomplete="off"/><kbd>⌘ K</kbd></div>`
        + `<div class="filter-row">${chips.map(c => `<button class="filter-chip ${state.filter === c ? 'selected' : ''}" data-filter="${c}">${c}</button>`).join('')}</div>`
        + `<div class="panel table-panel" id="tableHost">${stockTable(marketRows())}</div>`
        + `<p class="footnote">Market quotes shown here are illustrative demo data with simulated movement. Connect a licensed market-data provider for live quotes.</p>`;
    },

    'Watchlist'() {
      return pageTitle('YOUR SHORTLIST', 'Watch what matters.', `Your saved companies, all in one place · ${state.watch.length} saved.`)
        + `<div class="searchbar">${icon('search')}<input id="search" placeholder="Filter your watchlist" value="${esc(state.search)}" autocomplete="off"/></div>`
        + `<div class="panel table-panel" id="tableHost">${stockTable(watchRows(), { empty: 'Nothing here yet. Star companies in Markets to build your watchlist.' })}</div>`
        + `<div class="panel suggestion"><div><h3>Find your next idea</h3><p class="muted">Explore public companies and add them to your watchlist.</p></div><button class="button secondary" data-page="Markets">Browse markets ${icon('arrow-up-right')}</button></div>`;
    },

    'Predictions'() {
      const round = 8 + state.rounds.length;
      const called = PREDICT_SYMBOLS.filter(sym => state.picks[sym]).length;
      const myCalls = state.rounds.reduce((a, r) => a + Object.keys(r.picks).length, 0);
      const leaders = [...LEADERS.map(l => ({ init: l[0], name: l[1], acc: l[2] + '%', calls: l[3] })), { init: 'JD', name: 'You', acc: myCalls ? 'Pending' : '—', calls: myCalls, me: true }];
      const history = state.rounds.length ? `<div class="panel" style="padding:6px 17px;margin-top:0">${state.rounds.slice().reverse().map(r => `<div class="history-row"><span>Round ${r.round} · ${new Date(r.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span><span>${Object.entries(r.picks).map(([k, v]) => `${k} ${v === 'up' ? 'YES' : 'NO'}`).join(' · ')}</span><span class="muted">Awaiting resolution</span></div>`).join('')}</div>` : '';
      return pageTitle('ROMVLVS SIGNALS', 'Call the outcome.', 'Share a market view, follow the crowd and build a track record.')
        + notice('shield-check', 'Free prediction league · Demo mode', 'Predictions are for education and friendly competition only. No wagers, entry fees or cash payouts are enabled.')
        + `<div class="board-grid"><div><div class="contract-grid">${PREDICT_SYMBOLS.map(contractCard).join('')}</div>
          <div class="panel submit-bar"><div><span class="round-tag">ROUND ${String(round).padStart(2, '0')}</span><p class="muted" style="margin-top:8px"><b>${called}/${PREDICT_SYMBOLS.length}</b> called · resolves at Friday's close</p></div><button class="button primary" data-action="submit-picks">Submit round ${icon('arrow-up-right')}</button></div></div>
          <div class="panel leaderboard"><h3>Top forecasters</h3><span class="muted tiny">Season accuracy · sample leaderboard</span>${leaders.map((r, i) => `<div class="leader-row ${r.me ? 'me' : ''}"><span class="rank">${String(i + 1).padStart(2, '0')}</span><span class="leader-avatar">${r.init}</span><b>${r.name}<br><small class="muted tiny">${r.calls} calls</small></b><strong>${r.acc}</strong></div>`).join('')}</div></div>`
        + (history ? `<div class="section-head"><div><h2>Your submitted rounds</h2><p class="muted">Saved on this device.</p></div></div>${history}` : '')
        + `<div class="section-head"><div><h2>How scoring works</h2><p class="muted">A transparent, non-monetary way to measure your market calls.</p></div></div>`
        + `<div class="steps"><div><b>01</b><h4>Make a call</h4><p>Answer yes or no on whether a stock closes the week higher. The percentage shows the crowd's current view.</p></div><div><b>02</b><h4>Let the market decide</h4><p>Predictions resolve against a published price source and timestamp.</p></div><div><b>03</b><h4>Build your record</h4><p>See your accuracy over time. No money changes hands.</p></div></div>`;
    },

    'Companies'() {
      const apps = state.applications.length ? `<div class="section-head"><div><h2>Your applications</h2><p class="muted">Submitted to the ROMVLVS team for an initial readiness review.</p></div></div><div class="drafts">${state.applications.slice().reverse().map(a => `<div class="panel draft"><div><h4>${esc(a.companyName)}</h4><span class="muted tiny">${esc(a.companyStage)} · ${esc(a.sector || 'Sector not set')} · submitted ${new Date(a.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></div><span class="stage">IN REVIEW</span></div>`).join('')}</div>` : '';
      return pageTitle('FOUNDER STUDIO', 'Build something worth owning.', 'Create a company profile and start an issuer-readiness application.')
        + `<div class="founder-hero"><div><span class="eyebrow">FROM IDEA TO OWNERSHIP</span><h2>Your company.<br/>Your next chapter.</h2><p>ROMVLVS gives founders a guided path to prepare company information for a potential compliant capital raise.</p><button class="button primary" data-modal="create-company">Start company application ${icon('arrow-up-right')}</button></div>
          <div class="founder-art"><div class="orbit orbit1"></div><div class="orbit orbit2"></div><div class="orbit-core">${icon('building-2')}</div><span class="orbit-label label1">IDEA</span><span class="orbit-label label2">CAPITAL</span><span class="orbit-label label3">OWNERSHIP</span></div></div>`
        + apps
        + `<div class="section-head"><div><h2>Issuer journey</h2><p class="muted">A transparent process, from profile to readiness review.</p></div></div>`
        + `<div class="steps"><div><b>01</b><h4>Company profile</h4><p>Tell us about your business, team, product and plans.</p></div><div><b>02</b><h4>Readiness review</h4><p>Prepare financial, ownership and risk disclosures for review.</p></div><div><b>03</b><h4>Eligible offering</h4><p>If approved, connect with a properly registered offering intermediary.</p></div></div>`
        + notice('lock-keyhole', 'No shares are being issued or sold.', 'Offering eligibility, investor limits, disclosures and intermediary requirements must be confirmed before any fundraising can launch.');
    },

    'Private market'() {
      const tags = ['All', ...new Set(COMPANIES.map(c => c.tag))];
      const list = COMPANIES.map((c, i) => ({ ...c, i })).filter(c => state.privateFilter === 'All' || c.tag === state.privateFilter);
      return pageTitle('PRIVATE COMPANY DISCOVERY', 'Discover emerging businesses.', 'Explore example issuer profiles and learn how private-market access could work.')
        + notice('shield-check', 'Discovery only · No transactions enabled', 'These sample company cards are not offers to sell securities. Private investments can be illiquid and carry a high risk of loss.')
        + `<div class="filter-row">${tags.map(t => `<button class="filter-chip ${state.privateFilter === t ? 'selected' : ''}" data-pfilter="${t}">${t}</button>`).join('')}</div>`
        + `<div class="company-grid">${list.map(c => `<div class="panel company-card"><div class="company-cover cover${c.i}"><span>${c.tag}</span>${icon('building-2')}</div><div class="company-body"><div class="company-title"><div><h3>${c.name}</h3><span class="muted tiny">${c.sector}</span></div><span class="stage">${c.stage}</span></div><p class="muted company-description">${c.about}</p><div class="company-price"><div><small>Illustrative share reference</small><b>${fmt(c.price)}</b></div><strong class="${c.change >= 0 ? 'positive' : 'negative'}">${c.change >= 0 ? '+' : '−'}${Math.abs(c.change)}%</strong></div><button class="button secondary full" style="margin-top:0" data-action="issuer" data-idx="${c.i}">View company profile ${icon('arrow-up-right')}</button></div></div>`).join('')}</div>`
        + `<div class="panel suggestion"><div><h3>Are you building a company?</h3><p class="muted">Start an issuer application and prepare your company profile.</p></div><button class="button primary" data-page="Companies">Founder studio ${icon('arrow-up-right')}</button></div>`;
    },

    'Portfolio'() {
      const p = portfolio();
      const pl = p.rows.reduce((a, r) => a + r.pl, 0);
      return pageTitle('YOUR OWNERSHIP', 'Your portfolio.', 'A consolidated view of public-market positions and future private-market holdings.')
        + `<div class="hero-grid">${balancePanel(p, 'Demo portfolio value')}${allocationPanel('Asset mix', 'Illustrative holdings', p)}</div>`
        + `<div class="stat-grid"><div class="panel stat"><small>Public equities</small><b data-live="equities">${fmt(p.equities)}</b></div><div class="panel stat"><small>Today's change</small><b data-live="day" class="${p.dayChange >= 0 ? 'positive' : 'negative'}" style="font-size:20px">${p.dayChange >= 0 ? '+' : '−'}${fmt(Math.abs(p.dayChange))}</b></div><div class="panel stat"><small>Total return (equities)</small><b class="${pl >= 0 ? 'positive' : 'negative'}" style="font-size:20px">${pl >= 0 ? '+' : '−'}${fmt(Math.abs(pl))}</b></div><div class="panel stat"><small>Cash available</small><b>${fmt(CASH)}</b></div></div>`
        + `<div class="section-head"><div><h2>Positions</h2><p class="muted">Example holdings only — not connected to a brokerage.</p></div><button class="button secondary" data-page="Markets">Explore stocks</button></div>`
        + `<div class="panel table-panel">${stockTable(p.rows, { positions: true })}</div>`
        + `<div class="section-head"><div><h2>Recent activity</h2><p class="muted">Illustrative account history.</p></div></div>`
        + `<div class="panel">${[['N', 'Bought 10 NVDA', 'Dec 09 · Market order', '−$1,382.40'], ['$', 'Deposit', 'Dec 02 · Bank transfer', '+$2,000.00'], ['A', 'Dividend · AAPL', 'Nov 14 · Quarterly', '+$4.50'], ['V', 'Private allocation · Verdant Energy', 'Nov 03 · Illustrative', '−$400.00']].map(a => `<div class="activity-row"><span class="stock-icon">${a[0]}</span><div><b>${a[1]}</b><small>${a[2]}</small></div><span class="${a[3][0] === '+' ? 'positive' : ''}">${a[3]}</span></div>`).join('')}</div>`
        + notice('lock-keyhole', 'Brokerage connection not configured', 'Live account balances, deposits, withdrawals, order routing and custody require an approved brokerage partner and secure backend integration.');
    }
  };

  function marketRows() {
    const q = state.search.trim().toLowerCase();
    let rows = state.stocks.filter(s => (s.symbol + ' ' + s.name + ' ' + s.sector).toLowerCase().includes(q));
    switch (state.filter) {
      case 'Most active': rows = rows.slice().sort((a, b) => b.volume - a.volume).slice(0, 6); break;
      case 'Top gainers': rows = rows.filter(s => s.change > 0).sort((a, b) => b.change - a.change); break;
      case 'Top losers': rows = rows.filter(s => s.change < 0).sort((a, b) => a.change - b.change); break;
      case 'Technology': rows = rows.filter(s => ['Technology', 'Software', 'Semiconductors'].includes(s.sector)); break;
      case 'Financials': rows = rows.filter(s => s.sector === 'Financials'); break;
    }
    return rows;
  }
  function watchRows() {
    const q = state.search.trim().toLowerCase();
    return state.stocks.filter(s => state.watch.includes(s.symbol) && (s.symbol + ' ' + s.name).toLowerCase().includes(q));
  }

  // ---------- Modals ----------
  const NOTIFS = [
    ['trending-up', 'NVDA is up more than 2% today', 'On your watchlist · just now'],
    ['activity', 'Round 08 predictions close Friday', 'Prediction league · 2h ago'],
    ['building-2', 'New issuer profile: Lumen Ledger', 'Private market · yesterday']
  ];

  function modalBody(m) {
    const close = `<button class="icon-btn" data-action="close" aria-label="Close">${icon('x', 18)}</button>`;
    const head = (title, eyebrow = 'ROMVLVS') => `<div class="modal-head"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${close}</div>`;
    switch (m.type) {
      case 'create-company':
        return `<div class="modal wide">${head('Start a company application', 'FOUNDER STUDIO')}<p>Tell us about an early-stage startup or an established business. This static demo cannot submit applications, and no information is sent.</p>
          <form id="companyForm">
            <div class="form-grid"><label>Company name<input name="companyName" required maxlength="120" placeholder="e.g. Northstar Labs"/></label><label>Company stage<select name="companyStage"><option>Startup</option><option>Established business</option></select></label>
            <label>Your name<input name="founderName" required maxlength="120" placeholder="Jordan Davis"/></label><label>Email<input name="email" type="email" required maxlength="200" placeholder="you@company.com"/></label>
            <label>Sector<input name="sector" maxlength="80" placeholder="e.g. Clean energy"/></label><label>Website<input name="website" type="url" maxlength="200" placeholder="https://"/></label></div>
            <label>What does your company do?<textarea name="description" required maxlength="2000" placeholder="Describe your product, customers and mission."></textarea></label>
            ${notice('shield-check', 'Application only', 'Any future fundraising requires legal review, eligibility checks, disclosures and a registered intermediary.', 'compact')}
            <button class="button primary full" type="submit">Submit application ${icon('arrow-up-right')}</button></form></div>`;
      case 'help':
        return `<div class="modal">${head('ROMVLVS support')}<p>Questions or feedback? This static demo cannot send support messages, and no information is sent.</p>
          <form id="supportForm">
            <div class="form-grid"><label>Name<input name="name" required maxlength="120"/></label><label>Email<input name="email" type="email" required maxlength="200"/></label></div>
            <label>Topic<select name="topic"><option>General question</option><option>Founder studio</option><option>Predictions league</option><option>Bug report</option></select></label>
            <label>Message<textarea name="message" required maxlength="3000" placeholder="How can we help?"></textarea></label>
            <button class="button primary full" type="submit">Send message ${icon('send')}</button></form></div>`;
      case 'details': {
        const s = stock(m.sym); const watched = state.watch.includes(s.symbol); const down = s.change < 0;
        const lo = Math.min(s.open, s.price) * 0.992, hi = Math.max(s.open, s.price) * 1.008;
        return `<div class="modal wide">${head(esc(s.name), `${s.symbol} · ${s.sector.toUpperCase()}`)}
          <div class="balance" style="margin-top:0">${fmt(s.price)}</div><div class="gain ${down ? 'down' : ''}">${icon(down ? 'arrow-down-right' : 'arrow-up-right')} ${pct(s.change)} <span>today · illustrative</span></div>
          <div class="chart-wrap">${chart('1D', hash(s.symbol) % 7, down)}</div>
          <div class="detail-stats"><div><small>OPEN</small><b>${fmt(s.open)}</b></div><div><small>DAY RANGE</small><b>${num(lo)} – ${num(hi)}</b></div><div><small>MARKET CAP</small><b>${s.cap}</b></div></div>
          <div class="form-grid"><button class="button secondary full" data-action="watch" data-sym="${s.symbol}">${icon('star')} ${watched ? 'Remove from watchlist' : 'Add to watchlist'}</button><button class="button primary full" data-modal="trade">Trade ${s.symbol}</button></div></div>`;
      }
      case 'issuer': {
        const c = COMPANIES[m.idx];
        return `<div class="modal wide">${head(c.name, `${c.ticker} · ${c.stage.toUpperCase()}`)}<p>${c.about}</p>
          <div class="detail-stats"><div><small>FOUNDED</small><b>${c.founded}</b></div><div><small>HEADQUARTERS</small><b>${c.hq}</b></div><div><small>TEAM SIZE</small><b>${c.team}</b></div></div>
          <div class="detail-stats"><div><small>SECTOR</small><b>${c.sector}</b></div><div><small>REFERENCE PRICE</small><b>${fmt(c.price)}</b></div><div><small>90-DAY CHANGE</small><b class="${c.change >= 0 ? 'positive' : 'negative'}" style="font-size:12px">${c.change >= 0 ? '+' : '−'}${Math.abs(c.change)}%</b></div></div>
          ${notice('lock-keyhole', 'Illustrative profile', 'This is sample content for the discovery experience. It is not an offer to sell, or a solicitation to buy, any security.', 'compact')}
          <button class="button primary full" data-action="close">Close profile</button></div>`;
      }
      case 'trade': case 'add-funds':
        return `<div class="modal">${head(m.type === 'trade' ? 'Trading is not connected' : 'Funding is not connected')}<div class="modal-icon">${icon('lock-keyhole')}</div><p>Real-money brokerage services are not enabled in this build. ROMVLVS needs an appropriately licensed brokerage/custody partner, secure account infrastructure and compliance approvals before orders or money movement can be offered.</p><button class="button primary full" data-action="close">Understood</button></div>`;
      case 'legal':
        return `<div class="modal">${head('Important disclosures')}<p>ROMVLVS is a prototype and educational product concept, not a broker-dealer, investment adviser, exchange, funding portal, bank or derivatives marketplace.</p><ul class="legal-list"><li>All displayed prices, indices, charts, portfolio values, companies and returns are illustrative demo data.</li><li>No securities are offered, sold, recommended or available for trading through this demo.</li><li>Predictions are non-monetary and for educational competition only. No wagering or cash payouts.</li><li>Investing involves risk, including loss of principal. Private-company investments can be illiquid and speculative.</li><li>Watchlists and predictions are stored only in this browser. Application and support forms are disabled in this static demo; no information is sent.</li></ul><button class="button primary full" data-action="close">Close disclosures</button></div>`;
      case 'notifications':
        return `<div class="modal">${head('Notifications')}${NOTIFS.map(n => `<div class="notif">${icon(n[0], 16)}<div>${n[1]}<small>${n[2]}</small></div></div>`).join('')}<button class="button primary full" data-action="close">Mark all as read</button></div>`;
      case 'profile':
        return `<div class="modal">${head('Account settings')}<div class="user-row" style="border:0;padding:0"><div class="user-avatar">JD</div><div><b>Jordan Davis</b><small>Demo account · Personal workspace</small></div></div><p style="margin-top:16px">This is a local demo profile. Your watchlist (${state.watch.length} companies) and prediction rounds (${state.rounds.length}) are saved on this device.</p><button class="button secondary full" data-action="reset">Reset demo data on this device</button><button class="button primary full" style="margin-top:8px" data-action="close">Close</button></div>`;
    }
    return '';
  }

  function openModal(m) {
    state.modal = typeof m === 'string' ? { type: m } : m;
    $('#modalRoot').innerHTML = `<div class="modal-backdrop" data-action="backdrop" role="dialog" aria-modal="true">${modalBody(state.modal)}</div>`;
    paintIcons();
    if (state.modal.type === 'notifications') { state.notifRead = true; store.set('notifRead', true); updateBadge(); }
    const first = $('#modalRoot input:not([type=hidden]):not([name=bot-field])');
    if (first) first.focus();
    wireForms();
  }
  function closeModal() { state.modal = null; $('#modalRoot').innerHTML = ''; }

  function wireForms() {
    for (const id of ['companyForm', 'supportForm']) {
      const form = document.getElementById(id);
      if (!form) continue;
      form.addEventListener('submit', e => {
        e.preventDefault();
        toast('Submissions are disabled in this static demo. No information was sent.');
      });
    }
  }

  // ---------- Rendering ----------
  let toastTimer;
  function toast(t) {
    clearTimeout(toastTimer);
    $('#toastRoot').innerHTML = `<div class="toast" role="status">${icon('check')}${esc(t)}</div>`;
    paintIcons();
    toastTimer = setTimeout(() => { $('#toastRoot').innerHTML = ''; }, 2800);
  }
  function updateBadge() { $('#notifBadge').hidden = state.notifRead; }

  function renderNav() {
    $('#nav').innerHTML = NAV.map(([n, ic]) => `<button class="nav-item ${state.page === n ? 'active' : ''}" data-page="${n}">${icon(ic)}${n}${n === 'Predictions' ? '<span class="nav-pill">NEW</span>' : ''}${n === 'Watchlist' ? `<span class="nav-count">${state.watch.length}</span>` : ''}</button>`).join('');
  }
  function render(quiet = false) {
    renderNav();
    $('#crumb').textContent = state.page;
    const c = $('#content');
    const y = window.scrollY;
    c.innerHTML = pages[state.page]();
    c.classList.toggle('quiet', quiet);
    if (quiet) window.scrollTo({ top: y }); else { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
    document.title = `${state.page} — ROMVLVS`;
    paintIcons();
  }
  function renderTable() {
    const host = $('#tableHost'); if (!host) return;
    host.innerHTML = state.page === 'Watchlist' ? stockTable(watchRows(), { empty: 'Nothing here yet. Star companies in Markets to build your watchlist.' }) : stockTable(marketRows());
    paintIcons();
  }

  const slug = p => p.toLowerCase().replace(/\s+/g, '-');
  const fromSlug = s => NAV.map(n => n[0]).find(n => slug(n) === s);
  function go(page) {
    if (!pages[page]) return;
    state.search = '';
    if (location.hash.slice(1) !== slug(page)) location.hash = slug(page); else { state.page = page; render(); }
    closeSidebar(); window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', () => { state.page = fromSlug(location.hash.slice(1)) || 'Overview'; state.search = ''; render(); });

  function closeSidebar() { $('#sidebar').classList.remove('mobile-show'); $('#scrim').hidden = true; }

  function toggleWatch(sym) {
    const on = state.watch.includes(sym);
    state.watch = on ? state.watch.filter(x => x !== sym) : [...state.watch, sym];
    store.set('watch', state.watch);
    toast(on ? `${sym} removed from your watchlist.` : `${sym} added to your watchlist.`);
    if (state.page === 'Markets' || state.page === 'Watchlist') { renderNav(); renderTable(); } else render();
    if (state.modal && state.modal.type === 'details') openModal(state.modal);
  }

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-page],[data-modal],[data-action],[data-period],[data-filter],[data-pfilter],[data-pick]');
    if (!t) return;
    if (t.dataset.page) return go(t.dataset.page);
    if (t.dataset.modal) return openModal(t.dataset.modal);
    if (t.dataset.period) { state.period = t.dataset.period; return render(true); }
    if (t.dataset.filter) { state.filter = t.dataset.filter; document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('selected', b === t)); return renderTable(); }
    if (t.dataset.pfilter) { state.privateFilter = t.dataset.pfilter; return render(true); }
    if (t.dataset.pick) {
      const picks = { ...state.picks };
      if (picks[t.dataset.pick] === t.dataset.dir) delete picks[t.dataset.pick]; else picks[t.dataset.pick] = t.dataset.dir;
      state.picks = picks; store.set('picks', picks); return render(true);
    }
    switch (t.dataset.action) {
      case 'backdrop': if (e.target === t) closeModal(); break;
      case 'close': closeModal(); break;
      case 'watch': toggleWatch(t.dataset.sym); break;
      case 'details': openModal({ type: 'details', sym: t.dataset.sym }); break;
      case 'issuer': openModal({ type: 'issuer', idx: +t.dataset.idx }); break;
      case 'submit-picks': {
        const picks = Object.fromEntries(PREDICT_SYMBOLS.filter(s => state.picks[s]).map(s => [s, state.picks[s]]));
        if (!Object.keys(picks).length) { toast('Answer yes or no on at least one signal.'); break; }
        state.rounds.push({ round: 8 + state.rounds.length, picks, at: Date.now() });
        store.set('rounds', state.rounds); state.picks = {}; store.set('picks', {});
        toast(`Round submitted with ${Object.keys(picks).length} prediction${Object.keys(picks).length > 1 ? 's' : ''}.`); render(); break;
      }
      case 'reset':
        ['watch', 'picks', 'rounds', 'applications', 'notifRead'].forEach(k => localStorage.removeItem('romvlvs:' + k));
        Object.assign(state, { watch: ['NVDA', 'AAPL', 'MSFT'], picks: {}, rounds: [], applications: [], notifRead: false });
        closeModal(); updateBadge(); render(); toast('Demo data reset on this device.'); break;
    }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'search') { state.search = e.target.value; renderTable(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state.modal) closeModal();
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.page !== 'Markets' && state.page !== 'Watchlist') go('Markets');
      setTimeout(() => $('#search') && $('#search').focus(), 0);
    }
  });
  $('#menuBtn').addEventListener('click', () => { $('#sidebar').classList.add('mobile-show'); $('#scrim').hidden = false; });
  $('#scrim').addEventListener('click', closeSidebar);

  // ---------- Simulated price movement ----------
  function marketOpen() {
    const ny = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const mins = ny.getHours() * 60 + ny.getMinutes(), d = ny.getDay();
    return d > 0 && d < 6 && mins >= 570 && mins < 960;
  }
  function updateMarketStatus() {
    const open = marketOpen(), el = $('#marketStatus');
    el.classList.toggle('closed', !open);
    el.innerHTML = `<i></i>${open ? 'Markets open' : 'Markets closed'}`;
  }
  function tick() {
    state.stocks.forEach(s => {
      const prev = s.price;
      s.price = Math.max(1, s.price * (1 + (Math.random() - 0.5) * 0.0024));
      s.change = (s.price / s.open - 1) * 100;
      document.querySelectorAll(`[data-price="${s.symbol}"]`).forEach(pe => { pe.textContent = fmt(s.price); pe.classList.remove('flash-up', 'flash-down'); void pe.offsetWidth; pe.classList.add(s.price >= prev ? 'flash-up' : 'flash-down'); });
      const ce = document.querySelector(`[data-change="${s.symbol}"]`);
      if (ce) { ce.textContent = pct(s.change); ce.className = s.change >= 0 ? 'positive' : 'negative'; }
    });
    const bal = $('#balance');
    if (bal) bal.innerHTML = balanceHTML(portfolio().total);
    const p = portfolio();
    const eq = document.querySelector('[data-live="equities"]'); if (eq) eq.textContent = fmt(p.equities);
    const dc = document.querySelector('[data-live="day"]'); if (dc) { dc.textContent = (p.dayChange >= 0 ? '+' : '−') + fmt(Math.abs(p.dayChange)); dc.className = p.dayChange >= 0 ? 'positive' : 'negative'; }
  }

  function updateClock() {
    const d = new Date();
    $('#clock').textContent = d.toISOString().slice(11, 19) + ' UTC';
  }

  // ---------- Boot ----------
  state.page = fromSlug(location.hash.slice(1)) || 'Overview';
  updateBadge(); updateMarketStatus(); updateClock(); render();
  setInterval(tick, 4000);
  setInterval(updateMarketStatus, 60000);
  setInterval(updateClock, 1000);
})();
