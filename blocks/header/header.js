
export default function decorate(block) {
  block.innerHTML = `
    <div class="broking-header">

      <a class="broking-logo" href="/" aria-label="Bajaj Broking Home">
        BAJAJ <span>BROKING</span>
      </a>

      <button
        class="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="broking-nav" aria-label="Main navigation">
        <a href="#products">Products</a>
        <a href="#investments">Investments</a>
        <a href="#tools">Tools</a>
        <a href="#learn">Knowledge Centre</a>
      </nav>

      <div class="broking-actions">
        <a class="login-link" href="#login">Login</a>
        <a class="account-button" href="#open-account">
          Open Account
        </a>
      </div>

    </div>
  `;

  const toggle = block.querySelector('.menu-toggle');
  const nav = block.querySelector('.broking-nav');

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

    toggle.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open', !isExpanded);
  });
}
