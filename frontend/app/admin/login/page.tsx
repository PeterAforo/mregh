'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { login } from '@/lib/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await login(email, password);
      localStorage.setItem('mre_token', data.access_token);
      localStorage.setItem('mre_user', JSON.stringify(data.user));
      router.push('/admin');
    } catch {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <Image src="/logo/logo.png" alt="MRE" fill sizes="80px" className="object-contain" />
          </div>
          <h1 className="text-2xl font-black font-display text-charcoal">MRE Admin</h1>
          <p className="text-slate-500 text-sm mt-1">Content Management System</p>
        </div>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-8">
            <h2 className="text-charcoal font-bold text-xl mb-6">Sign In</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-slate-600 text-sm block mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    className="pl-11"
                    placeholder="admin@mrerealestate.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-600 text-sm block mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    type={showPw ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                    className="pl-11 pr-12"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-charcoal">
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              {error && <p className="text-red-600 text-sm bg-red-50 px-4 py-3 border border-red-200 rounded-md">{error}</p>}
              <Button type="submit" disabled={loading} className="w-full btn-primary">
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center mt-6">
          <a href="/" className="text-slate-600 hover:text-brand-red text-sm transition-colors">← Back to website</a>
        </p>
      </div>
    </div>
  );
}
