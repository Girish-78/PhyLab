"use client";

import { useState, useTransition } from "react";
import { Lock } from "lucide-react";
import { login } from "./actions";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await login(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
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

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">Email</label>
            <input 
              name="email"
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
              name="password"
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
            disabled={isPending}
            className="w-full brutal-btn bg-pastel-blue text-lg mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPending ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
