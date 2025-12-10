import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Layout } from '@/components/layout/Layout';
import { 
  ArrowRight, 
  TrendingUp, 
  Shield, 
  Zap, 
  Globe,
  Coins,
  Bot,
  ChevronRight
} from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: 'Global Transfers',
      description: 'Send money anywhere using KRWQ digital currency with optimal FX routes.',
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: 'Earn While You Send',
      description: 'Your funds earn yield in DeFi pools during transit. Free money.',
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Risk-Aware Hedging',
      description: 'AI monitors volatility and protects your transfer with smart hedging.',
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: 'AI-Powered Agent',
      description: 'Natural language interface. Just tell the agent what you want.',
    },
  ];
  
  const stats = [
    { value: '5.8%', label: 'Avg Yield APY' },
    { value: '<1min', label: 'Setup Time' },
    { value: '$0.50', label: 'Avg Fee' },
    { value: '24/7', label: 'AI Agent' },
  ];
  
  const sponsors = [
    { name: 'IQAI', icon: '🤖', role: 'Agent Platform' },
    { name: 'Frax Finance', icon: '🔷', role: 'DeFi Protocol' },
    { name: 'KRWQ', icon: '🇰🇷', role: 'Digital KRW' },
    { name: 'Fraxtal L2', icon: '⚡', role: 'Blockchain' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="glow" className="mb-6">
              🏆 Agent Arena Hackathon Entry
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Send Money Globally.{' '}
              <span className="gradient-text">Earn Yield</span>{' '}
              While It Moves.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              FX-Sage is an autonomous AI agent that optimizes cross-border payments 
              using KRWQ and Frax, earning yield in DeFi while your money is in transit.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/send">
                <Button variant="hero" size="xl" className="gap-2">
                  <Zap className="h-5 w-5" />
                  Start Sending
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="xl">
                  View Demo Dashboard
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <Card key={i} variant="glass" className="text-center p-4">
                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligent Cross-Border Payments
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI agent handles everything from routing to yield optimization, 
              so you can focus on what matters.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <Card 
                key={i} 
                variant="gradient" 
                className="group hover:border-primary/30 transition-all duration-300"
              >
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Flow Diagram */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">The Flow</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Money's Journey
            </h2>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-4 max-w-4xl mx-auto">
            {[
              { icon: '💵', label: 'USDC' },
              { icon: <ChevronRight className="h-5 w-5 text-primary" />, label: '' },
              { icon: '🔷', label: 'FRAX' },
              { icon: <ChevronRight className="h-5 w-5 text-primary" />, label: '' },
              { icon: '📈', label: 'Yield Pool' },
              { icon: <ChevronRight className="h-5 w-5 text-primary" />, label: '' },
              { icon: '🇰🇷', label: 'KRWQ' },
              { icon: <ChevronRight className="h-5 w-5 text-primary" />, label: '' },
              { icon: '✅', label: 'Recipient' },
            ].map((step, i) => (
              <div key={i} className="flex items-center">
                {typeof step.icon === 'string' ? (
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center text-2xl mb-2">
                      {step.icon}
                    </div>
                    <span className="text-xs text-muted-foreground">{step.label}</span>
                  </div>
                ) : (
                  step.icon
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20">
              <Coins className="h-4 w-4 text-success" />
              <span className="text-sm text-success">Earning 5.8% APY while in transit</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Sponsors */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Built With</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Powered by Leading Protocols
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {sponsors.map((sponsor, i) => (
              <Card key={i} variant="glass" className="text-center p-6 group hover:border-primary/30 transition-all">
                <div className="text-4xl mb-3">{sponsor.icon}</div>
                <h3 className="font-semibold mb-1">{sponsor.name}</h3>
                <p className="text-xs text-muted-foreground">{sponsor.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card variant="glow" className="max-w-3xl mx-auto p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Send Smarter?
              </h2>
              <p className="text-muted-foreground mb-6">
                Experience the future of cross-border payments with AI-powered yield optimization.
              </p>
              <Link to="/send">
                <Button variant="hero" size="lg" className="gap-2">
                  Launch App
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default LandingPage;
