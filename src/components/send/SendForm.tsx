import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SUPPORTED_TOKENS, PaymentIntent } from '@/types';
import { ArrowDown, Shield, Zap, TrendingUp } from 'lucide-react';

interface SendFormProps {
  intent: Partial<PaymentIntent>;
  setIntent: (intent: Partial<PaymentIntent>) => void;
}

export const SendForm = ({ intent, setIntent }: SendFormProps) => {
  const riskProfiles = [
    { 
      value: 'conservative' as const, 
      label: 'Conservative', 
      icon: <Shield className="h-4 w-4" />,
      description: 'Lower yield, minimal risk',
      apy: '4.2%',
    },
    { 
      value: 'balanced' as const, 
      label: 'Balanced', 
      icon: <Zap className="h-4 w-4" />,
      description: 'Optimal risk/reward',
      apy: '5.8%',
    },
    { 
      value: 'aggressive' as const, 
      label: 'Aggressive', 
      icon: <TrendingUp className="h-4 w-4" />,
      description: 'Higher yield potential',
      apy: '12.3%',
    },
  ];

  return (
    <Card variant="gradient" className="overflow-hidden">
      <CardHeader className="border-b border-border/50">
        <CardTitle>Transfer Details</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Source Amount */}
        <div className="space-y-2">
          <Label>You Send</Label>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                variant="glow"
                inputSize="lg"
                type="number"
                value={intent.amount || ''}
                onChange={(e) => setIntent({ ...intent, amount: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                className="text-2xl font-semibold"
              />
            </div>
            <select
              value={intent.sourceAsset || 'USDC'}
              onChange={(e) => setIntent({ ...intent, sourceAsset: e.target.value })}
              className="h-12 px-4 rounded-lg border border-border bg-card text-foreground font-medium"
            >
              {SUPPORTED_TOKENS.filter(t => ['USDC', 'FRAX'].includes(t.symbol)).map(token => (
                <option key={token.symbol} value={token.symbol}>
                  {token.icon} {token.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Arrow */}
        <div className="flex justify-center">
          <div className="p-2 rounded-full bg-primary/10 border border-primary/20">
            <ArrowDown className="h-5 w-5 text-primary" />
          </div>
        </div>
        
        {/* Destination */}
        <div className="space-y-2">
          <Label>Recipient Gets</Label>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                variant="glow"
                inputSize="lg"
                value={intent.amount ? `~${(intent.amount * 1350).toLocaleString()}` : ''}
                disabled
                placeholder="0.00"
                className="text-2xl font-semibold"
              />
            </div>
            <div className="h-12 px-4 rounded-lg border border-border bg-card flex items-center gap-2 font-medium">
              🇰🇷 KRWQ
            </div>
          </div>
        </div>
        
        {/* Recipient Address */}
        <div className="space-y-2">
          <Label>Recipient Address</Label>
          <Input
            variant="glow"
            value={intent.recipientAddress || ''}
            onChange={(e) => setIntent({ ...intent, recipientAddress: e.target.value })}
            placeholder="0x..."
            className="font-mono"
          />
        </div>
        
        {/* Risk Profile */}
        <div className="space-y-3">
          <Label>Risk Profile</Label>
          <div className="grid grid-cols-3 gap-3">
            {riskProfiles.map((profile) => (
              <button
                key={profile.value}
                type="button"
                onClick={() => setIntent({ ...intent, riskProfile: profile.value })}
                className={`p-3 rounded-lg border text-left transition-all ${
                  intent.riskProfile === profile.value
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className={`${intent.riskProfile === profile.value ? 'text-primary' : 'text-muted-foreground'}`}>
                    {profile.icon}
                  </div>
                  <span className="font-medium text-sm">{profile.label}</span>
                </div>
                <div className="text-xs text-muted-foreground mb-1">{profile.description}</div>
                <Badge variant={intent.riskProfile === profile.value ? 'success' : 'secondary'} className="text-xs">
                  {profile.apy} APY
                </Badge>
              </button>
            ))}
          </div>
        </div>
        
        {/* Deadline */}
        <div className="space-y-2">
          <Label>Settlement Time</Label>
          <div className="flex gap-2">
            {[30, 60, 120].map((mins) => (
              <Button
                key={mins}
                type="button"
                variant={intent.deadline === mins ? 'default' : 'outline'}
                size="sm"
                onClick={() => setIntent({ ...intent, deadline: mins })}
              >
                {mins} min
              </Button>
            ))}
          </div>
        </div>
        
        {/* Submit */}
        <Button variant="hero" size="xl" className="w-full">
          Review Transfer
        </Button>
      </CardContent>
    </Card>
  );
};
