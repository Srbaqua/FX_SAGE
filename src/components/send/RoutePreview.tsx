import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FXRoute } from '@/types';
import { ArrowRight, TrendingUp, Percent, Clock } from 'lucide-react';

interface RoutePreviewProps {
  route: FXRoute;
  amount: number;
}

export const RoutePreview = ({ route, amount }: RoutePreviewProps) => {
  const estimatedYield = amount * (route.estimatedAPY / 100) * (1 / 8760); // Hourly yield for demo
  
  return (
    <Card variant="glow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Optimal Route</CardTitle>
          <Badge variant="success">Best Rate</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Route Steps */}
        <div className="flex items-center justify-between overflow-x-auto pb-2">
          {route.steps.map((step, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-lg mb-1">
                  {step.tokenIn === 'USDC' ? '💵' : 
                   step.tokenIn === 'FRAX' ? '🔷' : 
                   step.tokenIn === 'sfrxUSD' ? '📈' : '🔄'}
                </div>
                <span className="text-xs font-medium">{step.tokenIn}</span>
                <span className="text-[10px] text-muted-foreground">{step.protocol}</span>
              </div>
              {i < route.steps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-primary mx-2 flex-shrink-0" />
              )}
            </div>
          ))}
          <ArrowRight className="h-4 w-4 text-primary mx-2 flex-shrink-0" />
          <div className="flex flex-col items-center min-w-[60px]">
            <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center text-lg mb-1">
              🇰🇷
            </div>
            <span className="text-xs font-medium">KRWQ</span>
            <span className="text-[10px] text-success">Final</span>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/50">
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-xs text-muted-foreground">Est. Yield</span>
            </div>
            <div className="font-semibold text-success">+${estimatedYield.toFixed(3)}</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Percent className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Slippage</span>
            </div>
            <div className="font-semibold">{route.estimatedSlippage}%</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Pool APY</span>
            </div>
            <div className="font-semibold text-primary">{route.estimatedAPY}%</div>
          </div>
        </div>
        
        {/* Pool Info */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div>
            <div className="text-sm font-medium">{route.yieldPool}</div>
            <div className="text-xs text-muted-foreground">Yield pool while in transit</div>
          </div>
          <Badge variant="glow">{route.estimatedAPY}% APY</Badge>
        </div>
        
        {/* Output */}
        <div className="text-center pt-4 border-t border-border/50">
          <div className="text-sm text-muted-foreground mb-1">Recipient will receive approximately</div>
          <div className="text-2xl font-bold gradient-text">
            ₩{route.estimatedOutput.toLocaleString()} KRWQ
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Final amount may vary based on market conditions
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
