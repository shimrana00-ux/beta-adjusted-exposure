# Net Beta-Adjusted Exposure Calculator

**Estimate gross beta-adjusted position exposure, apply a simple hedge offset, and compare net exposure with portfolio value.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/beta-adjusted-exposure/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/beta-adjusted-exposure/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the calculator](https://shimrana00-ux.github.io/beta-adjusted-exposure/)**

## Inputs

- Position market value
- Position beta
- Total portfolio value
- Assumed hedge percentage (0–100%)

## Calculations

- **Gross beta exposure:** position value × beta.
- **Assumed hedge offset:** gross beta exposure × hedge percentage.
- **Net beta exposure:** gross beta exposure − assumed hedge offset.
- **Net exposure as a percentage of portfolio:** net beta exposure ÷ portfolio value × 100.

A negative beta produces negative market-equivalent exposure. The hedge percentage is applied proportionally to gross beta exposure.

## Important limitations

This is a simplified exposure worksheet. It assumes the hedge offsets the same beta exposure proportionally and does not calculate hedge effectiveness from actual instruments, hedge notionals, correlations, basis risk, changing betas, options nonlinearities, or time-varying exposures. Beta is a historical estimate and may not describe future market sensitivity. The result is not a measure of total portfolio risk, covariance, or Value at Risk.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
