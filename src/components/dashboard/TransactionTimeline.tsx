import { TimelineEvent } from '@/types';
import { CheckCircle2, Circle, Clock, Loader2 } from 'lucide-react';

interface TransactionTimelineProps {
  events: TimelineEvent[];
}

export const TransactionTimeline = ({ events }: TransactionTimelineProps) => {
  const getStatusIcon = (status: TimelineEvent['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case 'active':
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />;
      case 'pending':
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };
  
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    
    if (diff < 0) {
      const mins = Math.abs(Math.floor(diff / 60000));
      return `${mins}m ago`;
    } else {
      const mins = Math.floor(diff / 60000);
      return `in ${mins}m`;
    }
  };

  return (
    <div className="relative">
      {events.map((event, i) => (
        <div key={event.id} className="flex gap-4 pb-6 last:pb-0">
          {/* Timeline Line */}
          <div className="relative flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              event.status === 'completed' 
                ? 'bg-success/20' 
                : event.status === 'active'
                  ? 'bg-primary/20'
                  : 'bg-muted'
            }`}>
              {getStatusIcon(event.status)}
            </div>
            {i < events.length - 1 && (
              <div className={`w-0.5 flex-1 my-2 ${
                event.status === 'completed' ? 'bg-success/50' : 'bg-border'
              }`} />
            )}
          </div>
          
          {/* Content */}
          <div className="flex-1 pb-2">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{event.icon}</span>
                  <h4 className={`font-semibold ${
                    event.status === 'pending' ? 'text-muted-foreground' : ''
                  }`}>
                    {event.title}
                  </h4>
                </div>
                <p className={`text-sm mt-0.5 ${
                  event.status === 'pending' ? 'text-muted-foreground/70' : 'text-muted-foreground'
                }`}>
                  {event.description}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {formatTime(event.timestamp)}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
