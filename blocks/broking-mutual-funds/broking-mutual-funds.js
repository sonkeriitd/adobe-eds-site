
const fundTypes = [
  {
    icon: '📈',
    title: 'Equity Funds',
    description: 'Explore funds that primarily invest in equity markets.',
    link: '#equity-funds',
  },
  {
    icon: '🏦',
    title: 'Debt Funds',
    description: 'Explore funds investing in fixed-income securities.',
    link: '#debt-funds',
  },
  {
    icon: '⚖️',
    title: 'Hybrid Funds',
    description: 'Explore funds combining equity and debt investments.',
    link: '#hybrid-funds',
  },
  {
    icon: '📅',
    title: 'SIP Investments',
    description: 'Build an investing habit through periodic contributions.',
    link: '#sip',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="mutual-container">
      <div class="mutual-content">
        <div class="mutual-text">
          <p class="mutual-eyebrow">INVEST FOR YOUR FUTURE</p>
          <h2>Make Your Money Work for You</h2>
          <p>
            Explore mutual fund categories and discover investment options
            aligned with your financial goals and risk appetite.
          </p>
          <a href="#explore-mutual-funds" class="mutual-main-button">
            Explore Mutual Funds
          </a>
        </div>

        <div class="mutual-grid">
          ${fundTypes.map((fund) => `
            <article class="mutual-card">
              <div class="mutual-icon">${fund.icon}</div>
              <h3>${fund.title}</h3>
              <p>${fund.description}</p>
              <a href="${fund.link}">Explore More →</a>
            </article>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
