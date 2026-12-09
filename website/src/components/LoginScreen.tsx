import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Home } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  onBackToWebsite?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBackToWebsite }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@alzahraft.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back to Website Button */}
        {onBackToWebsite && (
          <button
            onClick={onBackToWebsite}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors mb-6"
          >
            <Home className="w-4 h-4" />
            <span>العودة إلى الموقع</span>
          </button>
        )}
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-6xl">🥘</span>
              </div>
            </div>
          </div>
          <h1 className="text-gray-800 mb-2">Alzahra ft</h1>
          <p className="text-gray-600">طباخ منزلي بالطلب</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-4 animate-fade-in">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-600" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@alzahraft.shop"
                className="w-full bg-red-50 rounded-xl py-4 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-red-600" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-red-50 rounded-xl py-4 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500" 
                />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-red-600 hover:text-red-700 font-medium transition-colors" 
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Or Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1">
            <div className="w-full border-t-2 border-red-200"></div>
          </div>
          <div>
            <span className="px-4 bg-gradient-to-b from-red-50 via-rose-50 to-red-50 text-gray-500 text-sm font-medium">أو</span>
          </div>
          <div className="flex-1">
            <div className="w-full border-t-2 border-red-200"></div>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm mb-6">
            ليس لديك حساب؟{' '}
            <button 
              onClick={onSignUp}
              className="text-red-600 hover:text-red-700 font-medium transition-colors" 
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>

        {/* Back to Website Link */}
        {onBackToWebsite && (
          <div className="text-center mt-4">
            <button
              onClick={onBackToWebsite}
              className="text-gray-600 hover:text-gray-700 font-medium transition-colors"
            >
              <Home className="w-5 h-5 inline-block mr-1" />
              العودة إلى الموقع
            </button>
          </div>
        )}
      </div>
    </div>
  );
}