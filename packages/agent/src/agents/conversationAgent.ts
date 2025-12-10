import { z } from "zod";
import { PaymentIntent, RiskProfile } from "../types";

const intentSchema = z.object({
  amount: z.number().positive(),
  srcAsset: z.string().toUpperCase(),
  dstAsset: z.string().toUpperCase(),
  recipient: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  deadlineMinutes: z.number().positive(),
  riskProfile: z.enum(["conservative", "balanced", "aggressive"]),
});

export function parseIntentFromText(message: string): PaymentIntent {
  const lower = message.toLowerCase();
  const amountMatch = message.match(/(\d+(\.\d+)?)/);
  const amount = amountMatch ? Number(amountMatch[1]) : 0;

  const srcAsset = lower.includes("frax") ? "FRAX" : "USDC";
  const dstAsset = "KRWQ";
  const riskProfile: RiskProfile = lower.includes("low") || lower.includes("conservative")
    ? "conservative"
    : lower.includes("high") || lower.includes("aggressive")
    ? "aggressive"
    : "balanced";

  const recipientMatch = message.match(/0x[a-fA-F0-9]{40}/);
  const recipient = (recipientMatch?.[0] || "0x0000000000000000000000000000000000000000") as `0x${string}`;

  const deadlineMinutes = lower.includes("quick") ? 30 : 60;

  const parsed = intentSchema.safeParse({
    amount,
    srcAsset,
    dstAsset,
    recipient,
    deadlineMinutes,
    riskProfile,
  });

  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => i.message).join(", ");
    throw new Error(`Invalid intent: ${issues}`);
  }

  return parsed.data;
}

