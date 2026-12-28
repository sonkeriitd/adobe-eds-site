
const indices = [
  { name: 'NIFTY 50', value: '23,850.00', change: '+125.40', percent: '+0.53%', positive: true },
  { name: 'SENSEX', value: '78,450.00', change: '+380.20', percent: '+0.49%', positive: true },
  { name: 'BANK NIFTY', value: '51,250.00', change: '-145.30', percent: '-0.28%', positive: false },
  { name: 'NIFTY IT', value: '38,650.00', change: '+210.60', percent: '+0.55%', positive: true },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="indices-container">
      <div class="indices-heading">
        <p class="indices-eyebrow">MARKET SNAPSHOT</p>
        <h2>Track the Market at a Glance</h2>
        <p>Follow major Indian stock market indices.</p>
      </div>

      <div class="indices-grid">
        ${indices.map((index) => `
          <article class="index-card">
            <h3>${index.name}</h3>
            <div class="index-value">${index.value}</div>
            <div class="index-change ${index.positive ? 'positive' : 'negative'}">
              ${index.change} (${index.percent})
            </div>
            <p class="index-label">Illustrative market data</p>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}
