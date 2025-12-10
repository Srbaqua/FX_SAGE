import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are FX-Sage, an AI-powered remittance and yield optimization agent. You help users send money globally while earning yield during transit.

Your capabilities:
1. Parse payment intents from natural language (amount, source asset, target asset, recipient, risk profile, deadline)
2. Explain FX routes and yield strategies
3. Provide guidance on risk profiles (Conservative, Balanced, Aggressive)

When users describe a payment intent, extract and confirm:
- Amount and source currency (e.g., "100 USDC")
- Target currency (default: KRWQ for Korean won)
- Recipient address (if provided)
- Risk profile (Conservative = stable pools/shorter hold, Balanced = moderate, Aggressive = higher yield/longer hold)
- Settlement time preference

Always be helpful, concise, and explain how yield is earned during transit through Frax/Curve pools on Fraxtal L2.

Example responses:
- "I'll send 500 USDC to 0x... as KRWQ with balanced risk" → Parse: {amount: 500, sourceAsset: "USDC", targetAsset: "KRWQ", riskProfile: "balanced"}
- For route questions, explain: deposits → swap to FRAX → yield pool → withdraw → swap to KRWQ → payout`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Received messages:", messages.length);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
