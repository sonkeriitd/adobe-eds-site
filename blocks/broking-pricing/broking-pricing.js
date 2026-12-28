
const plans = [
  {
    name: 'Equity Delivery',
    price: '₹0',
    unit: 'Brokerage',
    description: 'Invest in shares and build your long-term portfolio.',
    features: [
      'Zero delivery brokerage',
      'Online account access',
      'Portfolio tracking',
    ],
    button: 'Start Investing',
    link: '#open-account',
  },
  {
    name: 'Intraday Trading',
    price: '₹20',
    unit: 'Per executed order or applicable percentage, whichever is lower',
    description: 'Trade stocks during market hours.',
    features: [
      'Competitive brokerage',
      'Advanced trading tools',
      'Real-time market updates',
    ],
    button: 'Explore Trading',
    link: '#intraday',
    featured: true,
  },
  {
    name: 'Futures & Options',
    price: '₹20',
    unit: 'Per executed order or applicable percentage, whichever is lower',
    description: 'Explore derivatives trading opportunities.',
    features: [
      'Options and futures trading',
      'Advanced charts',
      'Market research tools',
    ],
    button: 'Explore F&O',
    link: '#fno',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="pricing-container">
      <div class="pricing-heading">
        <p class="pricing-eyebrow">SIMPLE AND TRANSPARENT</p>
        <h2>Plans That Fit Your Trading Style</h2>
        <p>Explore our pricing options and choose what suits your needs.</p>
      </div>

      <div class="pricing-grid">
        ${plans.map((plan) => `
          <article class="pricing-card ${plan.featured ? 'featured' : ''}">
            ${plan.featured ? '<span class="pricing-tag">POPULAR</span>' : ''}
            <h3>${plan.name}</h3>
            <p class="pricing-description">${plan.description}</p>
            <div class="pricing-amount">${plan.price}</div>
            <p class="pricing-unit">${plan.unit}</p>

            <ul>
              ${plan.features.map((feature) => `
                <li><span>✓</span>${feature}</li>
              `).join('')}
            </ul>

            <a href="${plan.link}" class="pricing-button">
              ${plan.button}
            </a>
          </article>
        `).join('')}
      </div>
      <p class="pricing-disclaimer">
        Illustrative pricing only. Verify actual brokerage, taxes and charges
        against the applicable official tariff before publishing.
      </p>
    </div>
  `;
}
