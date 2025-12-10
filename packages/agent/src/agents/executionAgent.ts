import { createWalletClient, http, parseUnits, PublicClient, createPublicClient } from "viem";
import { abi as fxVaultAbi } from "../abis/FXVault.json";
import { chainId, rpcUrl, fxVaultAddress, tokens } from "../config";
import { PaymentIntent, FXRoute } from "../types";
import { privateKeyToAccount } from "viem/accounts";

const signerPk = process.env.AGENT_SIGNER_PRIVATE_KEY;
if (!signerPk) {
  console.warn("AGENT_SIGNER_PRIVATE_KEY not set; execution calls will fail");
}
const account = signerPk ? privateKeyToAccount(`0x${signerPk.replace(/^0x/, "")}`) : undefined;

const publicClient: PublicClient = createPublicClient({
  transport: http(rpcUrl),
  chain: { id: chainId, name: "Fraxtal", nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 }, rpcUrls: { default: { http: [rpcUrl] } } },
});

const walletClient = account
  ? createWalletClient({
      account,
      transport: http(rpcUrl),
      chain: publicClient.chain,
    })
  : undefined;

export async function executePayment(intent: PaymentIntent, route: FXRoute) {
  if (!walletClient || !account) throw new Error("Wallet client not configured");
  if (!fxVaultAddress) throw new Error("FXVAULT_ADDRESS not set");

  const amount = parseUnits(intent.amount.toString(), 18);

  // 1) approve FXVault
  await walletClient.writeContract({
    address: tokens[intent.srcAsset as keyof typeof tokens] as `0x${string}`,
    abi: [
      {
        name: "approve",
        type: "function",
        stateMutability: "nonpayable",
        inputs: [
          { name: "spender", type: "address" },
          { name: "amount", type: "uint256" },
        ],
        outputs: [{ name: "", type: "bool" }],
      },
    ],
    functionName: "approve",
    args: [fxVaultAddress as `0x${string}`, amount],
  });

  // 2) depositFunds
  const intentId = await walletClient.writeContract({
    address: fxVaultAddress as `0x${string}`,
    abi: fxVaultAbi,
    functionName: "depositFunds",
    args: [
      tokens[intent.srcAsset as keyof typeof tokens] as `0x${string}`,
      amount,
      intent.recipient,
      BigInt(Date.now() / 1000 + intent.deadlineMinutes * 60),
      intent.riskProfile === "conservative" ? 0 : intent.riskProfile === "aggressive" ? 2 : 1,
    ],
    account,
  });

  // 3) executeRoute (placeholder; assumes agent handles swaps off-chain)
  await walletClient.writeContract({
    address: fxVaultAddress as `0x${string}`,
    abi: fxVaultAbi,
    functionName: "executeRoute",
    args: [intentId],
    account,
  });

  // 4) payout; for demo, just re-use estimatedOut and KRWQ token
  await walletClient.writeContract({
    address: fxVaultAddress as `0x${string}`,
    abi: fxVaultAbi,
    functionName: "withdrawAndPayout",
    args: [intentId, tokens.KRWQ as `0x${string}`, route.estimatedOut],
    account,
  });

  return intentId;
}

