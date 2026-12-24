// Snapshot from the selected Figma frame, in the default new-listings order.
const quotes = [
  { symbol: 'XRP', price: '1.2992', change: 1.25, trend: 'xrp-bnb' },
  { symbol: 'BNB', price: '737.73', change: 0.88, trend: 'xrp-bnb' },
  { symbol: 'DOGE', price: '0.07697', change: -0.71, trend: 'doge-ada' },
  { symbol: 'ADA', price: '0.2044', change: -1.54, trend: 'doge-ada' },
  { symbol: 'SOL', price: '101.63', change: -0.04, trend: 'sol' },
  { symbol: 'AVAX', price: '8.974', change: 0.72, trend: 'avax' },
  { symbol: 'USDC', price: '1.0014', change: 0.54, trend: 'usdc' },
];
const list = document.querySelector('#quotes');
const template = document.querySelector('#quote');
const empty = document.querySelector('#empty');
const search = document.querySelector('#search');
const categories = document.querySelector('.categories');
const rankings = document.querySelector('.rankings');

function createQuoteRow({ symbol, price, change, trend }, home = false) {
  const row = template.content.firstElementChild.cloneNode(true);
  row.querySelector('.coin').src = 'assets/' + symbol.toLowerCase() + '.png';
  row.querySelector('.asset b').textContent = symbol;
  row.querySelector('.volume').textContent = '7.65亿';
  const homeTrend = home && (trend === 'doge-ada' || trend === 'sol');
  row.querySelector('.trend').src = homeTrend
    ? 'assets/home/' + trend + '-trend.svg'
    : 'assets/trend-' + trend + '.svg';
  row.querySelector('.price b').textContent = price;
  row.querySelector('.price small').textContent = '$' + price;
  const badge = row.querySelector('.change');
  badge.textContent = (change > 0 ? '+' : '') + change.toFixed(2) + '%';
  badge.classList.toggle('negative', change < 0);
  return row;
}

function render() {
  const category = categories.querySelector('[aria-pressed=true]').textContent;
  const ranking = rankings.querySelector('[aria-pressed=true]').textContent;
  const query = search.value.trim().toUpperCase();
  const matches = category === '加密货币'
    ? quotes.filter(quote => (quote.symbol + '/USDT').includes(query))
    : [];
  if (ranking === '涨幅榜') matches.sort((a, b) => b.change - a.change);
  const rows = matches.map(quote => createQuoteRow(quote));
  list.replaceChildren(...rows);
  empty.hidden = rows.length > 0;
  empty.textContent = category === '加密货币' ? '没有匹配的交易对' : '暂无' + category + '行情';
}

for (const group of [categories, rankings]) {
  group.addEventListener('click', event => {
    const selected = event.target.closest('button');
    if (!selected) return;
    for (const button of group.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    render();
  });
}
const homeFilters = document.querySelector('.home-filters');
function renderHomeQuotes() {
  const filter = homeFilters.querySelector('[aria-pressed=true]').textContent;
  const query = search.value.trim().toUpperCase();
  const hasQuotes = filter === '加密货币' || filter === '新币榜';
  const matches = hasQuotes ? quotes.filter(quote => (quote.symbol + '/USDT').includes(query)) : [];
  document.querySelector('#home-quotes').replaceChildren(...matches.map(quote => createQuoteRow(quote, true)));
  document.querySelector('.ticker-cards').hidden = filter !== '加密货币' || query !== '';
  const message = document.querySelector('#home-empty');
  message.hidden = matches.length > 0;
  message.textContent = hasQuotes ? '没有匹配的交易对' : '暂无' + filter + '行情';
}
homeFilters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  for (const button of homeFilters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  renderHomeQuotes();
});
search.addEventListener('input', () => {
  render();
  renderHomeQuotes();
});
renderHomeQuotes();
render();
