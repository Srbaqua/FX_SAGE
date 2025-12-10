export type RiskProfile = "conservative" | "balanced" | "aggressive";

export interface PaymentIntent {
  amount: number;
  srcAsset: string;
  dstAsset: string;
  recipient: `0x${string}`;
  deadlineMinutes: number;
  riskProfile: RiskProfile;
}

export interface RouteStep {
  action: string;
  tokenIn: string;
  tokenOut: string;
  protocol: string;
  estimatedOut: bigint;
}

export interface FXRoute {
  steps: RouteStep[];
  estimatedOut: bigint;
  estimatedAPY: number;
  totalFeesBps: number;
  yieldPool: string;
}

export interface AgentMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

