"use client";

import { useState, useEffect } from "react";
import { TokenCard } from "@/components/TokenCard";
import { EmergencyButton } from "@/components/EmergencyButton";
import { StatusTracker, ClaimedToken } from "@/components/StatusTracker";
import { Heart, Utensils, Tv, Car, Sparkles, MessageCircleHeart } from "lucide-react";
import { supabase } from "@/lib/supabase";

const AVAILABLE_TOKENS = [
  {
    id: "foot-massage",
    title: "30-Min Foot Massage",
    description: "Kick back and relax while I take care of those tired feet.",
    icon: <Heart className="w-6 h-6" />
  },
  {
    id: "chefs-special",
    title: "Chef's Special Dinner",
    description: "I'll cook your favorite meal, and I'll do all the dishes too.",
    icon: <Utensils className="w-6 h-6" />
  },
  {
    id: "tv-remote",
    title: "Control of the TV Remote",
    description: "You choose what we watch tonight, no complaints from me.",
    icon: <Tv className="w-6 h-6" />
  },
  {
    id: "car-wash",
    title: "Full Car Wash & Detail",
    description: "I'll make your car sparkle inside and out.",
    icon: <Car className="w-6 h-6" />
  },
  {
    id: "chore-pass",
    title: "Free Pass on Chores",
    description: "Skip your chores for the day. I've got it covered.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    id: "argument-free",
    title: "Get Out of an Argument Free",
    description: "You win. No questions asked.",
    icon: <MessageCircleHeart className="w-6 h-6" />
  }
];

export default function Home() {
  const [claimedTokens, setClaimedTokens] = useState<ClaimedToken[]>([]);
  const [isRedeeming, setIsRedeeming] = useState<string | null>(null);

  // We'll fetch real data from Supabase in a future step
  useEffect(() => {
    async function fetchTokens() {
      if (!supabase) return;
      
      const { data, error } = await supabase
        .from('tokens')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (!error && data) {
        setClaimedTokens(data.map(d => ({
          id: d.id,
          title: d.title,
          claimed_at: d.created_at,
          status: d.status
        })));
      }
    }
    
    fetchTokens();
  }, []);

  const handleClaim = async (id: string, title: string) => {
    setIsRedeeming(id);
    try {
      const response = await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tokenName: title, type: 'standard' })
      });
      
      if (response.ok) {
        // Optimistically update the UI
        setClaimedTokens(prev => [
          {
            id: crypto.randomUUID(),
            title,
            claimed_at: new Date().toISOString(),
            status: 'pending'
          },
          ...prev
        ]);
      }
    } catch (error) {
      console.error("Failed to redeem token:", error);
    } finally {
      setIsRedeeming(null);
    }
  };

  const handleEmergency = async () => {
    setIsRedeeming('emergency');
    try {
      await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tokenName: 'EMERGENCY SNACKS REQUIRED', type: 'emergency' })
      });
    } catch (error) {
      console.error("Failed to send emergency alert:", error);
    } finally {
      setIsRedeeming(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans selection:bg-indigo-500/30">
      {/* Hero Section */}
      <div className="relative pt-20 pb-16 px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-fuchsia-500">I'm Sorry</span> Dashboard
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12">
          Because actions speak louder than words. Redeem a token below and I'll get to work immediately. No questions asked.
        </p>

        <EmergencyButton onTrigger={handleEmergency} isLoading={isRedeeming === 'emergency'} />
      </div>

      {/* Tokens Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AVAILABLE_TOKENS.map((token) => (
            <TokenCard 
              key={token.id}
              id={token.id}
              title={token.title}
              description={token.description}
              icon={token.icon}
              onClaim={handleClaim}
              isLoading={isRedeeming === token.id}
            />
          ))}
        </div>
        
        <StatusTracker tokens={claimedTokens} />
      </div>
      
      {/* Bottom decorative blob */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
      </div>
    </main>
  );
}
