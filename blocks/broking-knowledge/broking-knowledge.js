
const articles = [
  {
    category: 'STOCK MARKET',
    title: 'Understanding the Basics of Stock Market Investing',
    description: 'Learn how stock markets work and understand the fundamentals of investing.',
    date: 'Investment Guide',
    link: '#stock-market-guide',
  },
  {
    category: 'MUTUAL FUNDS',
    title: 'SIP vs Lump Sum: Understanding Your Options',
    description: 'Understand two popular approaches to mutual fund investing.',
    date: 'Mutual Fund Guide',
    link: '#sip-guide',
  },
  {
    category: 'PERSONAL FINANCE',
    title: 'How to Build a Long-Term Investment Strategy',
    description: 'Explore important considerations when planning your financial future.',
    date: 'Finance Guide',
    link: '#investment-strategy',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="knowledge-container">
      <div class="knowledge-heading">
        <div>
          <p class="knowledge-eyebrow">LEARN. EXPLORE. GROW.</p>
          <h2>Knowledge Centre</h2>
          <p>Stay informed with investment insights and educational resources.</p>
        </div>
        <a href="#all-articles" class="knowledge-view-all">
          View All Articles →
        </a>
      </div>

      <div class="knowledge-grid">
        ${articles.map((article) => `
          <article class="knowledge-card">
            <div class="knowledge-image">
              <span>INVESTMENT INSIGHTS</span>
            </div>
            <div class="knowledge-card-content">
              <p class="knowledge-category">${article.category}</p>
              <h3>${article.title}</h3>
              <p class="knowledge-description">${article.description}</p>
              <div class="knowledge-footer">
                <span>${article.date}</span>
                <a href="${article.link}">Read More →</a>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}
