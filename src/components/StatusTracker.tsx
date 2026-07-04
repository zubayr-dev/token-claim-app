import { Clock, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ClaimedToken = {
  id: string;
  title: string;
  claimed_at: string;
  status: 'pending' | 'completed';
};

interface StatusTrackerProps {
  tokens: ClaimedToken[];
}

export function StatusTracker({ tokens }: StatusTrackerProps) {
  const pendingTokens = tokens.filter(t => t.status === 'pending');
  const completedTokens = tokens.filter(t => t.status === 'completed');

  return (
    <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto mt-16">
      {/* Active Requests */}
      <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Active Requests</h2>
          <span className="ml-auto bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 py-1 px-3 rounded-full text-sm font-semibold">
            {pendingTokens.length}
          </span>
        </div>
        
        {pendingTokens.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm">
            No active requests. Time to relax!
          </div>
        ) : (
          <ul className="space-y-3">
            {pendingTokens.map(token => (
              <li key={token.id} className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                <span className="font-medium text-slate-700 dark:text-slate-200">{token.title}</span>
                <span className="text-xs text-slate-400">
                  {new Date(token.claimed_at).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Completed Tasks */}
      <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Completed</h2>
          <span className="ml-auto bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 py-1 px-3 rounded-full text-sm font-semibold">
            {completedTokens.length}
          </span>
        </div>
        
        {completedTokens.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm">
            Nothing completed yet.
          </div>
        ) : (
          <ul className="space-y-3">
            {completedTokens.map(token => (
              <li key={token.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-transparent">
                <span className="text-slate-500 dark:text-slate-400 line-through decoration-slate-300 dark:decoration-slate-600">{token.title}</span>
                <span className="text-xs text-slate-400">Done</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
