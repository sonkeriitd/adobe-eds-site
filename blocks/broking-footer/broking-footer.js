
const footerGroups = [
  {
    title: 'Products',
    links: [
      'Demat Account',
      'Trading Account',
      'Mutual Funds',
      'IPO',
      'Margin Trading Facility',
      'US Investing',
      'Bonds',
      'National Pension Scheme',
      'ESOP Funding',
    ],
  },
  {
    title: 'Calculators',
    links: [
      'Brokerage Calculator',
      'Margin Calculator',
      'MTF Calculator',
      'SIP Calculator',
      'Lumpsum Calculator',
      'Compound Interest Calculator',
      'Fixed Deposit Calculator',
      'NPS Calculator',
    ],
  },
  {
    title: 'Mutual Funds & SIP',
    links: [
      'Mutual Funds',
      'AMCs',
      'Types of Mutual Funds',
      'SIP Calculator',
      'Mutual Funds Screener',
    ],
  },
  {
    title: 'Important Links',
    links: [
      'Pricing',
      'Disclaimer',
      'Privacy Policy',
      'Policies',
      'Investor Corner',
      'Terms and Conditions',
      'Downloads',
      'Regulatory Updates',
    ],
  },
  {
    title: 'Explore',
    links: [
      'Knowledge Centre',
      'Blogs',
      'MTF Stock List',
      'Stocks Comparison',
      '3-in-1 Trading Account',
    ],
  },
  {
    title: 'Corporate',
    links: [
      'About Bajaj Broking',
      'Board of Directors',
      'Contact Us',
      'Careers',
      'Bajaj Finserv',
      'Bajaj Finance',
    ],
  },
];

const corporateDetails = [
  {
    title: 'Corporate Office',
    content: 'Bajaj Financial Securities Limited, 1st Floor, Mantri IT Park, Tower B, Unit No. 9 & 10, Viman Nagar, Pune - 411014, Maharashtra, India.',
  },
  {
    title: 'Registered Office',
    content: 'Bajaj Financial Securities Limited, 4th Floor, Bajaj Finserv House, Viman Nagar, Pune - 411014, Maharashtra, India.',
  },
];

export default function decorate(block) {
  block.innerHTML = `
    <div class="broking-footer-container">

      <div class="broking-footer-main">

        <div class="broking-footer-brand">
          <a href="/" class="footer-logo">
            BAJAJ <span>BROKING</span>
          </a>

          <p>
            Explore investment opportunities and manage your financial
            journey with a range of trading and investment solutions.
          </p>

          <div class="footer-social">
            <a href="https://www.facebook.com/Bajaj.Broking"
               target="_blank" rel="noopener noreferrer"
               aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/bajajbroking/"
               target="_blank" rel="noopener noreferrer"
               aria-label="Instagram">◎</a>
            <a href="https://x.com/BajajBroking"
               target="_blank" rel="noopener noreferrer"
               aria-label="X">𝕏</a>
            <a href="https://youtube.com/@bajajbroking"
               target="_blank" rel="noopener noreferrer"
               aria-label="YouTube">▶</a>
            <a href="https://www.linkedin.com/company/bajajbroking/"
               target="_blank" rel="noopener noreferrer"
               aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div class="broking-footer-links">
          ${footerGroups.map((group) => `
            <div class="footer-column">
              <h3>${group.title}</h3>
              <ul>
                ${group.links.map((link) => `
                  <li>
                    <a href="#">${link}</a>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

      </div>

      <div class="broking-footer-contact">

        <div class="footer-contact-heading">
          <h3>Get in Touch</h3>
          <p>We're here to help you with your investment journey.</p>
        </div>

        <div class="footer-contact-grid">
          <div>
            <h4>Call Us</h4>
            <a href="tel:18008338888">1800-833-8888</a>
          </div>

          <div>
            <h4>Email Us</h4>
            <a href="mailto:connect@bajajbroking.in">
              connect@bajajbroking.in
            </a>
          </div>

          ${corporateDetails.map((office) => `
            <div>
              <h4>${office.title}</h4>
              <p>${office.content}</p>
            </div>
          `).join('')}
        </div>

      </div>

      <div class="broking-footer-regulatory">
        <h3>Regulatory Information</h3>

        <p>
          Bajaj Financial Securities Limited is a SEBI-registered stockbroker.
          SEBI Registration No. (Trading): INZ000218931.
          BSE Member ID: 6706. NSE Member ID: 90177.
          DP Registration No.: IN-DP-418-2019.
          CDSL DP No.: 12088600. NSDL DP No.: IN304300.
          AMFI Registration No.: ARN-163403.
          SEBI Research Analyst Registration No.: INH000010043.
        </p>

        <p>
          CIN: U67120PN2010PLC136026.
        </p>
      </div>

      <div class="broking-footer-disclaimer">
        <h3>Disclaimer</h3>
        <p>
          Investments in securities markets are subject to market risks.
          Read all related documents carefully before investing.
          Past performance is not indicative of future returns.
        </p>
      </div>

      <div class="broking-footer-bottom">
        <p>
          © ${new Date().getFullYear()} Bajaj Broking. All rights reserved.
        </p>

        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Disclaimer</a>
        </div>
      </div>

    </div>
  `;
}
