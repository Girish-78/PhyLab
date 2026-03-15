"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Mocking transition if env variables are not set for demo purposes
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 1000);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      router.push("/admin/dashboard");
    }
    
    setLoading(false);
  };

  return (
    <div className="flex-1 w-full max-w-md mx-auto py-20 px-4 flex flex-col justify-center">
      <div className="brutal-card bg-white mt-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-pastel-yellow brutal-border rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8" />
          </div>
        </div>
        
        <h1 className="text-3xl font-display font-black tracking-tight text-center mb-2">Admin Access</h1>
        <p className="text-center text-gray-500 font-medium mb-8">Enter your credentials to manage PhyLab.</p>
        
        {error && (
          <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 rounded-md mb-6 text-sm font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brutal-border shadow-brutal-active"
              placeholder="admin@phylab.edu"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brutal-border shadow-brutal-active"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full brutal-btn bg-pastel-blue text-lg mt-4 flex items-center justify-center gap-2"
          >
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
