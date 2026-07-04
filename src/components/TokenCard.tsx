import { ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';

interface TokenCardProps {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  onClaim: (id: string, title: string) => Promise<void>;
  isLoading?: boolean;
}

export function TokenCard({ id, title, description, icon, onClaim, isLoading }: TokenCardProps) {
  const [claimed, setClaimed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClaim = async () => {
    if (claimed || isLoading) return;
    await onClaim(id, title);
    setClaimed(true);
    
    // Reset the success state after 3 seconds so she can claim it again later if it's a reusable token type
    // If they are single-use, the parent component will re-render or remove it.
    setTimeout(() => {
      setClaimed(false);
    }, 3000);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClaim}
      className={cn(
        "relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ease-out cursor-pointer group",
        "bg-white dark:bg-slate-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.2)]",
        "border border-slate-100 dark:border-slate-700 hover:-translate-y-1",
        claimed && "pointer-events-none bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
        isLoading && "opacity-70 pointer-events-none"
      )}
    >
      {/* Background Gradient Blob */}
      <div 
        className={cn(
          "absolute -right-8 -top-8 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity duration-500",
          isHovered ? "opacity-40 bg-indigo-400" : "bg-slate-300 dark:bg-slate-600"
        )} 
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className={cn(
            "p-3 rounded-xl transition-colors duration-300",
            claimed 
              ? "bg-green-100 text-green-600 dark:bg-green-800/50 dark:text-green-400" 
              : "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50"
          )}>
            {claimed ? <CheckCircle2 className="w-6 h-6 animate-pop" /> : icon}
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-100">
          {title}
        </h3>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm flex-grow">
          {description}
        </p>

        <div className="mt-6">
          <button 
            disabled={claimed || isLoading}
            className={cn(
              "w-full py-2.5 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2",
              claimed 
                ? "bg-green-500 text-white shadow-lg shadow-green-500/30"
                : "bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/30",
              isLoading && "animate-pulse"
            )}
          >
            {isLoading ? (
              "Redeeming..."
            ) : claimed ? (
              "Claimed!"
            ) : (
              "Redeem Token"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
