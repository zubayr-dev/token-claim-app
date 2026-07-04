import { useState } from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, Zap } from 'lucide-react';

interface EmergencyButtonProps {
  onTrigger: () => Promise<void>;
  isLoading?: boolean;
}

export function EmergencyButton({ onTrigger, isLoading }: EmergencyButtonProps) {
  const [triggered, setTriggered] = useState(false);

  const handleClick = async () => {
    if (triggered || isLoading) return;
    await onTrigger();
    setTriggered(true);
    
    setTimeout(() => {
      setTriggered(false);
    }, 5000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <button
        onClick={handleClick}
        disabled={triggered || isLoading}
        className={cn(
          "relative w-full group overflow-hidden rounded-2xl p-1 transition-all duration-300",
          "focus:outline-none focus:ring-4 focus:ring-red-500/50"
        )}
      >
        {/* Animated border gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-rose-500 to-red-500 animate-[bg-position_2s_linear_infinite] bg-[length:200%_auto]" />
        
        {/* Inner button content */}
        <div className={cn(
          "relative flex items-center justify-center gap-3 w-full h-full bg-white dark:bg-slate-900 rounded-xl px-6 py-5 transition-all duration-300",
          "group-hover:bg-red-50 dark:group-hover:bg-red-950/30",
          (triggered || isLoading) && "bg-red-50 dark:bg-red-900/40"
        )}>
          {triggered ? (
            <Zap className="w-8 h-8 text-rose-500 animate-pulse" />
          ) : (
            <AlertCircle className={cn(
              "w-8 h-8 text-red-500 transition-transform duration-300",
              "group-hover:scale-110 group-hover:rotate-12"
            )} />
          )}
          
          <span className={cn(
            "text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-rose-500",
            (triggered || isLoading) && "animate-pulse"
          )}>
            {isLoading 
              ? "SENDING ALERT..." 
              : triggered 
                ? "HE IS ON THE WAY!" 
                : "EMERGENCY: BRING SNACKS NOW"}
          </span>
        </div>
      </button>
    </div>
  );
}
