import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SendForm } from '@/components/send/SendForm';
import { ChatPanel } from '@/components/chat/ChatPanel';
import { RoutePreview } from '@/components/send/RoutePreview';
import { useAgent, calculateRoute } from '@/hooks/useAgent';
import { useWallet } from '@/hooks/useWallet';
import { Button } from '@/components/ui/button';
import { MessageSquare, X } from 'lucide-react';
import { PaymentIntent } from '@/types';

const SendPage = () => {
  const { messages, isLoading, sendMessage, currentIntent, setCurrentIntent } = useAgent();
  const { isConnected, connect, isConnecting } = useWallet();
  const [chatOpen, setChatOpen] = useState(false);
  const [formIntent, setFormIntent] = useState<Partial<PaymentIntent>>({
    amount: 100,
    sourceAsset: 'USDC',
    targetAsset: 'KRWQ',
    riskProfile: 'balanced',
    deadline: 60,
    recipientAddress: '',
  });
  
  const activeIntent = currentIntent || formIntent;
  const route = activeIntent.amount && activeIntent.sourceAsset && activeIntent.riskProfile
    ? calculateRoute(
        activeIntent.sourceAsset,
        activeIntent.targetAsset || 'KRWQ',
        activeIntent.amount,
        activeIntent.riskProfile
      )
    : null;

  return (
    <Layout showFooter={false}>
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
        {/* Main Content */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Send Money</h1>
              <p className="text-muted-foreground">
                Transfer funds globally with yield optimization. Or chat with the AI agent.
              </p>
            </div>
            
            {!isConnected ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔗</div>
                <h2 className="text-xl font-semibold mb-2">Connect Your Wallet</h2>
                <p className="text-muted-foreground mb-6">
                  Connect to Fraxtal L2 to start sending money
                </p>
                <Button variant="hero" size="lg" onClick={connect} disabled={isConnecting}>
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </Button>
              </div>
            ) : (
              <>
                <SendForm 
                  intent={formIntent}
                  setIntent={setFormIntent}
                />
                
                {route && (
                  <div className="mt-8">
                    <RoutePreview route={route} amount={activeIntent.amount || 0} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        
        {/* Chat Panel - Desktop */}
        <div className="hidden lg:flex w-[400px] border-l border-border flex-col bg-card/50">
          <ChatPanel 
            messages={messages}
            isLoading={isLoading}
            onSendMessage={sendMessage}
          />
        </div>
        
        {/* Chat Panel - Mobile Toggle */}
        <div className="lg:hidden">
          <Button
            variant="hero"
            size="icon"
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl z-50"
            onClick={() => setChatOpen(true)}
          >
            <MessageSquare className="h-6 w-6" />
          </Button>
          
          {chatOpen && (
            <div className="fixed inset-0 z-50 bg-background flex flex-col animate-slide-up">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-semibold">Chat with FX-Sage</h2>
                <Button variant="ghost" size="icon" onClick={() => setChatOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <ChatPanel 
                messages={messages}
                isLoading={isLoading}
                onSendMessage={sendMessage}
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SendPage;
