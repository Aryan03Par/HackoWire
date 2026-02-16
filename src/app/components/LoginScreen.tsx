import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Brain, Shield, TrendingUp } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0f4c81' }}>
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-900">AI Credit Risk Engine</span>
            </div>
            <p className="text-sm text-slate-500 ml-12">Explainable AI for Fair Lending Decisions</p>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Sign in to Risk Dashboard</h1>
            <p className="text-sm text-slate-600">Enter your credentials to access the platform</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-white border-slate-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 bg-white border-slate-300"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300" />
                <span className="text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-blue-600 hover:text-blue-700">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full h-11 text-base"
              style={{ backgroundColor: '#0f4c81' }}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Protected by enterprise-grade security
          </div>
        </div>
      </div>

      {/* Right side - Illustration */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12" style={{ backgroundColor: '#0f4c81' }}>
        <div className="max-w-lg text-white">
          <h2 className="text-3xl font-semibold mb-6">
            Empowering Financial Inclusion with AI
          </h2>
          <p className="text-blue-100 mb-8 text-lg leading-relaxed">
            Our AI-powered credit scoring platform helps banks make fair, transparent lending decisions for underbanked populations.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Explainable AI Models</h3>
                <p className="text-sm text-blue-100">
                  Understand every decision with transparent AI explanations
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Regulatory Compliant</h3>
                <p className="text-sm text-blue-100">
                  Built-in fairness monitoring and bias detection
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Proven ROI</h3>
                <p className="text-sm text-blue-100">
                  Reduce default rates while expanding lending opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
