import express from "express";
import cors from "cors";
import { parseIntentFromText } from "./agents/conversationAgent";
import { findRoute } from "./agents/fxRouterAgent";
import { executePayment } from "./agents/executionAgent";
import { PaymentIntent } from "./types";
import { config as dotenvConfig } from "dotenv";

dotenvConfig();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body as { message: string };
    const intent = parseIntentFromText(message);
    const route = findRoute(intent);
    res.json({
      intent,
      route,
      reply: `Parsed intent to send ${intent.amount} ${intent.srcAsset} → ${intent.dstAsset} with ${intent.riskProfile} risk. Estimated APY ${route.estimatedAPY}%.`,
    });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

app.post("/api/paymentIntent", async (req, res) => {
  try {
    const intent = req.body as PaymentIntent;
    const route = findRoute(intent);
    const intentId = await executePayment(intent, route);
    res.json({ intentId, route });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`FX-Sage agent listening on :${port}`);
});

