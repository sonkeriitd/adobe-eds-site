const navigation = [
  {
    label: 'Products',
    href: '#products',
    children: [
      ['Stocks', '#stocks'],
      ['Futures & Options', '#futures-options'],
      ['IPO', '#ipo'],
      ['Pay Later (MTF)', '#mtf'],
      ['Mutual Funds', '#mutual-funds'],
      ['Commodities', '#commodities'],
      ['ESOP Funding', '#esop-funding'],
      ['Algo Trading', '#algo-trading'],
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
  {
    label: 'Tools',
    href: '#tools',
    children: [
      ['Brokerage Calculator', '#brokerage-calculator'],
      ['Margin Calculator', '#margin-calculator'],
      ['MTF Calculator', '#mtf-calculator'],
    ],
  },
  {
    label: 'Knowledge Centre',
    href: '/learn',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="broking-header">
      <a class="broking-logo" href="/" aria-label="Bajaj Broking Home">
        <span class="logo-bajaj">BAJAJ</span>
        <span class="logo-broking">BROKING</span>
      </a>

      <button
        class="menu-toggle"
        type="button"
        aria-label="Open navigation"
        aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="broking-nav" aria-label="Main navigation">
        ${navigation.map((item) => `
          <div class="nav-item ${item.children ? 'has-dropdown' : ''}">
            <a href="${item.href}" class="nav-link">
              ${item.label}
              ${item.children ? '<span class="nav-chevron" aria-hidden="true">⌄</span>' : ''}
            </a>
            ${item.children ? `
              <button
                class="dropdown-toggle"
                type="button"
                aria-label="Toggle ${item.label} submenu"
                aria-expanded="false">⌄</button>
              <div class="nav-dropdown">
                ${item.children.map(([label, href]) => `
                  <a href="${href}">${label}</a>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </nav>

      <div class="broking-actions">
        <a class="login-link" href="#login">Login</a>
        <a class="account-button" href="/open-demat-account">
          Open Account
        </a>
      </div>
    </div>
  `;

  const toggle = block.querySelector('.menu-toggle');
  const nav = block.querySelector('.broking-nav');

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !expanded);
    block.querySelector('.broking-header').classList.toggle('menu-open', !expanded);
  });

  block.querySelectorAll('.dropdown-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      button.closest('.nav-item').classList.toggle('dropdown-open', !expanded);
    });
  });
}