import { useState, useCallback } from 'react';
import { ChatMessage, PaymentIntent, FXRoute, TimelineEvent } from '@/types';

// Simulated AI responses for demo purposes
const simulateAgentResponse = async (userMessage: string): Promise<{
  response: string;
  toolCalls?: { name: string; args: Record<string, unknown>; result: string }[];
  intent?: Partial<PaymentIntent>;
}> => {
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
  
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('send') && (lowerMessage.includes('usdc') || lowerMessage.includes('frax'))) {
    const amountMatch = userMessage.match(/(\d+)/);
    const amount = amountMatch ? parseInt(amountMatch[1]) : 100;
    
    const riskProfile = lowerMessage.includes('low') || lowerMessage.includes('conservative') 
      ? 'conservative' 
      : lowerMessage.includes('aggressive') || lowerMessage.includes('high')
        ? 'aggressive'
        : 'balanced';
    
    const addressMatch = userMessage.match(/0x[a-fA-F0-9]{40}/);
    const recipientAddress = addressMatch ? addressMatch[0] : '0x742d35Cc6634C0532925a3b844Bc9e7595f...';
    
    return {
      response: `I'll help you send ${amount} ${lowerMessage.includes('frax') ? 'FRAX' : 'USDC'} to Korea in KRWQ with a ${riskProfile} risk profile.\n\n**Optimal Route Found:**\n1. Swap to FRAX (if needed)\n2. Deposit into sfrxUSD vault (${riskProfile === 'conservative' ? '4.2' : riskProfile === 'aggressive' ? '12.3' : '5.8'}% APY)\n3. After ~30min, withdraw and swap to KRWQ\n4. Release to recipient\n\n**Estimated yield during transit:** ~₩${(amount * 0.002).toFixed(2)} worth\n\nShall I proceed with this transaction?`,
      toolCalls: [
        { name: 'parsePaymentIntent', args: { message: userMessage }, result: 'Intent parsed successfully' },
        { name: 'getQuotes', args: { src: 'USDC', dst: 'KRWQ' }, result: 'Found 3 routes' },
        { name: 'choosePool', args: { risk: riskProfile }, result: 'Selected sfrxUSD vault' },
      ],
      intent: {
        amount,
        sourceAsset: lowerMessage.includes('frax') ? 'FRAX' : 'USDC',
        targetAsset: 'KRWQ',
        recipientAddress,
        riskProfile,
        deadline: 60,
      }
    };
  }
  
  if (lowerMessage.includes('yes') || lowerMessage.includes('proceed') || lowerMessage.includes('confirm')) {
    return {
      response: "Executing transaction... Please confirm in your wallet.\n\n✅ Deposit received\n⏳ Swapping to FRAX...\n\nI'll monitor the yield pool and notify you when the transfer is complete.",
      toolCalls: [
        { name: 'executeDeposit', args: { vault: 'FXVault' }, result: 'Tx: 0x8f3...pending' },
      ],
    };
  }
  
  if (lowerMessage.includes('status') || lowerMessage.includes('progress')) {
    return {
      response: "**Current Transaction Status:**\n\n✅ Deposit confirmed (2 mins ago)\n✅ Swapped USDC → FRAX\n✅ Deposited into sfrxUSD vault\n⏳ Earning yield (current: +$0.12)\n⌛ Scheduled withdrawal in ~25 mins\n\nEverything is on track!",
    };
  }
  
  return {
    response: "I'm FX-Sage, your AI agent for cross-border payments. I can help you:\n\n• Send money globally using KRWQ\n• Earn yield while your payment is in transit\n• Optimize FX routes for minimal fees\n\nTry saying: \"Send 500 USDC to 0x... in KRWQ, low risk\"",
  };
};

export const useAgent = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to FX-Sage! 🌍 I'm your AI agent for global remittances with yield optimization.\n\nI can help you send money cross-border while earning yield during transit. Just tell me what you'd like to send, where, and your risk preference.\n\n**Example:** \"Send 500 USDC to 0x742d35Cc... in KRWQ, balanced risk\"",
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentIntent, setCurrentIntent] = useState<Partial<PaymentIntent> | null>(null);
  
  const sendMessage = useCallback(async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
      const { response, toolCalls, intent } = await simulateAgentResponse(content);
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        toolCalls,
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      
      if (intent) {
        setCurrentIntent(prev => ({ ...prev, ...intent }));
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  return {
    messages,
    isLoading,
    sendMessage,
    currentIntent,
    setCurrentIntent,
  };
};

// Simulated route calculation
export const calculateRoute = (
  sourceAsset: string,
  targetAsset: string,
  amount: number,
  riskProfile: 'conservative' | 'balanced' | 'aggressive'
): FXRoute => {
  const poolAPY = riskProfile === 'conservative' ? 4.2 : riskProfile === 'aggressive' ? 12.3 : 5.8;
  const poolName = riskProfile === 'conservative' 
    ? 'Frax/USDC Curve' 
    : riskProfile === 'aggressive' 
      ? 'FRAX/KRWQ Pool' 
      : 'sfrxUSD Vault';
  
  return {
    steps: [
      { action: 'swap', tokenIn: sourceAsset, tokenOut: 'FRAX', protocol: 'Fraxswap', estimatedOut: amount * 0.998 },
      { action: 'deposit', tokenIn: 'FRAX', tokenOut: 'sfrxUSD', protocol: 'Frax', estimatedOut: amount * 0.998 },
      { action: 'withdraw', tokenIn: 'sfrxUSD', tokenOut: 'FRAX', protocol: 'Frax', estimatedOut: amount * 1.002 },
      { action: 'swap', tokenIn: 'FRAX', tokenOut: 'KRWQ', protocol: 'Curve', estimatedOut: amount * 1350 },
    ],
    estimatedOutput: amount * 1350,
    estimatedOut: amount * 1350,
    estimatedSlippage: 0.3,
    slippage: 0.003,
    estimatedAPY: poolAPY,
    estimatedYield: amount * 0.002,
    totalFees: amount * 0.003,
    poolAPY: poolAPY,
    yieldPool: poolName,
  };
};

// Simulated timeline events
export const generateTimelineEvents = (status: string): TimelineEvent[] => {
  const now = new Date();
  const events: TimelineEvent[] = [
    {
      id: '1',
      title: 'Deposit Received',
      description: 'Funds deposited into FXVault contract',
      timestamp: new Date(now.getTime() - 5 * 60000),
      status: 'completed',
      icon: '📥',
    },
    {
      id: '2',
      title: 'Swapped to FRAX',
      description: 'USDC → FRAX via Fraxswap',
      timestamp: new Date(now.getTime() - 4 * 60000),
      status: 'completed',
      icon: '🔄',
    },
    {
      id: '3',
      title: 'Deposited into Yield Pool',
      description: 'FRAX → sfrxUSD vault (5.8% APY)',
      timestamp: new Date(now.getTime() - 3 * 60000),
      status: 'completed',
      icon: '📈',
    },
    {
      id: '4',
      title: 'Earning Yield',
      description: 'Current yield: +$0.15 (~0.03%)',
      timestamp: now,
      status: 'active',
      icon: '💰',
    },
    {
      id: '5',
      title: 'Withdraw & Swap to KRWQ',
      description: 'Scheduled in ~25 minutes',
      timestamp: new Date(now.getTime() + 25 * 60000),
      status: 'pending',
      icon: '🔃',
    },
    {
      id: '6',
      title: 'Release to Recipient',
      description: 'Final KRWQ payout',
      timestamp: new Date(now.getTime() + 30 * 60000),
      status: 'pending',
      icon: '✅',
    },
  ];
  
  return events;
};
