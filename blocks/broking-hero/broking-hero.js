
export default function decorate(block) {
  block.innerHTML = `
    <div class="broking-hero-content">
      <div class="broking-hero-text">
        <p class="broking-hero-eyebrow">
          INVEST SMARTER. GROW STRONGER.
        </p>

        <h1>
          Your Journey to Smarter Investing Starts Here
        </h1>

        <p class="broking-hero-description">
          Explore stocks, mutual funds and investment opportunities
          with a platform designed to help you make informed decisions.
        </p>

        <div class="broking-hero-actions">
          <a href="#open-account" class="hero-primary-button">
            Open Demat Account
          </a>

          <a href="#explore" class="hero-secondary-button">
            Explore Products
          </a>
        </div>
      </div>

      <div class="broking-hero-image">
        <img
          src="https://placehold.co/600x420/12395b/ffffff?text=Smart+Investing"
          alt="Smart investing illustration"
          loading="eager"
        />
      </div>
    </div>
  `;
}
