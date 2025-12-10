import { FXRoute, PaymentIntent } from "../types";
import { pools } from "../config";

export function findRoute(intent: PaymentIntent): FXRoute {
  // Placeholder deterministic route; replace with real DEX quote fetch (Curve/Frax)
  const steps = [
    { action: "swap", tokenIn: intent.srcAsset, tokenOut: "FRAX", protocol: "Fraxswap", estimatedOut: BigInt(Math.floor(intent.amount * 0.998 * 1e6)) },
    { action: "deposit", tokenIn: "FRAX", tokenOut: "sfrxUSD", protocol: "Frax", estimatedOut: BigInt(Math.floor(intent.amount * 0.998 * 1e6)) },
    { action: "withdraw", tokenIn: "sfrxUSD", tokenOut: "FRAX", protocol: "Frax", estimatedOut: BigInt(Math.floor(intent.amount * 1.0 * 1e6)) },
    { action: "swap", tokenIn: "FRAX", tokenOut: "KRWQ", protocol: "Curve", estimatedOut: BigInt(Math.floor(intent.amount * 1350)) },
  ];

  const pool =
    intent.riskProfile === "conservative"
      ? pools.fraxUsdcCurve
      : intent.riskProfile === "aggressive"
      ? pools.fraxKrwqCurve
      : pools.sfrxUsdVault;

  return {
    steps,
    estimatedOut: steps[steps.length - 1].estimatedOut,
    estimatedAPY: pool.apy,
    totalFeesBps: 30,
    yieldPool: pool.name,
  };
}

