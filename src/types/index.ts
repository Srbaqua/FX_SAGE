// Types for the FX-Sage application

export interface PaymentIntent {
  id: string;
  amount: number;
  sourceAsset: string;
  targetAsset: string;
  recipientAddress: string;
  riskProfile: 'conservative' | 'balanced' | 'aggressive';
  deadline: number; // minutes
  status: PaymentStatus;
  createdAt: Date;
  route?: FXRoute;
  yieldEarned?: number;
  fees?: number;
}

export type PaymentStatus = 
  | 'pending'
  | 'deposited'
  | 'swapping'
  | 'yield_deposited'
  | 'withdrawing'
  | 'finalizing'
  | 'completed'
  | 'failed';

export interface FXRoute {
  steps: RouteStep[];
  estimatedOutput: number;
  estimatedOut: number;
  estimatedSlippage: number;
  slippage: number;
  estimatedAPY: number;
  estimatedYield: number;
  totalFees: number;
  poolAPY: number;
  yieldPool?: string;
}

export interface RouteStep {
  action: string;
  tokenIn: string;
  tokenOut: string;
  protocol: string;
  estimatedOut: number;
}

export interface Token {
  symbol: string;
  name: string;
  address: string;
  decimals: number;
  icon: string;
  chain: string;
}

export interface YieldPool {
  name: string;
  protocol: string;
  apy: number;
  tvl: number;
  risk: 'low' | 'medium' | 'high';
  tokens: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  toolCalls?: ToolCall[];
}

export interface ToolCall {
  name: string;
  args: Record<string, unknown>;
  result?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: Date;
  status: 'completed' | 'active' | 'pending';
  icon?: string;
}

export const SUPPORTED_TOKENS: Token[] = [
  { symbol: 'USDC', name: 'USD Coin', address: '0x...', decimals: 6, icon: '💵', chain: 'Fraxtal' },
  { symbol: 'FRAX', name: 'Frax', address: '0x...', decimals: 18, icon: '🔷', chain: 'Fraxtal' },
  { symbol: 'frxUSD', name: 'Frax USD', address: '0x...', decimals: 18, icon: '💎', chain: 'Fraxtal' },
  { symbol: 'sfrxUSD', name: 'Staked Frax USD', address: '0x...', decimals: 18, icon: '📈', chain: 'Fraxtal' },
  { symbol: 'KRWQ', name: 'Digital KRW', address: '0x...', decimals: 18, icon: '🇰🇷', chain: 'Fraxtal' },
];

export const YIELD_POOLS: YieldPool[] = [
  { name: 'Frax/USDC Curve', protocol: 'Curve', apy: 4.2, tvl: 125000000, risk: 'low', tokens: ['FRAX', 'USDC'] },
  { name: 'sfrxUSD Vault', protocol: 'Frax', apy: 5.8, tvl: 89000000, risk: 'low', tokens: ['sfrxUSD'] },
  { name: 'frxUSD/FRAX LP', protocol: 'Fraxswap', apy: 8.5, tvl: 45000000, risk: 'medium', tokens: ['frxUSD', 'FRAX'] },
  { name: 'FRAX/KRWQ Pool', protocol: 'Curve', apy: 12.3, tvl: 12000000, risk: 'high', tokens: ['FRAX', 'KRWQ'] },
];
