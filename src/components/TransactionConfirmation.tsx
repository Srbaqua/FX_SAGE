import { useState } from 'react';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Loader2, ExternalLink, AlertCircle } from 'lucide-react';
import { FXRoute } from '@/types';

interface TransactionConfirmationProps {
  amount: number;
  sourceAsset: string;
  targetAsset: string;
  recipientAddress: string;
  route: FXRoute;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const TransactionConfirmation = ({
  amount,
  sourceAsset,
  targetAsset,
  recipientAddress,
  route,
  onSuccess,
  onCancel,
}: TransactionConfirmationProps) => {
  const { address } = useAccount();
  const [step, setStep] = useState<'confirm' | 'pending' | 'success' | 'error'>('confirm');
  
  const { sendTransaction, data: hash, isPending, error } = useSendTransaction();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleConfirm = async () => {
    if (!address || !recipientAddress) return;
    
    setStep('pending');
    
    try {
      // For demo: send a small amount of ETH as the "deposit" transaction
      // In production, this would call the FXVault contract
      sendTransaction({
        to: recipientAddress as `0x${string}`,
        value: parseEther('0.0001'), // Demo amount
      });
    } catch (err) {
      console.error('Transaction error:', err);
      setStep('error');
    }
  };

  // Update step based on transaction state
  if (isSuccess && step === 'pending') {
    setStep('success');
    onSuccess?.();
  }

  if (error && step === 'pending') {
    setStep('error');
  }

  return (
    <Card variant="gradient" className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {step === 'confirm' && 'Confirm Transaction'}
          {step === 'pending' && (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Processing...
            </>
          )}
          {step === 'success' && (
            <>
              <Check className="h-5 w-5 text-green-500" />
              Transaction Successful
            </>
          )}
          {step === 'error' && (
            <>
              <AlertCircle className="h-5 w-5 text-destructive" />
              Transaction Failed
            </>
          )}
        </CardTitle>
        <CardDescription>
          {step === 'confirm' && 'Review and confirm your remittance'}
          {step === 'pending' && 'Please confirm in your wallet'}
          {step === 'success' && 'Your funds are now being routed'}
          {step === 'error' && (error?.message || 'Something went wrong')}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Sending</p>
            <p className="font-semibold text-lg">{amount} {sourceAsset}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Receiving (est.)</p>
            <p className="font-semibold text-lg">
              {route.estimatedOut.toLocaleString(undefined, { maximumFractionDigits: 0 })} {targetAsset}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Recipient</p>
            <p className="font-mono text-xs truncate">{recipientAddress || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Est. Yield</p>
            <Badge variant="success">${route.estimatedYield.toFixed(2)}</Badge>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Network Fee</span>
            <span>~$0.05</span>
          </div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Protocol Fee</span>
            <span>${route.totalFees.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Slippage</span>
            <span>{(route.slippage * 100).toFixed(2)}%</span>
          </div>
        </div>

        {hash && (
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
            <a
              href={`https://fraxscan.com/tx/${hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
            >
              {hash.slice(0, 20)}...{hash.slice(-10)}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        {step === 'confirm' && (
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button 
              variant="hero" 
              onClick={handleConfirm} 
              disabled={isPending || !recipientAddress}
              className="flex-1"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Confirming...
                </>
              ) : (
                'Confirm & Send'
              )}
            </Button>
          </div>
        )}

        {step === 'pending' && isConfirming && (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {step === 'success' && (
          <Button variant="outline" className="w-full" onClick={onCancel}>
            Done
          </Button>
        )}

        {step === 'error' && (
          <div className="flex gap-3">
            <Button variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button variant="hero" onClick={handleConfirm} className="flex-1">
              Try Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
