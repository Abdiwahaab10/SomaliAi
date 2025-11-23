import React, { useState } from 'react';
import { View, User } from '../types';
import { Button, Input, Logo, useToast } from '../components/ui';
import { AuthService } from '../services/mockApi';
import { ArrowLeft } from 'lucide-react';

interface SignupProps {
  onNavigate: (view: View) => void;
  onLogin: (user: User) => void;
}

export const Signup: React.FC<SignupProps> = ({ onNavigate, onLogin }) => {
  const { addToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await AuthService.signup(name, email, password);
      addToast("Account created successfully!");
      onLogin(user);
    } catch (error) {
      addToast("Failed to create account", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 left-4 md:top-8 md:left-8">
        <button 
          onClick={() => onNavigate(View.LANDING)}
          className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
        </button>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 animate-slide-up">
        <div className="flex justify-center mb-8">
          <Logo textClassName="text-2xl" />
        </div>
        
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">Create Account</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Start creating professional AI art today</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            type="text" 
            placeholder="John Doe" 
            required 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="name@example.com" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="Create a password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <Button type="submit" className="w-full py-3 mt-4" isLoading={loading}>
            Sign Up
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{' '}
          <button 
            onClick={() => onNavigate(View.LOGIN)} 
            className="text-primary-600 dark:text-primary-400 font-medium hover:underline"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};