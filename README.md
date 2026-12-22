# CEO Flash Loans

A starter backend for a monitoring and testing companion for Ethereum flash-loan arbitrage research.

## Safety baseline

- Simulation-only starter.
- Live execution is not implemented and is explicitly blocked.
- No wallet connection, private-key handling, signing, or transaction submission.
- The simulation endpoint returns `501` until a fork simulator is implemented and reviewed.
- Never commit API keys, RPC credentials, private keys, or seed phrases.

## Included

- `GET /health` — deployment health check.
- `GET /api/status` — current project and safety status.
- `POST /api/simulations` — safe placeholder; refuses until simulator implementation exists.
- `POST /api/live-execution` — always blocked.

The strategy metadata references Ethereum mainnet fork, Aave V3, and Balancer. These are configuration targets only, not active integrations.

## Run locally

Requires Node.js 20+.

```bash
npm test
npm start
```

Then open `http://localhost:3000/health` and `http://localhost:3000/api/status`.

## Deploy to Render

1. Create a GitHub repository named `ceo-flash-loans`.
2. Upload this project to the repository root.
3. In Render, create a **Blueprint** from that GitHub repository, or create a Docker web service using the included `Dockerfile`.
4. Confirm `LIVE_TRADING_ENABLED=false` in Render Environment.
5. Add a fork-only RPC URL as a Render secret only after a dedicated fork endpoint exists. Do not use a wallet signing key.
6. Verify `/health` after deployment.

## Next engineering stages

1. Add authenticated owner dashboard and session security.
2. Add a dedicated fork-only simulator adapter.
3. Implement repayment, fee, profit, slippage, and gas assertions with tests.
4. Add Discord status notifications using a server-side secret.
5. Complete independent security review before considering any live-mode design. Live execution remains out of scope for this starter.
