import http from "node:http";
import { URL } from "node:url";

const PORT = Number(process.env.PORT || 3000);
const LIVE_TRADING_ENABLED = process.env.LIVE_TRADING_ENABLED === "true";

function send(res, status, body) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  res.end(JSON.stringify(body));
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    if (req.method === "GET" && url.pathname === "/health") {
      return send(res, 200, {
        status: "ok",
        service: "CEO Flash Loans",
        mode: "simulation-only",
        liveTradingEnabled: LIVE_TRADING_ENABLED
      });
    }

    if (req.method === "GET" && url.pathname === "/api/status") {
      return send(res, 200, {
        project: "CEO Flash Loans",
        network: "Ethereum mainnet fork",
        protocols: ["Aave V3", "Balancer"],
        strategy: "Uncollateralized flash-loan arbitrage",
        execution: "disabled",
        liveTradingEnabled: false,
        checks: {
          simulation: "not-configured",
          repayment: "not-run",
          profitVerification: "not-run",
          gasControls: "configuration-only"
        },
        notice: "No wallet signing or transaction submission is implemented."
      });
    }

    if (req.method === "POST" && url.pathname === "/api/simulations") {
      // Deliberately do not connect to an RPC or execute transactions in this starter.
      return send(res, 501, {
        error: "SIMULATOR_NOT_CONFIGURED",
        message: "Configure and review a fork simulator before enabling simulation requests. No transaction was submitted."
      });
    }

    if (req.method === "POST" && url.pathname === "/api/live-execution") {
      return send(res, 403, {
        error: "LIVE_EXECUTION_DISABLED",
        message: "Live execution is not available in this build."
      });
    }

    return send(res, 404, { error: "NOT_FOUND" });
  });
}

if (process.env.NODE_ENV !== "test") {
  createServer().listen(PORT, "0.0.0.0", () => {
    console.log(`CEO Flash Loans API listening on ${PORT}`);
  });
}
