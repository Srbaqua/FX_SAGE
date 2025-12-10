export const chainId = Number(process.env.CHAIN_ID || "252");
export const rpcUrl = process.env.FRACTAL_RPC_URL || "";
export const fxVaultAddress = process.env.FXVAULT_ADDRESS || "";

// TODO: replace placeholders with real Fraxtal pool/token addresses
export const tokens = {
  USDC: process.env.USDC_ADDRESS || "0xUSDC_PLACEHOLDER",
  FRAX: process.env.FRAX_ADDRESS || "0xFRAX_PLACEHOLDER",
  SFRXUSD: process.env.SFRXUSD_ADDRESS || "0xSFRXUSD_PLACEHOLDER",
  KRWQ: process.env.KRWQ_ADDRESS || "0xKRWQ_PLACEHOLDER",
};

export const pools = {
  sfrxUsdVault: {
    name: "sfrxUSD Vault",
    apy: 5.8,
  },
  fraxKrwqCurve: {
    name: "FRAX/KRWQ Curve",
    apy: 12.3,
  },
  fraxUsdcCurve: {
    name: "FRAX/USDC Curve",
    apy: 4.2,
  },
};

