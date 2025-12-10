import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TransactionTimeline } from '@/components/dashboard/TransactionTimeline';
import { generateTimelineEvents } from '@/hooks/useAgent';
import { TrendingUp, DollarSign, Clock, CheckCircle2, Activity, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const [activeTransaction] = useState({
    id: 'tx-001',
    amount: 500,
    sourceAsset: 'USDC',
    targetAsset: 'KRWQ',
    status: 'yield_deposited',
    yieldEarned: 0.15,
    estimatedOutput: 675000,
    recipient: '0x742d...3f1d',
  });
  
  const timelineEvents = generateTimelineEvents(activeTransaction.status);
  
  const stats = [
    {
      title: 'Total Sent',
      value: '$2,450',
      change: '+12.5%',
      icon: <DollarSign className="h-4 w-4" />,
      positive: true,
    },
    {
      title: 'Yield Earned',
      value: '$18.42',
      change: '+$3.20 this month',
      icon: <TrendingUp className="h-4 w-4" />,
      positive: true,
    },
    {
      title: 'Avg Transit Time',
      value: '32 min',
      change: '-8 min faster',
      icon: <Clock className="h-4 w-4" />,
      positive: true,
    },
    {
      title: 'Completed',
      value: '12',
      change: 'transactions',
      icon: <CheckCircle2 className="h-4 w-4" />,
      positive: true,
    },
  ];
  
  const recentTransactions = [
    { id: 'tx-001', amount: 500, asset: 'USDC→KRWQ', status: 'active', yield: '+$0.15' },
    { id: 'tx-002', amount: 250, asset: 'FRAX→KRWQ', status: 'completed', yield: '+$0.08' },
    { id: 'tx-003', amount: 1000, asset: 'USDC→KRWQ', status: 'completed', yield: '+$0.45' },
    { id: 'tx-004', amount: 700, asset: 'USDC→KRWQ', status: 'completed', yield: '+$0.22' },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">Dashboard</h1>
            <p className="text-muted-foreground">Track your transfers and earnings</p>
          </div>
          <Link to="/send">
            <Button variant="hero" className="gap-2">
              <ArrowUpRight className="h-4 w-4" />
              New Transfer
            </Button>
          </Link>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} variant="gradient">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{stat.title}</span>
                  <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className={`text-xs ${stat.positive ? 'text-success' : 'text-destructive'}`}>
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Transaction */}
          <div className="lg:col-span-2">
            <Card variant="glow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary animate-pulse" />
                      Active Transfer
                    </CardTitle>
                    <CardDescription>Real-time transaction progress</CardDescription>
                  </div>
                  <Badge variant="success">In Progress</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Amount</div>
                    <div className="font-semibold">{activeTransaction.amount} USDC</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Output</div>
                    <div className="font-semibold">~{activeTransaction.estimatedOutput.toLocaleString()} KRWQ</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Yield Earned</div>
                    <div className="font-semibold text-success">+${activeTransaction.yieldEarned}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Recipient</div>
                    <div className="font-mono text-sm">{activeTransaction.recipient}</div>
                  </div>
                </div>
                
                <TransactionTimeline events={timelineEvents} />
              </CardContent>
            </Card>
          </div>
          
          {/* Recent Transactions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Transfers</CardTitle>
                <CardDescription>Your transaction history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTransactions.map((tx) => (
                    <div 
                      key={tx.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors"
                    >
                      <div>
                        <div className="font-medium">${tx.amount}</div>
                        <div className="text-xs text-muted-foreground">{tx.asset}</div>
                      </div>
                      <div className="text-right">
                        <Badge variant={tx.status === 'active' ? 'success' : 'secondary'}>
                          {tx.status}
                        </Badge>
                        <div className="text-xs text-success mt-1">{tx.yield}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Yield Summary */}
            <Card className="mt-4" variant="gradient">
              <CardHeader>
                <CardTitle className="text-lg">Yield Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text mb-2">$18.42</div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Total yield earned from 12 transactions
                  </p>
                  <div className="text-xs text-muted-foreground">
                    Avg 5.8% APY • Powered by Frax
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
