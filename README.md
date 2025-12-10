# FX-Sage — Global FX-Hedged Remittance & Yield Agent

On-chain autonomous agent for the AGENT ARENA hackathon (IQAI + OpenMind + EwhaChain). Built with a pnpm monorepo:

- `packages/contracts`: Hardhat + `FXVault.sol` (AccessControl, agent executor role, deposit/route/payout).
- `packages/agent`: ADK-TS–ready TypeScript backend (multi-agent pipeline + REST API).
- `packages/frontend`: Next.js 14 + Tailwind + RainbowKit/Wagmi UI for send/chat/timeline.

Sponsor focus: Frax Finance + KRWQ on Fraxtal L2. ATP-deployable agent endpoints exposed.

## Prerequisites

- Node 18+ and pnpm (`corepack enable` or `npm i -g pnpm`).
- Fraxtal testnet RPC URL.
- Funded testnet key for the agent executor (no real keys committed).
- Frax/KRWQ token + pool addresses on Fraxtal (fill in `config/pools.fraxtal.json` and env).

## Setup

```bash
pnpm install
cp .env.example .env   # fill RPC, keys, vault addr, agent URLs
```

## Workspaces

- Contracts: `pnpm --filter contracts build` / `pnpm --filter contracts test`
- Agent API: `pnpm --filter agent dev` (port 3001)
- Frontend: `pnpm --filter frontend dev` (port 3000)

## Env (place in `.env`)

```
FRACTAL_RPC_URL=https://fraxtal-testnet-rpc
AGENT_SIGNER_PRIVATE_KEY=0xabc...      # testnet only
DEPLOY_ADMIN_ADDRESS=0xAdmin
AGENT_EXECUTOR_ADDRESS=0xAgent
FXVAULT_ADDRESS=0xVaultAfterDeploy
FRAX_POOL_ADDRESSES_JSON_PATH=packages/agent/config/pools.fraxtal.json
LLM_API_KEY=sk-...                     # for conversation agent (if using LLM)

NEXT_PUBLIC_AGENT_API_URL=http://localhost:3001
NEXT_PUBLIC_CHAIN_ID=252
NEXT_PUBLIC_RPC_URL=https://frax.com
NEXT_PUBLIC_ATP_AGENT_URL=https://atp.agent.url
```

## Contracts (Fraxtal)

```bash
cd packages/contracts
pnpm build
pnpm deploy --network fraxtalTestnet
# output FXVault address -> put into .env (FXVAULT_ADDRESS)
```

`FXVault.sol`:
- `depositFunds(srcAsset, amount, recipient, deadline, riskProfile)` (user)
- `executeRoute(paymentId, routeData)` (agent role)
- `withdrawAndPayout(paymentId, payoutToken, amountOut)` (agent role)
- `emergencyWithdraw(paymentId)` (sender, after deadline)

## Agent (ADK-TS ready)

Endpoints:
- `POST /api/chat` → parse intent from NL
- `POST /api/paymentIntent` → run full pipeline (parse → route → deposit → payout)
- `GET /api/status/:id` → timeline/status

Pipeline:
1) Conversation agent parses `{amount, srcAsset, dstAsset: KRWQ, recipient, riskProfile, deadline}`.
2) FX Router chooses Frax/Curve path (USDC/FRAX → sfrxUSD → KRWQ).
3) Yield Strategy picks pool by risk/APY/TVL (see `config/pools.fraxtal.json`).
4) Execution agent (viem) approves+calls `FXVault` (deposit, executeRoute, withdrawAndPayout).

## Frontend (Next.js + Wagmi + RainbowKit)

- Landing page with hero + sponsor callouts.
- Send page: amount/src asset/recipient/risk selector, APY preview, submit to agent API.
- Agent console panel shows logs/status.
- Fraxtal chain preconfigured; uses `NEXT_PUBLIC_AGENT_API_URL`.

Run locally:
```bash
pnpm --filter agent dev
pnpm --filter frontend dev
# open http://localhost:3000
```

## ATP deployment

- Expose `POST /api/paymentIntent` and `POST /api/chat` for ATP.
- Configure ATP agent URL as `NEXT_PUBLIC_ATP_AGENT_URL`.
- Include deployed `FXVault` address + agent executor key in ATP secrets.

## Demo script

1) Connect wallet (Fraxtal).
2) On Send page, enter “Send 50 FRAX to 0xRecipient in KRWQ, low risk”.
3) Submit → agent deposits to FXVault, executes route, pays KRWQ recipient.
4) Show status/timeline + tx hashes in Agent console; compare fees vs bank.

## Notes

- Fill real Frax/KRWQ pool/token addresses in `packages/agent/config/pools.fraxtal.json`.
- Do not commit real private keys. Use testnet funding only.
- Replace `LLM_API_KEY` with your provider if you enable LLM-based parsing. The parser here is deterministic for hackathon readiness.
