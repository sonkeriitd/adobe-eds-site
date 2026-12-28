
const products = [
  {
    icon: '📈',
    title: 'Stocks',
    description: 'Invest in listed companies and build your equity portfolio.',
    link: '#stocks',
  },
  {
    icon: '💰',
    title: 'Mutual Funds',
    description: 'Explore mutual funds to achieve your financial goals.',
    link: '#mutual-funds',
  },
  {
    icon: '🚀',
    title: 'IPO',
    description: 'Discover upcoming IPO opportunities and apply with ease.',
    link: '#ipo',
  },
  {
    icon: '📊',
    title: 'Futures & Options',
    description: 'Explore derivatives and advanced trading opportunities.',
    link: '#futures-options',
  },
  {
    icon: '🪙',
    title: 'Commodities',
    description: 'Explore commodity markets and trading opportunities.',
    link: '#commodities',
  },
  {
    icon: '💱',
    title: 'Currency',
    description: 'Explore currency derivatives and market movements.',
    link: '#currency',
  },
  {
    icon: '📊',
    title: 'Esop Funding',
    description: 'Explore derivatives and advanced trading opportunities.',
    link: '#esop-funding',
  },
  {
    icon: '📊',
    title: 'Algo trading',
    description: 'Explore derivatives and advanced trading opportunities.',
    link: '#algo-trading',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="broking-products-container">
      <div class="broking-products-heading">
        <p class="products-eyebrow">EXPLORE OFFERINGS</p>
        <h2>One Platform for Everything</h2>
        <p>Discover investment products designed for your financial journey.</p>
      </div>

      <div class="broking-products-grid">
        ${products.map((product) => `
          <article class="broking-product-card">
            <div class="product-icon">${product.icon}</div>
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <a href="${product.link}">Explore More →</a>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}
