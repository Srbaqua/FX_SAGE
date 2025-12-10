import { Zap } from 'lucide-react';

export const Footer = () => {
  const sponsors = [
    { name: 'IQAI', label: '🤖' },
    { name: 'Frax', label: '🔷' },
    { name: 'KRWQ', label: '🇰🇷' },
    { name: 'Agent Arena', label: '🏆' },
  ];
  
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">
              <span className="gradient-text">FX</span>
              <span className="text-foreground">-Sage</span>
            </span>
          </div>
          
          {/* Sponsors */}
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground">Powered by:</span>
            <div className="flex items-center gap-4">
              {sponsors.map(sponsor => (
                <div 
                  key={sponsor.name}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>{sponsor.label}</span>
                  <span>{sponsor.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2024 FX-Sage • Agent Arena Hackathon
          </p>
        </div>
      </div>
    </footer>
  );
};
