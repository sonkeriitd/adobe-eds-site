
const features = [
  {
    icon: '📱',
    title: 'Smart Trading Platform',
    description: 'Access your investments and trading tools from one platform.',
  },
  {
    icon: '📊',
    title: 'Advanced Charts',
    description: 'Study market trends with charts and technical indicators.',
  },
  {
    icon: '🔍',
    title: 'Research & Insights',
    description: 'Explore market research and investment insights.',
  },
  {
    icon: '💼',
    title: 'Portfolio Tracking',
    description: 'Monitor your holdings and track portfolio performance.',
  },
  {
    icon: '🔔',
    title: 'Market Alerts',
    description: 'Stay informed about important market movements.',
  },
  {
    icon: '🔒',
    title: 'Secure Investing',
    description: 'Manage your investments with security-focused features.',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="features-container">
      <div class="features-heading">
        <p class="features-eyebrow">INVEST WITH CONFIDENCE</p>
        <h2>Tools and Features for Every Investor</h2>
        <p>Everything you need to make informed investment decisions.</p>
      </div>

      <div class="features-grid">
        ${features.map((feature) => `
          <article class="feature-card">
            <div class="feature-icon">${feature.icon}</div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}
